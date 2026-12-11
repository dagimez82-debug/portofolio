// cahaya mengikuti kursor
const glow = document.getElementById('glow');
addEventListener('pointermove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

// kartu miring mengikuti kursor
document.querySelectorAll('.tilt').forEach(c => {
  c.onpointermove = e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  };
  c.onpointerleave = () => c.style.transform = '';
});

// teks peran berganti tiap 2 detik
const roles = ['Mahasiswa Sistem Informasi', 'Web Developer', 'Gamer', 'UNPAM Kampus Serang'];
let n = 0;
setInterval(() => {
  n = (n + 1) % roles.length;
  document.getElementById('role').textContent = roles[n];
}, 2000);