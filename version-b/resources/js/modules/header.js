import $ from 'jquery';

/** Ombra dell'header sticky e menu mobile (hamburger). */
export function initHeader() {
  const $header = $('.js-header');
  const $toggle = $('.js-menu-toggle');
  const $menu = $('.js-mobile-menu');

  const onScroll = () => $header.toggleClass('header--scrolled', window.scrollY > 8);
  onScroll();
  $(window).on('scroll', onScroll);

  const setOpen = (open, { returnFocus = false } = {}) => {
    $menu.prop('hidden', !open);
    $header.toggleClass('header--menu-open', open);
    $toggle.attr({ 'aria-expanded': String(open), 'aria-label': open ? 'Chiudi menu' : 'Apri menu' });
    if (open) $menu.find('a, button').first().trigger('focus');
    if (returnFocus) $toggle.trigger('focus');
  };

  $toggle.on('click', () => setOpen($menu.prop('hidden')));
  $menu.on('click', 'a', () => setOpen(false));

  $(document).on('keydown', (e) => {
    if (e.key === 'Escape' && !$menu.prop('hidden')) setOpen(false, { returnFocus: true });
  });

  // Se si passa a desktop col menu aperto, lo chiudiamo.
  const mq = window.matchMedia('(min-width: 1024px)');
  mq.addEventListener('change', () => mq.matches && setOpen(false));
}
