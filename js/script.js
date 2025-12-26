/* Theme toggle with localStorage persistence, accessible and animated */
(function(){
  const KEY = 'theme-mode';
  const toggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  // Prevent transitions on first paint
  root.classList.add('no-transitions');

  function applyTheme(theme, {save=true, animate=true} = {}){
    if(!theme) return;
    if(animate){
      toggle.classList.add('animate');
      setTimeout(()=>toggle.classList.remove('animate'),420);
    }

    root.setAttribute('data-theme', theme);
    toggle.setAttribute('aria-pressed', theme === 'dark');
    if(save) localStorage.setItem(KEY, theme);

    // Smoothly enable transitions after applying initial theme
    setTimeout(()=>root.classList.remove('no-transitions'), 40);
  }

  // Determine initial theme (localStorage -> prefers-color-scheme -> default light)
  function getInitialTheme(){
    const stored = localStorage.getItem(KEY);
    if(stored) return stored;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  // Toggle handler
  function toggleTheme(){
    const current = root.getAttribute('data-theme') || getInitialTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, {save:true, animate:true});
  }

  // Keyboard support
  toggle.addEventListener('keydown', (ev)=>{
    if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); toggleTheme(); }
  });
  toggle.addEventListener('click', toggleTheme);

  // Initialize
  applyTheme(getInitialTheme(), {save:false, animate:false});
})();