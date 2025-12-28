const btn = document.getElementById('btn');
const ico = document.getElementById('ico');
const fill = document.getElementById('fill');
const title = document.getElementById('title');
const size = document.getElementById('size');
const hint = document.getElementById('hint');

let running = false;
let progress = 0;
let raf = null;

const ease = (t) => 1 - Math.pow(1 - t, 3);

function setProgress(p) {
  p = Math.max(0, Math.min(1, p));
  progress = p;
  fill.style.width = (p * 100).toFixed(2) + '%';
}

function toDownload() {
  ico.className = 'fa-solid fa-download icon';
  ico.style.color = '';
}
function toCloud() {
  ico.className = 'fa-solid fa-cloud-arrow-down icon';
  ico.style.color = '';
}
function toCheck() {
  ico.className = 'fa-solid fa-check icon';
  ico.style.color = 'var(--accent)';
}

function microTap() {
  btn.animate(
    [
      { transform: 'translateY(0) scale(1)' },
      { transform: 'translateY(6px) scale(.995)' },
      { transform: 'translateY(0) scale(1)' },
    ],
    { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1)' }
  );
}

function startDownload() {
  if (running) return;
  running = true;
  title.textContent = 'Downloading';
  size.textContent = '0% • 1.2 MB';
  hint.textContent = 'Click to cancel';
  btn.setAttribute('aria-pressed', 'true');
  btn.classList.remove('success');
  toCloud();
  microTap();
  const start = performance.now();
  const duration = 1800 + Math.random() * 1200;
  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const p = ease(t);
    setProgress(p);
    size.textContent = `${Math.round(p * 100)}% • 1.2 MB`;
    ico.style.transform = `scale(${1 + 0.05 * Math.sin(p * Math.PI)})`;
    if (t < 1) {
      raf = requestAnimationFrame(step);
    } else {
      complete();
    }
  }
  raf = requestAnimationFrame(step);
}

function complete() {
  running = false;
  setProgress(1);
  title.textContent = 'Saved';
  size.textContent = 'Ready';
  hint.textContent = 'Click to reset';
  btn.classList.add('success');
  toCheck();
  btn.animate(
    [
      { boxShadow: '0 8px 22px rgba(3,8,16,0.6)' },
      { boxShadow: '0 18px 36px rgba(201,161,90,0.14)' },
    ],
    { duration: 420, fill: 'forwards' }
  );
}

function cancelOrReset() {
  if (running) {
    if (raf) cancelAnimationFrame(raf);
    running = false;
    title.textContent = 'Cancelled';
    size.textContent = 'Interrupted';
    hint.textContent = 'Click to reset';
    toDownload();
    setTimeout(reset, 600);
  } else if (progress === 1) {
    reset();
  } else {
    reset();
  }
}

function reset() {
  if (raf) cancelAnimationFrame(raf);
  running = false;
  setProgress(0);
  title.textContent = 'Download';
  size.textContent = 'Small • 1.2 MB';
  hint.textContent = 'Click to start';
  btn.classList.remove('success');
  toDownload();
  ico.style.transform = '';
  btn.setAttribute('aria-pressed', 'false');
}

btn.addEventListener('click', () => {
  if (!running && progress < 1) startDownload();
  else cancelOrReset();
});

btn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    btn.click();
  }
});

reset();
