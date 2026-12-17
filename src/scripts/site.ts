/* Scroll position, section rail, entrances and the capability tabs. Every page
   loads this; each part does nothing where its markup is absent. */

// Custom properties are set through the CSSOM, which CSP does not gate —
// unlike a style="" attribute, which style-src 'self' would block.
const root = document.documentElement;
root.classList.add('js-ready'); // see public/js/boot.js
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  .matches;

/* --- scroll position, published once per frame -------------------- */
let ticking = false;

const publishScroll = () => {
  ticking = false;
  const max = root.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
  root.style.setProperty('--scroll', ratio.toFixed(4));
};

/* --- scroll rail --------------------------------------------------- */
const rail = document.querySelector('[data-scroll-rail]');
let markRail: () => void = () => {};

if (rail) {
  const entries = Array.from(rail.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
    .map((link) => {
      const section = document.getElementById(
        link.hash.slice(1)
      );
      return section ? { link, section } : null;
    })
    .filter((entry) => entry !== null);

  if (entries.length) {
    markRail = () => {
      const line = window.innerHeight * 0.38;
      let active = entries[0];

      entries.forEach((entry) => {
        if (entry.section.getBoundingClientRect().top <= line) {
          active = entry;
        }
      });

      // At the very bottom the last section wins, even if it is short.
      if (
        window.innerHeight + window.scrollY >=
        root.scrollHeight - 4
      ) {
        active = entries[entries.length - 1];
      }

      entries.forEach((entry) => {
        if (entry === active) {
          entry.link.setAttribute('aria-current', 'true');
        } else {
          entry.link.removeAttribute('aria-current');
        }
      });
    };
  }
}

const onScroll = () => {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(() => {
    publishScroll();
    markRail();
  });
};

publishScroll();
markRail();
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });

/* --- ticker --------------------------------------------------------- */
const ticker = document.querySelector('[data-ticker]');
const tickerButton = ticker?.querySelector('button');
const tickerVerb = ticker?.querySelector('[data-ticker-verb]');

if (ticker && tickerButton && tickerVerb && !reduced) {
  tickerButton.hidden = false;
  tickerButton.addEventListener('click', () => {
    tickerVerb.textContent = ticker.classList.toggle('is-paused') ? 'Play' : 'Pause';
  });
}

/* --- entrances ----------------------------------------------------- */
const revealables = Array.from(
  document.querySelectorAll('.reveal, .stagger')
);

if (revealables.length) {
  if (reduced || !('IntersectionObserver' in window)) {
    revealables.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (items) => {
        items.forEach((item) => {
          if (!item.isIntersecting) return;
          item.target.classList.add('is-in');
          io.unobserve(item.target);
        });
      },
      // Fire 220px before the element reaches the viewport. Sections
      // here are taller than the screen, so waiting for real
      // intersection leaves blank voids during a fast scroll.
      { rootMargin: '220px 0px 220px 0px', threshold: 0 }
    );
    revealables.forEach((el) => io.observe(el));
  }
}

// The hero is above the fold, so it plays on load rather than on scroll.
const hero = document.querySelector('.hero');
if (hero) {
  window.requestAnimationFrame(() => hero.classList.add('is-in'));
}

/* --- capability tabs ---------------------------------------------- */
/* Without JavaScript every panel renders, so nothing is lost; this
   collapses them into a tablist once it can be driven. */
const tabsRoot = document.querySelector('[data-tabs]');

if (tabsRoot) {
  const tabs = Array.from(tabsRoot.querySelectorAll<HTMLElement>('[data-tab]'));
  const panels = Array.from(tabsRoot.querySelectorAll<HTMLElement>('[data-panel]'));

  if (tabs.length && tabs.length === panels.length) {
    const select = (index: number, focus: boolean) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.setAttribute('tabindex', on ? '0' : '-1');
        panels[i].hidden = !on;
      });
      if (focus) tabs[index].focus();
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i, false));
      tab.addEventListener('keydown', (event) => {
        const last = tabs.length - 1;
        let next: number | null = null;

        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          next = i === last ? 0 : i + 1;
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          next = i === 0 ? last : i - 1;
        } else if (event.key === 'Home') {
          next = 0;
        } else if (event.key === 'End') {
          next = last;
        }

        if (next === null) return;
        event.preventDefault();
        select(next, true);
      });
    });

    select(0, false);
  }
}
