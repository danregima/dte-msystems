// ===== ANIMATED BACKGROUND =====
const bgCanvas = document.getElementById('bg');
const bgCtx = bgCanvas.getContext('2d');
let W, H, nodes = [], edges = [];

function resize() {
  W = bgCanvas.width = window.innerWidth;
  H = bgCanvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

// Generate nodes
for (let i = 0; i < 60; i++) {
  nodes.push({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: Math.random() * 2 + 1,
    phase: Math.random() * Math.PI * 2,
    type: Math.floor(Math.random() * 3) // 0=cyan, 1=purple, 2=gold
  });
}

const colors = ['rgba(96,208,240,', 'rgba(180,140,255,', 'rgba(240,192,96,'];

function drawBg() {
  bgCtx.clearRect(0, 0, W, H);
  const t = Date.now() * 0.001;

  // Update nodes
  nodes.forEach(n => {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
  });

  // Draw edges
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const alpha = (1 - dist / 150) * 0.15;
        bgCtx.beginPath();
        bgCtx.moveTo(nodes[i].x, nodes[i].y);
        bgCtx.lineTo(nodes[j].x, nodes[j].y);
        bgCtx.strokeStyle = colors[nodes[i].type] + alpha + ')';
        bgCtx.lineWidth = 0.5;
        bgCtx.stroke();
      }
    }
  }

  // Draw nodes
  nodes.forEach((n, i) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.5 + n.phase);
    const alpha = 0.3 + 0.4 * pulse;
    bgCtx.beginPath();
    bgCtx.arc(n.x, n.y, n.r * (0.8 + 0.4 * pulse), 0, Math.PI * 2);
    bgCtx.fillStyle = colors[n.type] + alpha + ')';
    bgCtx.fill();
  });

  requestAnimationFrame(drawBg);
}
drawBg();

// ===== PHASE RING CANVAS =====
const pr = document.getElementById('phaseRing');
const pCtx = pr.getContext('2d');

function drawPhaseRing() {
  const t = Date.now() * 0.001;
  const cx = 160, cy = 160, r = 110;
  pCtx.clearRect(0, 0, 320, 320);

  // Outer ring
  pCtx.beginPath();
  pCtx.arc(cx, cy, r, 0, Math.PI * 2);
  pCtx.strokeStyle = 'rgba(96,208,240,0.1)';
  pCtx.lineWidth = 1;
  pCtx.stroke();

  // Inner ring
  pCtx.beginPath();
  pCtx.arc(cx, cy, r * 0.5, 0, Math.PI * 2);
  pCtx.strokeStyle = 'rgba(96,208,240,0.06)';
  pCtx.lineWidth = 1;
  pCtx.stroke();

  const phases = [
    { angle: -Math.PI / 2, color: '#f0c060', label: '0°' },
    { angle: -Math.PI / 2 + (2 * Math.PI / 3), color: '#b48cff', label: '120°' },
    { angle: -Math.PI / 2 + (4 * Math.PI / 3), color: '#60d0f0', label: '240°' }
  ];

  phases.forEach((p, i) => {
    const rotAngle = p.angle + t * 0.4 * (i === 0 ? 1 : i === 1 ? -0.7 : 0.5);
    const x = cx + r * Math.cos(rotAngle);
    const y = cy + r * Math.sin(rotAngle);

    // Trail
    for (let k = 1; k <= 8; k++) {
      const ta = rotAngle - k * 0.12;
      const tx = cx + r * Math.cos(ta);
      const ty = cy + r * Math.sin(ta);
      pCtx.beginPath();
      pCtx.arc(tx, ty, 3 * (1 - k / 8), 0, Math.PI * 2);
      pCtx.fillStyle = p.color + Math.floor((1 - k / 8) * 60).toString(16).padStart(2, '0');
      pCtx.fill();
    }

    // Node
    pCtx.beginPath();
    pCtx.arc(x, y, 7, 0, Math.PI * 2);
    pCtx.fillStyle = p.color;
    pCtx.fill();

    // Glow
    const grd = pCtx.createRadialGradient(x, y, 0, x, y, 20);
    grd.addColorStop(0, p.color + '40');
    grd.addColorStop(1, 'transparent');
    pCtx.beginPath();
    pCtx.arc(x, y, 20, 0, Math.PI * 2);
    pCtx.fillStyle = grd;
    pCtx.fill();

    // Line to center
    pCtx.beginPath();
    pCtx.moveTo(cx, cy);
    pCtx.lineTo(x, y);
    pCtx.strokeStyle = p.color + '30';
    pCtx.lineWidth = 1;
    pCtx.stroke();
  });

  // Center dot
  pCtx.beginPath();
  pCtx.arc(cx, cy, 5, 0, Math.PI * 2);
  pCtx.fillStyle = 'rgba(96,208,240,0.8)';
  pCtx.fill();

  // Rotating inner triangle
  const tri = phases.map((p, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i / 3) + t * 0.2;
    return { x: cx + r * 0.5 * Math.cos(a), y: cy + r * 0.5 * Math.sin(a) };
  });
  pCtx.beginPath();
  pCtx.moveTo(tri[0].x, tri[0].y);
  pCtx.lineTo(tri[1].x, tri[1].y);
  pCtx.lineTo(tri[2].x, tri[2].y);
  pCtx.closePath();
  pCtx.strokeStyle = 'rgba(96,208,240,0.2)';
  pCtx.lineWidth = 1;
  pCtx.stroke();

  requestAnimationFrame(drawPhaseRing);
}
drawPhaseRing();

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section, .compare-card, .tp-card, .lp-card, .al-step, .ref-item, .mt-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ===== KATEX AUTO-RENDER TRIGGER =====
document.addEventListener('DOMContentLoaded', () => {
  if (typeof renderMathInElement !== 'undefined') {
    renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ]
    });
  }
});
