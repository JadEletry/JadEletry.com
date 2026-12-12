/**
 * The only JavaScript on the site (under 5 KB). Everything works without it; this
 * adds the theme toggle, mobile menu, active-section highlight, gentle
 * scroll-in animation, case-study pop-ups and in-page form sending.
 */

const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------------------------------------------------------------- Theme */

function setupThemeToggle() {
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

  const apply = (theme: 'light' | 'dark') => {
    root.dataset.theme = theme;
    meta?.setAttribute('content', theme === 'light' ? '#fbfbfa' : '#0b0d10');
    button?.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  };

  apply(root.dataset.theme === 'light' ? 'light' : 'dark');
  // Enable color transitions only after first paint, so the page doesn't fade in.
  requestAnimationFrame(() => root.classList.add('theme-ready'));

  button?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    apply(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode: ignore */
    }
  });
}

/* --------------------------------------------------- Header + mobile menu */

function setupHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  if (!header) return;

  const onScroll = () => header.toggleAttribute('data-scrolled', window.scrollY > 8);
  requestAnimationFrame(onScroll);
  window.addEventListener('scroll', onScroll, { passive: true });

  const setOpen = (open: boolean) => {
    header.toggleAttribute('data-open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  toggle?.addEventListener('click', () => setOpen(!header.hasAttribute('data-open')));
  header.querySelectorAll('.nav-link').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.hasAttribute('data-open')) {
      setOpen(false);
      toggle?.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (header.hasAttribute('data-open') && !header.contains(event.target as Node)) setOpen(false);
  });
  window.matchMedia('(min-width: 48rem)').addEventListener('change', () => setOpen(false));
}

/* ------------------------------------------------- Active-section highlight */

function setupActiveSection() {
  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]').forEach((a) => links.set(a.dataset.navLink!, a));
  if (!document.querySelector('[data-header][data-home]') || !('IntersectionObserver' in window)) return;

  const sections = [...links.keys()]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => !!el);

  const setActive = (id: string | null) => {
    links.forEach((link, key) => {
      if (key === id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  // A section is "active" when it crosses a line ~40% down the screen.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    },
    { rootMargin: '-40% 0px -59% 0px' },
  );
  sections.forEach((section) => observer.observe(section));

  // Clear the highlight when back at the top, and select Contact at the very bottom.
  window.addEventListener(
    'scroll',
    () => {
      if (sections[0] && window.scrollY < sections[0].offsetTop - window.innerHeight * 0.4) setActive(null);
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        setActive(sections[sections.length - 1]?.id ?? null);
      }
    },
    { passive: true },
  );
}

/* ---------------------------------------------------------- Scroll reveal */

function setupReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  items.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------ Case-study pop-ups */

function setupCaseStudies() {
  const open = (id: string) => {
    const dialog = document.getElementById(`case-${id}`) as HTMLDialogElement | null;
    if (!dialog || typeof dialog.showModal !== 'function') return false;
    dialog.showModal();
    dialog.scrollTop = 0;
    history.replaceState(null, '', `#project-${id}`);
    return true;
  };

  document.querySelectorAll<HTMLAnchorElement>('[data-case-open]').forEach((link) => {
    link.addEventListener('click', (event) => {
      // Let people open the full page in a new tab with Cmd/Ctrl-click.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      if (open(link.dataset.caseOpen!)) event.preventDefault();
    });
  });

  document.querySelectorAll<HTMLDialogElement>('.case-dialog').forEach((dialog) => {
    dialog.querySelector('[data-dialog-close]')?.addEventListener('click', () => dialog.close());
    // Click on the dimmed backdrop closes the pop-up.
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (location.hash.startsWith('#project-')) history.replaceState(null, '', location.pathname + location.search);
    });
  });

  // Shareable links: yoursite.com/#project-<name> opens that case study.
  const openFromHash = () => {
    const match = location.hash.match(/^#project-(.+)$/);
    if (match) open(decodeURIComponent(match[1]));
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
}

/* ------------------------------------------------------------ Contact form */

function setupContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const status = form?.querySelector<HTMLElement>('[data-form-status]');
  if (!form || !status) return;

  const mode = form.dataset.contactForm;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const email = form.dataset.email;

  const show = (state: 'success' | 'error' | 'pending', message: string) => {
    status.dataset.state = state;
    status.textContent = message;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (data.get('company')) return; // spam trap was filled in

    if (mode === 'mailto') {
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')} <${data.get('email')}>`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      show('success', 'Opening your email app…');
      return;
    }

    button?.setAttribute('disabled', '');
    show('pending', 'Sending…');
    try {
      const response =
        mode === 'netlify'
          ? await fetch(form.getAttribute('action') || '/', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
            })
          : await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      show('success', 'Thanks! Your message is on its way. I’ll get back to you soon.');
    } catch {
      show('error', email ? `Something went wrong. Please email me at ${email}.` : 'Something went wrong. Please try again.');
    } finally {
      button?.removeAttribute('disabled');
    }
  });
}

/* --------------------------------------------- Card spotlight (pointer glow) */

function setupSpotlight() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.addEventListener(
    'pointermove',
    (event) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>('[data-spotlight]');
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - box.left}px`);
      card.style.setProperty('--my', `${event.clientY - box.top}px`);
    },
    { passive: true },
  );
}

/* ------------------------------------------- Dev only: placeholder counter */

function showPlaceholderCount() {
  if (!import.meta.env.DEV) return;
  const count = document.querySelectorAll('mark.placeholder').length;
  if (!count) return;
  const badge = document.createElement('div');
  badge.textContent = `${count} placeholder${count > 1 ? 's' : ''} left · run "npm run todo" for the list`;
  badge.setAttribute(
    'style',
    'position:fixed;bottom:12px;left:12px;z-index:99;padding:6px 10px;border-radius:8px;font:12px/1.4 ui-monospace,monospace;background:#f59e0b;color:#1a1200;box-shadow:0 4px 16px rgb(0 0 0/.3)',
  );
  document.body.append(badge);
}

setupThemeToggle();
setupHeader();
setupActiveSection();
setupReveal();
setupCaseStudies();
setupContactForm();
setupSpotlight();
showPlaceholderCount();
