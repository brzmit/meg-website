(() => {
  'use strict';

  const CONFIG = {
    calendlyUrl: 'https://calendly.com/brandon-mitchellenterprisegrp/30min',
    calendlyCss: 'https://assets.calendly.com/assets/external/widget.css',
    calendlyJs: 'https://assets.calendly.com/assets/external/widget.js',
  };

  const SERVICE_DETAILS = {
    ai: {
      kicker: 'PRACTICE 01 // APPLIED AI',
      title: 'AI Implementation & Automation',
      serviceValue: 'AI Implementation & Automation',
      summary:
        'We guide agencies and enterprises from AI exploration to secure, governed production workflows — automating high-friction manual processes while maintaining strict auditability and data privacy.',
      deliverables: [
        'AI readiness & high-ROI workflow discovery assessment',
        'Custom document intelligence, triage, and workflow automation pipelines',
        'Human-in-the-loop governance, policy, and risk guardrails',
        'Staff enablement playbooks and production monitoring handoff',
      ],
      outcomes: [
        'Eliminate repetitive manual processing and approval bottlenecks',
        'Accelerate reporting, compliance review, and response cycles',
        'Adopt enterprise AI with clear security boundaries and cost control',
      ],
      naics: ['541512', '541690', '541611'],
    },
    cloud: {
      kicker: 'PRACTICE 02 // CLOUD & CYBER',
      title: 'Cloud Solutions & Cybersecurity',
      serviceValue: 'Cloud & Cybersecurity',
      summary:
        'Design, migrate, and harden resilient cloud environments engineered for uptime, cost transparency, and public-sector security alignment.',
      deliverables: [
        'Cloud readiness assessment and phased migration architecture',
        'Zero-trust access controls, identity hardening, and security reviews',
        'Infrastructure optimization and ongoing FinOps cost governance',
        'Business continuity, backup resilience, and compliance documentation',
      ],
      outcomes: [
        'Strengthen security posture against modern operational threats',
        'Reduce legacy infrastructure drag and unpredictable cloud spend',
        'Scale capacity seamlessly to meet seasonal or contract demand',
      ],
      naics: ['541512', '541690'],
    },
    it: {
      kicker: 'PRACTICE 03 // ENTERPRISE IT',
      title: 'Enterprise IT Consulting',
      serviceValue: 'Enterprise IT Consulting',
      summary:
        'End-to-end systems integration, legacy platform modernization, and pragmatic technical advisory tailored to your agency or enterprise operational priorities.',
      deliverables: [
        'Enterprise systems architecture & integration blueprints',
        'Legacy software and data pipeline modernization execution',
        'Vendor evaluation, technical RFP support, and procurement advisory',
        'Data analytics dashboards and cross-system interoperability',
      ],
      outcomes: [
        'Unify siloed applications into reliable, maintainable workflows',
        'Lower total cost of ownership across aging IT estates',
        'Equip leadership with clear, objective technical decision frameworks',
      ],
      naics: ['541512', '541618', '541690'],
    },
    management: {
      kicker: 'PRACTICE 04 // ADVISORY & PMO',
      title: 'Management Consulting & Transformation',
      serviceValue: 'Management Consulting',
      summary:
        'Disciplined strategic planning, business process re-engineering, and Program Management Office (PMO) leadership that keep complex initiatives aligned to measurable targets.',
      deliverables: [
        'Strategic transformation roadmaps and executive KPI frameworks',
        'End-to-end operational workflow analysis and bottleneck removal',
        'PMO governance, risk registers, and multi-stakeholder reporting',
        'Organizational change management and workforce training programs',
      ],
      outcomes: [
        'Deliver high-visibility programs on schedule and within budget',
        'Improve cross-departmental accountability and operational clarity',
        'Translate executive strategy into repeatable day-to-day execution',
      ],
      naics: ['541611', '541618', '611430', '561110'],
    },
    'contract-staffing': {
      kicker: 'PRACTICE 05 // TALENT DELIVERY',
      title: 'Contract Staffing',
      serviceValue: 'Contract Staffing / Augmentation',
      summary:
        'Source and deploy thoroughly vetted professionals across IT, cybersecurity, healthcare, logistics, and government operations to fulfill mission-critical contract scopes.',
      deliverables: [
        'Role-specific candidate vetting, technical screening, and verification',
        'Rapid mobilization for federal, state, local, and commercial contracts',
        'Flexible contract staffing across IT, healthcare, and logistics domains',
        'Ongoing performance check-ins and retention management',
      ],
      outcomes: [
        'Meet tight contract start dates without sacrificing candidate quality',
        'Satisfy MBE and Texas HUB supplier diversity goals seamlessly',
        'Reduce internal recruiting burden across specialized skill sets',
      ],
      naics: ['561110', '541512', '541611'],
    },
    'staffing-augmentation': {
      kicker: 'PRACTICE 06 // ELASTIC CAPACITY',
      title: 'Staffing Augmentation',
      serviceValue: 'Contract Staffing / Augmentation',
      summary:
        'Embed senior engineers, cloud architects, cybersecurity analysts, and project managers directly into your teams — scaling delivery capacity elastically as priorities shift.',
      deliverables: [
        'Embedded senior technical specialists aligned to your delivery cadence',
        'Short-term surge capacity for migrations, audits, and major releases',
        'Co-managed onboarding and knowledge-transfer documentation',
        'Transparent engagement terms with zero long-term overhead lock-in',
      ],
      outcomes: [
        'Unblock high-priority initiatives without multi-month hiring cycles',
        'Retain full architectural control while accelerating velocity',
        'Flex team composition smoothly as project phases evolve',
      ],
      naics: ['541512', '541611', '541690'],
    },
  };

  // --- Centralized Polite Screen-Reader Announcer ---
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.className = 'visually-hidden';
  document.body.appendChild(announcer);
  let announceTimer = null;

  function announcePolite(message, delayMs = 80) {
    window.clearTimeout(announceTimer);
    announcer.textContent = '';
    announceTimer = window.setTimeout(() => {
      announcer.textContent = message;
    }, delayMs);
  }

  // --- Modern Top-Layer Dialog Exit Animation Support ---
  let cachedDisplayTransition;
  function canTransitionDisplay() {
    if (cachedDisplayTransition !== undefined) return cachedDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    window.getComputedStyle(probe).display;
    probe.style.display = 'none';
    cachedDisplayTransition = window.getComputedStyle(probe).display === 'block';
    probe.remove();
    return cachedDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  async function closeTopLayer(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = typeof dialog.getAnimations === 'function'
        ? dialog.getAnimations({ subtree: true })
        : [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 400)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function attachDialogBehaviors(dialog, onCloseCallback) {
    if (!dialog) return;

    // Route native Escape / cancel through animated exit helper
    dialog.addEventListener('cancel', (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeTopLayer(dialog);
      }
    });

    if (typeof onCloseCallback === 'function') {
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
        onCloseCallback();
      });
    } else {
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
      });
    }

    // Light-dismiss fallback where closedby="any" is unsupported (e.g., Safari)
    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const needsLightDismiss = dialog.getAttribute('closedby') === 'any' || dialog.id === 'mobile-drawer';
    if (needsLightDismiss && (!('closedBy' in HTMLDialogElement.prototype) || dialog.id === 'mobile-drawer')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          closeTopLayer(dialog);
        }
        pressedOutside = false;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    // --- Auto-update copyright year ---
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) {
      const currentYear = new Date().getFullYear();
      yearEl.textContent = String(Math.max(2026, currentYear));
    }

    // --- Header Scroll Polish ---
    const siteHeader = document.getElementById('site-header');
    const heroSection = document.getElementById('home');
    const stickyMobileCta = document.getElementById('sticky-cta-mobile');

    if (siteHeader) {
      const onScroll = () => {
        siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // --- Mobile Sticky CTA (Visible only between Hero and Contact/Footer) ---
    const contactElForSticky = document.getElementById('contact');
    const footerElForSticky = document.querySelector('.site-footer');
    if (stickyMobileCta && heroSection && 'IntersectionObserver' in window) {
      let heroInView = true;
      let contactOrFooterInView = false;

      const updateStickyVisibility = () => {
        stickyMobileCta.classList.toggle('is-visible', !heroInView && !contactOrFooterInView);
      };

      const heroObserver = new IntersectionObserver(
        (entries) => {
          heroInView = entries.some((entry) => entry.isIntersecting);
          updateStickyVisibility();
        },
        { threshold: 0.1 }
      );
      heroObserver.observe(heroSection);

      const suppressTargets = [contactElForSticky, footerElForSticky].filter(Boolean);
      if (suppressTargets.length > 0) {
        const visibleSuppressors = new Set();
        const suppressObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) visibleSuppressors.add(entry.target);
              else visibleSuppressors.delete(entry.target);
            });
            contactOrFooterInView = visibleSuppressors.size > 0;
            updateStickyVisibility();
          },
          { threshold: 0.05 }
        );
        suppressTargets.forEach((el) => suppressObserver.observe(el));
      }
    }

    // --- Active Nav Link Tracking (IntersectionObserver) ---
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const observedSections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (observedSections.length > 0 && 'IntersectionObserver' in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('active', isMatch);
              if (isMatch) link.setAttribute('aria-current', 'location');
              else link.removeAttribute('aria-current');
            });
          });
        },
        { rootMargin: '-28% 0px -58% 0px', threshold: 0 }
      );
      observedSections.forEach((sec) => navObserver.observe(sec));
    }

    // --- Mobile Navigation Drawer (<dialog>) ---
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerOpenBtn = document.getElementById('drawer-open');
    const drawerCloseBtn = document.getElementById('drawer-close');

    if (mobileDrawer && drawerOpenBtn) {
      attachDialogBehaviors(mobileDrawer, () => {
        drawerOpenBtn.setAttribute('aria-expanded', 'false');
      });

      drawerOpenBtn.addEventListener('click', () => {
        mobileDrawer.removeAttribute('data-closing');
        mobileDrawer.showModal();
        drawerOpenBtn.setAttribute('aria-expanded', 'true');
      });

      if (drawerCloseBtn) {
        drawerCloseBtn.addEventListener('click', () => closeTopLayer(mobileDrawer));
      }

      mobileDrawer.querySelectorAll('[data-drawer-link], [data-drawer-close]').forEach((el) => {
        el.addEventListener('click', () => closeTopLayer(mobileDrawer));
      });
    }

    // --- Service Details Native Modal (<dialog>) ---
    const serviceDialog = document.getElementById('service-dialog');
    const serviceKicker = document.getElementById('service-dialog-kicker');
    const serviceTitle = document.getElementById('service-dialog-title');
    const serviceSummary = document.getElementById('service-dialog-summary');
    const serviceDeliverables = document.getElementById('service-dialog-deliverables');
    const serviceOutcomes = document.getElementById('service-dialog-outcomes');
    const serviceNaics = document.getElementById('service-dialog-naics');
    const serviceRfpBtn = document.getElementById('service-dialog-rfp');
    let activeServiceValue = 'AI Implementation & Automation';

    if (serviceDialog) {
      attachDialogBehaviors(serviceDialog);
      serviceDialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
        btn.addEventListener('click', () => closeTopLayer(serviceDialog));
      });

      document.querySelectorAll('[data-service]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
          const key = trigger.getAttribute('data-service');
          const data = SERVICE_DETAILS[key];
          if (!data) return;

          activeServiceValue = data.serviceValue;
          if (serviceKicker) serviceKicker.textContent = data.kicker;
          if (serviceTitle) serviceTitle.textContent = data.title;
          if (serviceSummary) serviceSummary.textContent = data.summary;

          if (serviceDeliverables) {
            serviceDeliverables.replaceChildren(
              ...data.deliverables.map((item) => {
                const li = document.createElement('li');
                li.textContent = item;
                return li;
              })
            );
          }

          if (serviceOutcomes) {
            serviceOutcomes.replaceChildren(
              ...data.outcomes.map((item) => {
                const li = document.createElement('li');
                li.textContent = item;
                return li;
              })
            );
          }

          if (serviceNaics) {
            serviceNaics.replaceChildren(
              ...data.naics.map((code) => {
                const span = document.createElement('span');
                span.textContent = `NAICS ${code}`;
                return span;
              })
            );
          }

          serviceDialog.removeAttribute('data-closing');
          serviceDialog.showModal();
        });
      });

      if (serviceRfpBtn) {
        serviceRfpBtn.addEventListener('click', async () => {
          await closeTopLayer(serviceDialog);
          jumpToContactWithService(activeServiceValue);
        });
      }
    }

    // --- Capability Statement Modal (<dialog>) ---
    const capabilityDialog = document.getElementById('capability-dialog');
    const printCapBtn = document.getElementById('print-capability-btn');

    if (capabilityDialog) {
      attachDialogBehaviors(capabilityDialog);
      capabilityDialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
        btn.addEventListener('click', () => closeTopLayer(capabilityDialog));
      });

      document.querySelectorAll('[data-open-capability]').forEach((btn) => {
        btn.addEventListener('click', () => {
          capabilityDialog.removeAttribute('data-closing');
          capabilityDialog.showModal();
        });
      });

      if (printCapBtn) {
        printCapBtn.addEventListener('click', () => window.print());
      }
    }

    // --- Prefill Service Select & Scroll to Contact ---
    function jumpToContactWithService(serviceLabel) {
      const selectEl = document.getElementById('service-focus');
      const contactEl = document.getElementById('contact');
      const nameInput = document.getElementById('name');
      if (selectEl && serviceLabel) {
        const hasMatch = Array.from(selectEl.options).some((opt) => opt.value === serviceLabel);
        if (hasMatch) selectEl.value = serviceLabel;
      }
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
      if (nameInput) {
        window.setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    }

    document.querySelectorAll('[data-prefill-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const svc = btn.getAttribute('data-prefill-service');
        jumpToContactWithService(svc);
      });
    });

    // --- Copy-to-Clipboard for Procurement Codes (CAGE / DUNS) ---
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        if (!value) return;
        const originalText = btn.textContent;
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(value);
          } else {
            const temp = document.createElement('textarea');
            temp.value = value;
            temp.setAttribute('readonly', '');
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            temp.remove();
          }
          btn.textContent = 'Copied';
          btn.classList.add('is-copied');
          announcePolite(`Copied ${value} to clipboard.`);
          window.setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('is-copied');
          }, 2000);
        } catch {
          announcePolite(`Unable to copy ${value}.`);
        }
      });
    });

    // --- Progressive Scroll Reveal (Opt-In, Reduced-Motion Safe) ---
    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (revealEls.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion) {
      document.documentElement.classList.add('js-reveal-ready');
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }

    // --- Accessible Post-Interaction Form Validation & Formspree AJAX ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('contact-submit');

    if (contactForm) {
      const supportsUserInvalid = Boolean(window.CSS?.supports?.('selector(:user-invalid)'));
      const dirtyState = new WeakMap();
      const flagged = new WeakSet();
      const announced = new WeakSet();

      const linkError = (el, shown) => {
        const errorId = el.dataset.error;
        if (!errorId) return;
        const ids = (el.getAttribute('aria-describedby') || '')
          .split(/\s+/)
          .filter((id) => id && id !== errorId);
        if (shown) ids.push(errorId);
        if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
        else el.removeAttribute('aria-describedby');
      };

      const spokenErrorText = (el) => {
        const errorNode = el.dataset.error ? document.getElementById(el.dataset.error) : null;
        if (!errorNode) return '';
        const labelText = el.labels?.[0]?.textContent?.replace('*', '').trim() || '';
        const msg = errorNode.textContent.replace(/^!/, '').trim();
        return labelText ? `${labelText}: ${msg}` : msg;
      };

      const syncFieldAria = (el, shouldAnnounce = false) => {
        if (!el?.matches?.('input, select, textarea') || el.name === '_gotcha') return;
        const isInvalid = supportsUserInvalid
          ? el.matches(':user-invalid')
          : Boolean(dirtyState.get(el)?.hasBlurred && !el.validity.valid);

        if (!supportsUserInvalid && dirtyState.get(el)?.hasBlurred) {
          el.classList.toggle('user-invalid-fallback', !el.validity.valid);
        }

        if (isInvalid) {
          if (shouldAnnounce && !announced.has(el)) {
            const msg = spokenErrorText(el);
            if (msg) announcePolite(msg, 400);
            announced.add(el);
          }
          el.setAttribute('aria-invalid', 'true');
          linkError(el, true);
          flagged.add(el);
        } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
          el.setAttribute('aria-invalid', 'false');
          linkError(el, false);
          flagged.delete(el);
          announced.delete(el);
        }
      };

      contactForm.querySelectorAll('input, select, textarea').forEach((el) => {
        if (el.name !== '_gotcha') el.setAttribute('aria-invalid', 'false');
      });

      contactForm.addEventListener('input', (e) => {
        const el = e.target;
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        syncFieldAria(el, false);
      });

      contactForm.addEventListener('blur', (e) => {
        const el = e.target;
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        if (state.hasInteracted) state.hasBlurred = true;
        dirtyState.set(el, state);
        syncFieldAria(el, true);
      }, true);

      contactForm.addEventListener('invalid', (e) => {
        const el = e.target;
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        announced.add(el);
        syncFieldAria(el, false);
      }, true);

      contactForm.addEventListener('reset', () => {
        window.setTimeout(() => {
          contactForm.querySelectorAll('input, select, textarea').forEach((el) => {
            dirtyState.delete(el);
            el.classList.remove('user-invalid-fallback');
            syncFieldAria(el, false);
          });
        });
      });

      const showFormStatus = (type, message) => {
        if (!formStatus) return;
        const box = document.createElement('div');
        box.className = `form-status-msg ${type === 'success' ? 'is-success' : 'is-error'}`;
        box.textContent = message;
        formStatus.replaceChildren(box);
      };

      contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Trigger native constraint validation and move focus to first invalid field
        if (!contactForm.checkValidity()) {
          const firstInvalid = contactForm.querySelector(':invalid');
          contactForm.querySelectorAll(':invalid').forEach((el) => {
            dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
            syncFieldAria(el, false);
          });
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const originalLabel = submitBtn ? submitBtn.textContent : 'Send Inquiry';
        if (submitBtn) {
          submitBtn.textContent = 'Sending inquiry...';
          submitBtn.disabled = true;
        }
        if (formStatus) formStatus.replaceChildren();

        try {
          const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: { Accept: 'application/json' },
          });

          if (response.ok) {
            showFormStatus(
              'success',
              'Thank you. Your inquiry has been received — our team will follow up within one business day.'
            );
            contactForm.reset();
          } else {
            const payload = await response.json().catch(() => null);
            const detail = Array.isArray(payload?.errors)
              ? payload.errors.map((err) => err.message).join(', ')
              : 'There was a problem submitting your inquiry. Please email contact@mitchellenterprisegrp.com directly.';
            showFormStatus('error', detail);
          }
        } catch {
          showFormStatus(
            'error',
            'Network error while sending your inquiry. Please try again or email contact@mitchellenterprisegrp.com.'
          );
        } finally {
          if (submitBtn) {
            submitBtn.textContent = originalLabel;
            submitBtn.disabled = false;
          }
        }
      });
    }

    // --- Lazy-Loaded Calendly Popup (with Safe New-Tab Fallback) ---
    let calendlyPromise = null;

    function loadCalendly() {
      if (window.Calendly) return Promise.resolve();
      if (calendlyPromise) return calendlyPromise;

      calendlyPromise = new Promise((resolve, reject) => {
        if (!document.querySelector(`link[href="${CONFIG.calendlyCss}"]`)) {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = CONFIG.calendlyCss;
          document.head.appendChild(link);
        }

        const script = document.createElement('script');
        script.src = CONFIG.calendlyJs;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => {
          calendlyPromise = null;
          reject(new Error('Calendly failed to load'));
        };
        document.body.appendChild(script);
      });

      return calendlyPromise;
    }

    function openCalendlyPopup() {
      loadCalendly()
        .then(() => {
          if (window.Calendly?.initPopupWidget) {
            window.Calendly.initPopupWidget({
              url: CONFIG.calendlyUrl,
              color: '#0099CC',
              textColor: '#ffffff',
              branding: false,
            });
          } else {
            window.open(CONFIG.calendlyUrl, '_blank', 'noopener,noreferrer');
          }
        })
        .catch(() => {
          window.open(CONFIG.calendlyUrl, '_blank', 'noopener,noreferrer');
        });
    }

    document.querySelectorAll('.calendly-trigger').forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        openCalendlyPopup();
      });
    });

    // Warm Calendly assets when contact section enters view
    const contactSection = document.getElementById('contact');
    if (contactSection && 'IntersectionObserver' in window) {
      const warmObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadCalendly().catch(() => {});
            warmObserver.disconnect();
          }
        },
        { rootMargin: '250px' }
      );
      warmObserver.observe(contactSection);
    }
  });
})();
