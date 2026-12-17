/* Header menus: the Solutions panel and the small-screen menu. Without
   JavaScript neither button shows, and plain links take their place. */

interface Disclosure {
  button: HTMLButtonElement;
  panel: HTMLElement;
  /** Runs after the state changes. */
  onToggle?: (open: boolean) => void;
}

function disclosure({ button, panel, onToggle }: Disclosure) {
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';

  const set = (open: boolean) => {
    if (open === isOpen()) return;
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    onToggle?.(open);
  };

  const close = ({ restoreFocus = false } = {}) => {
    if (!isOpen()) return;
    set(false);
    if (restoreFocus) button.focus();
  };

  button.addEventListener('click', () => set(!isOpen()));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close({ restoreFocus: true });
  });

  return { close };
}

const find = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector);

/* --- Solutions panel ------------------------------------------------------- */
const solutionsButton = find<HTMLButtonElement>('.nav-solutions-btn');
const solutionsPanel = find('#solutions-panel');

if (solutionsButton && solutionsPanel) {
  const { close } = disclosure({ button: solutionsButton, panel: solutionsPanel });

  const isInside = (node: EventTarget | null) =>
    node instanceof Node && (solutionsPanel.contains(node) || solutionsButton.contains(node));

  document.addEventListener('click', (event) => {
    if (!isInside(event.target)) close();
  });
  // Tabbing out at either end leaves the menu, so it should not stay open.
  for (const part of [solutionsButton, solutionsPanel]) {
    part.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !isInside(event.relatedTarget)) close();
    });
  }
}

/* --- small-screen menu ----------------------------------------------------- */
const menuButton = find<HTMLButtonElement>('.nav-menu-btn');
const menu = find('#mobile-menu');
const closeButton = find<HTMLButtonElement>('.mobile-menu__close');

if (menuButton && menu && closeButton) {
  const { close } = disclosure({
    button: menuButton,
    panel: menu,
    onToggle: (open) => {
      document.documentElement.classList.toggle('menu-open', open);
      if (open) closeButton.focus();
    },
  });

  closeButton.addEventListener('click', () => close({ restoreFocus: true }));

  // Links to a section of the current page do not reload it.
  menu.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) close();
  });

  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const stops = [...menu.querySelectorAll<HTMLElement>('a[href], button, summary')].filter(
      (element) => element.checkVisibility()
    );
    const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
    if (document.activeElement !== edge) return;
    event.preventDefault();
    (event.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
  });

  // Same breakpoint as SiteHeader.astro. Widening past it hides the menu, so
  // it must also unlock the page behind it.
  window.matchMedia('(min-width: 1040px)').addEventListener('change', ({ matches }) => {
    if (matches) close();
  });
}
