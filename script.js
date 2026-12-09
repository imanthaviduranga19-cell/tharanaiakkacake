(() => {
  const WHATSAPP_NUMBER = '947XXXXXXXX'; // Replace with the business number: country code + digits only.
  const isConfiguredPhone = /^\d{10,15}$/.test(WHATSAPP_NUMBER) && !WHATSAPP_NUMBER.includes('X');

  const loader = document.querySelector('.loader');
  if (loader) {
    document.body.classList.add('loading');
    const dismiss = () => {
      loader.classList.add('done');
      document.body.classList.remove('loading');
    };
    window.addEventListener('load', () => window.setTimeout(dismiss, 280), { once: true });
    window.setTimeout(dismiss, 2200); // Never leave a preview stuck behind the loader.
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(el => observer.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('visible'));
  }

  // Mobile navigation: close on link selection, Escape, or outside click.
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    };
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  // Homepage creation filters.
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.gallery-card').forEach(card => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  }));

  // Events journal filters.
  document.querySelectorAll('.event-filter').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.event-filter.active')?.classList.remove('active');
    button.classList.add('active');
    const filter = button.dataset.eventFilter;
    document.querySelectorAll('.event-card').forEach(card => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  }));

  // Enquiry page: accessible tabs switch between signature and bespoke journeys.
  const pathTabs = document.querySelectorAll('.path-tab');
  if (pathTabs.length) {
    const activatePath = selected => {
      const selectedTab = document.querySelector(`.path-tab[data-path="${selected}"]`);
      if (!selectedTab) return;
      pathTabs.forEach(item => {
        const active = item === selectedTab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
        item.setAttribute('tabindex', active ? '0' : '-1');
      });
      document.querySelectorAll('.path-panel').forEach(panel => {
        const active = (selected === 'collection' && panel.id === 'collectionPanel') ||
          (selected === 'bespoke' && panel.id === 'bespokePanel');
        panel.hidden = !active;
        panel.classList.toggle('is-hidden', !active);
      });
    };
    pathTabs.forEach(tab => tab.addEventListener('click', () => activatePath(tab.dataset.path)));
    if (window.location.hash === '#bespokePanel') {
      activatePath('bespoke');
      window.setTimeout(() => document.getElementById('bespokePanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  }

  // Gentle parallax on large screens only.
  const parallaxImage = document.querySelector('.hero-image img');
  let ticking = false;
  if (parallaxImage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.innerWidth > 800) {
            const y = Math.min(window.scrollY, 650);
            parallaxImage.style.transform = `translateY(${y * .045}px) scale(1.08)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  function sendWhatsApp(form, mode) {
    const data = new FormData(form);
    const lines = mode === 'preset'
      ? [
          'Hello HaveYourCake! I would like to personalise a signature cake structure.',
          `Selected design: ${document.querySelector('input[name="preset"]:checked')?.value || 'Not selected'}`,
          `Structure size: ${data.get('presetSize') || 'Not specified'}`,
          `Number of tiers: ${data.get('presetTiers') || 'Not specified'}`,
          `Preferred shape: ${data.get('presetShape') || 'Not specified'}`,
          `Colour direction: ${data.get('presetColour') || 'Not specified'}`,
          `Floral / decorative details: ${data.get('presetDecor') || 'Not specified'}`,
          `Adjustments: ${data.get('presetNotes') || 'None added'}`,
          `Name: ${data.get('name') || ''}`,
          `Contact: ${data.get('contact') || ''}`,
          `Event date: ${data.get('eventDate') || 'Not decided'}`,
          `Venue / location: ${data.get('venue') || 'Not decided'}`
        ]
      : [
          'Hello HaveYourCake! I would like to enquire about a bespoke cake structure.',
          ...Array.from(data.entries()).filter(([key, value]) => String(value).trim() && !['website'].includes(key)).map(([key, value]) => `${key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}: ${value}`)
        ];
    const message = lines.join('\n');
    const note = document.getElementById(mode === 'preset' ? 'presetNote' : 'bespokeNote');
    if (isConfiguredPhone) {
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      if (note) note.textContent = 'Your enquiry is ready in WhatsApp. Review the details and press Send to share it with the studio.';
    } else {
      if (note) note.textContent = 'Preview mode: your form is working. Before launch, add the studio WhatsApp number in script.js to enable sending enquiries.';
      console.info('HaveYourCake enquiry preview:', message);
    }
  }

  const presetForm = document.getElementById('presetForm');
  if (presetForm) presetForm.addEventListener('submit', event => {
    event.preventDefault();
    if (presetForm.reportValidity()) sendWhatsApp(presetForm, 'preset');
  });
  const bespokeForm = document.getElementById('bespokeForm');
  if (bespokeForm) bespokeForm.addEventListener('submit', event => {
    event.preventDefault();
    if (bespokeForm.reportValidity()) sendWhatsApp(bespokeForm, 'bespoke');
  });
})();
