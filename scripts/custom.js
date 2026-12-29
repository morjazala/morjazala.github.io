(() => {
  const header = document.querySelector('#header');
  const hero = document.querySelector('#hero-area');
  if (!header || !hero) return;

  const menu = header.querySelector('.navbar-collapse');
  if (!menu) return;

  const logos = header.querySelectorAll('.logo');
  const desktopNav = window.matchMedia('(min-width: 768px)');
  const scrollThreshold = 8;
  const menuDismissThreshold = 48;
  let isFixed = false;
  let scrollReference = 0;
  let menuScrollStart = null;

  function getPageScrollY() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    return Math.max(0, Math.min(window.scrollY, maxScroll));
  }

  function updateNavigation(scrollY) {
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

  function closeMobileMenu() {
    if (desktopNav.matches || menuScrollStart === null) return;

    if (menu.classList.contains('show')) {
      window.bootstrap?.Collapse.getInstance(menu)?.hide();
    } else {
      // Bootstrap ignores hide() while the opening transition is running.
      menu.addEventListener('shown.bs.collapse', closeMobileMenu, { once: true });
    }
  }

  function handleScroll() {
    const scrollY = getPageScrollY();
    updateNavigation(scrollY);

    if (desktopNav.matches || menuScrollStart === null) return;

    menuScrollStart = Math.min(menuScrollStart, scrollY);
    if (scrollY - menuScrollStart >= menuDismissThreshold) {
      closeMobileMenu();
    }
  }

  menu.addEventListener('show.bs.collapse', () => {
    menuScrollStart = getPageScrollY();
  });

  menu.addEventListener('hide.bs.collapse', () => {
    menuScrollStart = null;
  });

  desktopNav.addEventListener('change', () => {
    menu.removeEventListener('shown.bs.collapse', closeMobileMenu);
    if (menuScrollStart !== null) menuScrollStart = getPageScrollY();
  });

  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a[href]')) {
      closeMobileMenu();
    }
  });

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', () => updateNavigation(getPageScrollY()));
  updateNavigation(getPageScrollY());
})();
