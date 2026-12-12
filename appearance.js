// Apply the saved preference before styles load to avoid a light flash.
(() => {
  const key = 'deck-eleven-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let choice = 'system';
  try { choice = localStorage.getItem(key) || 'system'; } catch {}
  const apply = () => {
    if (!['dark','light','system'].includes(choice)) choice = 'system';
    const dark = choice === 'system' ? system.matches : choice === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#0c1220' : '#ffffff';
    const toggle = document.querySelector('#theme-toggle');
    if (toggle) {
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      toggle.title = label;
      toggle.setAttribute('aria-label',label);
      document.querySelector('#appearance').value = choice;
    }
  };
  const choose = value => {
    choice = value;
    try { localStorage.setItem(key,choice); } catch {}
    apply();
  };
  apply();
  system.addEventListener('change', apply);
  window.addEventListener('storage', e => { if (e.key === key) { choice=e.newValue; apply() } });
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    const toggle = document.querySelector('#theme-toggle');
    toggle.onclick = () => {
      const update = () => choose(root.dataset.theme === 'dark' ? 'light' : 'dark');
      const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (motion && document.startViewTransition) {
        const b = toggle.getBoundingClientRect();
        root.style.setProperty('--wipe-origin', (b.x+b.width/2)+'px '+(b.y+b.height/2)+'px');
        document.startViewTransition(update);
        return;
      }
      update();
      if (motion && toggle.animate) {
        toggle.animate([{transform:'rotate(-48deg) scale(.86)'},{transform:'none'}], {duration:250,easing:'cubic-bezier(.23,1,.32,1)'});
      }
    };
    document.querySelector('#appearance').onchange=e=>choose(e.target.value);
  });
})();
