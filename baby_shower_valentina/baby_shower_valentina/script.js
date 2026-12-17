// Fecha del evento: 24 de enero de 2027 a las 3:30 p. m. (hora de Perú)
const eventDate = new Date("2027-01-24T15:30:00-05:00");

function updateCountdown() {
  const now = new Date();
  const distance = eventDate - now;
  const values = distance <= 0
    ? { days: "00", hours: "00", minutes: "00", seconds: "00" }
    : {
        days: String(Math.floor(distance / 86400000)).padStart(2, "0"),
        hours: String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0"),
        minutes: String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0"),
        seconds: String(Math.floor((distance % 60000) / 1000)).padStart(2, "0")
      };
  Object.entries(values).forEach(([key, value]) => {
    const node = document.getElementById(key);
    if (node) node.textContent = value;
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Confirmación demostrativa: no envía datos a un servidor.
document.getElementById("rsvp-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("guest-name").value.trim();
  const answer = document.getElementById("attendance").value;
  const message = document.getElementById("form-message");
  if (!name || !answer) return;
  message.textContent = `¡Gracias, ${name}! ${answer} Tu respuesta quedó registrada en esta vista.`;
  event.target.reset();
  celebrate();
});

// Pequeña lluvia de confeti dibujada en Canvas, sin dependencias externas.
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animationId;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function celebrate() {
  cancelAnimationFrame(animationId);
  const palette = ["#c98f91", "#e6c3ad", "#c9ad78", "#f0deda", "#a9827d"];
  particles = Array.from({ length: 95 }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * .4,
    size: 3 + Math.random() * 5,
    speed: 2 + Math.random() * 3,
    drift: (Math.random() - .5) * 2,
    angle: Math.random() * Math.PI,
    color: palette[Math.floor(Math.random() * palette.length)]
  }));
  const start = performance.now();
  function frame(time) {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach(p => {
      p.y += p.speed;
      p.x += p.drift;
      p.angle += .06;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.7);
      ctx.restore();
    });
    particles = particles.filter(p => p.y < window.innerHeight + 20);
    if (particles.length && time - start < 5000) animationId = requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
  animationId = requestAnimationFrame(frame);
}
