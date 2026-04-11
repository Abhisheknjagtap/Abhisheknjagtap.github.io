(() => {
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    document.querySelectorAll('.cursor-dot,.cursor-ring').forEach(el => el.style.display = 'none');
    return;
  }

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
  });

  const loop = () => {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(loop);
  };
  loop();

  const hoverTargets = 'a[href], button, .project-panel';
  document.addEventListener('mouseover', (e) => {
    if (!e.target.closest(hoverTargets)) return;
    ring.style.width = '44px';
    ring.style.height = '44px';
    ring.style.borderColor = 'rgba(0,255,136,1)';
  });
  document.addEventListener('mouseout', (e) => {
    if (!e.target.closest(hoverTargets)) return;
    ring.style.width = '24px';
    ring.style.height = '24px';
    ring.style.borderColor = 'rgba(0,255,136,0.5)';
  });
})();
