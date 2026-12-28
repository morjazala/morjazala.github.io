(() => {
  const header = document.querySelector('#header');
  const hero = document.querySelector('#hero-area');
  if (!header || !hero) return;

  const menu = header.querySelector('.navbar-collapse');
  const logos = header.querySelectorAll('.logo');
  const scrollThreshold = 8;
  let isFixed = false;
  let scrollReference = 0;

  function updateNavigation() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollY = Math.max(0, Math.min(window.scrollY, maxScroll));
    const shouldFix = hero.getBoundingClientRect().bottom <= 0;

    if (shouldFix !== isFixed) {
      isFixed = shouldFix;
      header.classList.toggle('fixed-top', isFixed);
      header.classList.toggle('--not-top', isFixed);
      header.classList.toggle('navbar-scroll-hidden', isFixed);
      header.classList.remove('navbar-scroll-animated');
      const logoSrc = isFixed ? '/images/morja-logo-color.svg' : '/images/morja-logo-white.svg';
      logos.forEach(logo => { logo.src = logoSrc; });
      scrollReference = scrollY;
    } else if (isFixed && Math.abs(scrollY - scrollReference) >= scrollThreshold) {
      const isScrollingDown = scrollY > scrollReference;
      if (!isScrollingDown) {
        header.classList.add('navbar-scroll-animated');
      }
      header.classList.toggle('navbar-scroll-hidden', isScrollingDown);
      scrollReference = scrollY;
    }
  }

  menu.addEventListener('click', event => {
    if (menu.classList.contains('show') && event.target.closest('a[href]')) {
      window.bootstrap.Collapse.getInstance(menu)?.hide();
    }
  });

  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
})();
