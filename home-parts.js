/* PCS marketing site — structural parts: Photo, Header (mega-menu), Hero,
   Marquee, Footer, CookieBanner.
   Composes design-system primitives from window.PCSDesignSystem_269f6d
   and icons from window.PCSIcons. Extends window.PCSHome. */
(function () {
  const W = window.PCSHome = window.PCSHome || {};
  /* Booking links, one per person. Change them here only. */
  const INITIAL_CALL = "https://calendly.com/propertyclinicsolutions/initial-call-with-abraham";
  W.BOOKING = {
    ginger: INITIAL_CALL,
    abraham: INITIAL_CALL,
    emmanuel: INITIAL_CALL
  };
  const CALENDLY = W.BOOKING.abraham;
  W.CALENDLY = CALENDLY;

  /* ---- Scroll-lit steps, shared by the homepage and every K.Timeline ----
     Measures the step dots. If they sit in one row, a horizontal line joins
     them; in one column (phones), a vertical line. The line fills with the
     scroll and each step lights as the fill reaches it. Grids that wrap onto
     several rows get no line and light step by step. Reduced motion shows the
     finished state. */
  function useSteps(ref) {
    const [prog, setProg] = React.useState(0);
    const [lit, setLit] = React.useState(0);
    const [track, setTrack] = React.useState(null);
    React.useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dots = () => Array.from(el.querySelectorAll("[data-dot]"));
      let geo = null;
      const measure = () => {
        const d = dots(),
          g = el.getBoundingClientRect();
        if (d.length < 2) {
          geo = null;
          setTrack(null);
          return;
        }
        const c = d.map(x => {
          const r = x.getBoundingClientRect();
          return {
            x: r.left + r.width / 2 - g.left,
            y: r.top + r.height / 2 - g.top
          };
        });
        const sameRow = c.every(p => Math.abs(p.y - c[0].y) < 4);
        const sameCol = c.every(p => Math.abs(p.x - c[0].x) < 4);
        const last = c[c.length - 1];
        geo = sameRow ? {
          o: "h",
          x: c[0].x,
          y: c[0].y,
          len: last.x - c[0].x
        } : sameCol ? {
          o: "v",
          x: c[0].x,
          y: c[0].y,
          len: last.y - c[0].y
        } : null;
        setTrack(geo);
      };
      const update = () => {
        const n = dots().length,
          vh = window.innerHeight;
        if (reduce) {
          setProg(1);
          setLit(n);
          return;
        }
        const g = el.getBoundingClientRect();
        if (geo && geo.o === "h") {
          const p = Math.min(1, Math.max(0, (vh * 0.78 - g.top) / (vh * 0.4)));
          setProg(p);
          setLit(p <= 0 ? 0 : Math.min(n, 1 + Math.floor(p * (n - 1) + 1e-6)));
        } else {
          const line = vh * 0.62;
          if (geo && geo.o === "v") setProg(Math.min(1, Math.max(0, (line - (g.top + geo.y)) / geo.len)));else setProg(0);
          setLit(dots().filter(x => x.getBoundingClientRect().top < line).length);
        }
      };
      const relayout = () => {
        measure();
        update();
      };
      relayout();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
      window.addEventListener("load", relayout);
      window.addEventListener("resize", relayout);
      window.addEventListener("scroll", update, {
        passive: true
      });
      return () => {
        window.removeEventListener("load", relayout);
        window.removeEventListener("resize", relayout);
        window.removeEventListener("scroll", update);
      };
    }, []);
    return {
      prog,
      lit,
      track
    };
  }
  W.useSteps = useSteps;
  function StepTrack({
    track,
    prog
  }) {
    if (!track) return null;
    const h = track.o === "h";
    return /*#__PURE__*/React.createElement("div", {
      className: "pcs-tl-track",
      "aria-hidden": "true",
      style: h ? {
        left: track.x,
        top: track.y - 1,
        width: track.len,
        height: 2
      } : {
        left: track.x - 1,
        top: track.y,
        height: track.len,
        width: 2
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-tl-fill",
      style: {
        transform: (h ? "scaleX(" : "scaleY(") + prog + ")"
      }
    }));
  }
  W.StepTrack = StepTrack;
  /* Ticketing link for the featured event (Empowerment Through Property). */
  const EVENTBRITE = "https://www.eventbrite.com/e/empowerment-through-property-landlord-expo-wealth-meets-health-tickets-1990065361066?lid=zj5izzdshlrl";
  W.EVENTBRITE = EVENTBRITE;
  /* Web3Forms access key for the contact form (form-to-email relay). Get a free
     key at https://web3forms.com (enter your inbox email) and paste it here. */
  const WEB3FORMS_KEY = "d379e4a7-a1d0-46b7-b087-16db369a8d3f";
  W.WEB3FORMS_KEY = WEB3FORMS_KEY;
  /* Brevo subscription-form endpoint for the newsletter signup. Created in Brevo
     (Contacts > Forms) with double opt-in ON, so Brevo sends the confirmation
     email and manages unsubscribes. The site posts the email here directly. */
  const BREVO_NEWSLETTER_URL = "https://c781fac4.sibforms.com/serve/MUIFACFLwA9tG6K2st4h_ItOJxsNbHLveaCEKOFPZNvIazvaLT2FeVi8B7Iy5NcEHFz8Htt7zRhwTuksYaXc7BU-aFHhxojW-QoczOiDlJfXLAL9imdp5rhsLZDa3AGfG1Wqc7L21-MSee3jmUphcbszI0Qvceo-AbZY049sFRXZSKSRsKpvIPGJxlBdh0XShgUBxTjfoqRFDWrxgw==";
  W.BREVO_NEWSLETTER_URL = BREVO_NEWSLETTER_URL;

  /* Newsletter sign-up shared by the home section and the popup. Brevo only
     answers no-cors, so the reply cannot be read: a network failure (offline,
     blocked, timed out) is the one error we can detect, and it returns false so
     the form can say so and keep the email. */
  W.subscribeNewsletter = async function (form) {
    const fd = new FormData(form);
    fd.append("email_address_check", ""); // Brevo honeypot: must stay empty
    fd.append("locale", "en");
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const t = ctrl && setTimeout(() => ctrl.abort(), 15000);
    try {
      await fetch(BREVO_NEWSLETTER_URL, {
        method: "POST",
        mode: "no-cors",
        body: fd,
        signal: ctrl ? ctrl.signal : undefined
      });
      return true;
    } catch (err) {
      return false;
    } finally {
      if (t) clearTimeout(t);
    }
  };
  W.NewsletterError = function () {
    return /*#__PURE__*/React.createElement("p", {
      role: "alert",
      style: {
        font: "500 14px/1.5 var(--font-sans)",
        color: "#9c241b",
        margin: "12px 0 0"
      }
    }, "That did not go through. Check your connection and try again.");
  };
  W.PrivacyNote = function ({
    size = 12.5
  }) {
    return /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 " + size + "px/1.5 var(--font-sans)",
        color: "var(--text-muted)",
        margin: "12px 0 0"
      }
    }, "By subscribing you agree to our ", /*#__PURE__*/React.createElement("a", {
      href: path("privacy"),
      style: {
        color: "var(--pcs-blue)",
        fontWeight: 600
      }
    }, "Privacy Policy"), ". We will email you a link to confirm.");
  };

  /* Google Analytics 4 — loaded only after the visitor accepts the "Statistics"
     cookie (GDPR). Cookieless Cloudflare analytics loads separately via the
     beacon in each page's <head>. */
  const GA4_ID = "G-5LQ774ZZNW";
  W.GA4_ID = GA4_ID;
  let ga4Loaded = false;
  function loadGA4() {
    if (ga4Loaded || !GA4_ID || GA4_ID.indexOf("G-") !== 0) return;
    ga4Loaded = true;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID, {
      anonymize_ip: true
    });
  }
  W.loadGA4 = loadGA4;
  try {
    const saved = JSON.parse(localStorage.getItem("pcs-cookie-consent-v1") || "null");
    if (saved && saved.statistics) loadGA4();
  } catch (e) {}
  const RISK = "Your home may be repossessed if you do not keep up repayments on your mortgage.";
  W.RISK = RISK;

  /* Internal links are written bare ("protection", "blog/income-protection").
     A bare href resolves against the CURRENT directory, so from /blog/anything
     "protection" resolved to /blog/protection and 404'd. Every internal link
     goes through this so it always resolves from the site root. Anchors,
     mailto:, tel: and absolute URLs are left alone. */
  function path(href) {
    if (!href) return href;
    if (/^([a-z]+:|\/\/|\/|#)/i.test(href)) return href;
    return "/" + href;
  }
  W.path = path;
  const reduceMotion = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Counts a stat up from zero when it scrolls into view. Parses a leading
     number out of values like "500+", "£48m", "14 days" and keeps the rest. */
  function CountUp({
    value,
    duration = 1400
  }) {
    const ref = React.useRef(null);
    const [disp, setDisp] = React.useState(value);
    const [pop, setPop] = React.useState(false);
    React.useEffect(() => {
      const m = String(value).match(/^(\D*)([\d.,]+)(.*)$/);
      if (!m) {
        setDisp(value);
        return;
      }
      const pre = m[1],
        rawNum = m[2],
        suf = m[3];
      const target = parseFloat(rawNum.replace(/,/g, ""));
      if (isNaN(target)) {
        setDisp(value);
        return;
      }
      if (reduceMotion()) {
        setDisp(value);
        return;
      }
      const decimals = (rawNum.split(".")[1] || "").length;
      const fmt = n => pre + n.toLocaleString("en-GB", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }) + suf;
      const el = ref.current;
      let raf,
        running = false,
        done = false,
        popTimer;
      const run = () => {
        running = true;
        const start = performance.now();
        const tick = now => {
          /* Clamp at 0: the first frame can be stamped a hair before start,
             which made the count briefly show "-0+". */
          const t = Math.min(1, Math.max(0, (now - start) / duration));
          const e = 1 - Math.pow(1 - t, 3);
          if (t < 1) {
            setDisp(fmt(target * e));
            raf = requestAnimationFrame(tick);
          } else {
            setDisp(value);
            running = false;
            done = true;
            setPop(true);
            popTimer = setTimeout(() => setPop(false), 380);
          }
        };
        raf = requestAnimationFrame(tick);
      };
      // Keep the real value in the markup until the animation actually starts.
      // This way crawlers, previews, and the prerenderer bake "500+", not "0+".
      if (!("IntersectionObserver" in window) || !el) {
        return;
      }
      // Animates once, the first time the stat scrolls into view.
      const io = new IntersectionObserver(ents => {
        ents.forEach(en => {
          if (en.isIntersecting && !running && !done) {
            setDisp(fmt(0));
            run();
          }
        });
      }, {
        threshold: 0.5
      });
      io.observe(el);
      return () => {
        if (raf) cancelAnimationFrame(raf);
        clearTimeout(popTimer);
        io.disconnect();
      };
    }, [value, duration]);
    return /*#__PURE__*/React.createElement("span", {
      ref: ref,
      className: pop ? "pcs-count-pop" : "",
      style: {
        display: "inline-block"
      }
    }, disp);
  }
  W.CountUp = CountUp;

  /* Thin Royal-Blue bar at the very top that tracks scroll progress. */
  function ScrollProgress() {
    const ref = React.useRef(null);
    React.useEffect(() => {
      /* Browsers with scroll-driven animations run the bar in CSS
         (.pcs-scroll-progress in site.css), off the main thread. */
      if (window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()")) return;
      const onScroll = () => {
        const d = document.documentElement;
        const max = d.scrollHeight - d.clientHeight;
        const p = max > 0 ? d.scrollTop / max : 0;
        if (ref.current) ref.current.style.transform = "scaleX(" + Math.min(1, Math.max(0, p)) + ")";
      };
      window.addEventListener("scroll", onScroll, {
        passive: true
      });
      window.addEventListener("resize", onScroll);
      onScroll();
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }, []);
    return /*#__PURE__*/React.createElement("div", {
      ref: ref,
      className: "pcs-scroll-progress",
      "aria-hidden": "true",
      style: {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        zIndex: 120,
        background: "var(--pcs-blue)",
        transformOrigin: "left",
        transform: "scaleX(0)"
      }
    });
  }
  W.ScrollProgress = ScrollProgress;

  /* Unsplash photo with a branded gradient + symbol fallback that always shows
     if the network image fails to load. */
  function Photo({
    id,
    alt = "",
    h,
    tone = "blue",
    radius = 24,
    eager = false,
    pos = "50% 50%",
    style,
    className = "",
    slides,
    interval = 5000
  }) {
    const grad = tone === "emerald" ? "linear-gradient(150deg,#E3F4EC,#d3ecdf)" : tone === "ink" ? "linear-gradient(150deg,#13224a,#0C1A3A)" : "linear-gradient(150deg,#E7ECFA,#dbe3f9)";
    const resolve = key => window.__resources && window.__resources["photo_" + key] || path(`assets/photos/${key}.jpg`);

    // A slideshow is opt-in: pass `slides` as [{ id, alt }]. With one slide or
    // none it behaves exactly like the plain single-image Photo.
    const frames = Array.isArray(slides) && slides.length ? slides : [{
      id,
      alt
    }];
    const [i, setI] = React.useState(0);
    const [paused, setPaused] = React.useState(false);
    const reduced = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
    React.useEffect(() => {
      if (frames.length < 2 || paused || reduced) return;
      const t = setInterval(() => setI(n => (n + 1) % frames.length), interval);
      return () => clearInterval(t);
    }, [frames.length, paused, reduced, interval]);
    return /*#__PURE__*/React.createElement("div", {
      className: className,
      style: {
        position: "relative",
        height: h,
        borderRadius: radius,
        background: grad,
        overflow: "hidden",
        ...style
      },
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false)
    }, /*#__PURE__*/React.createElement("img", {
      src: window.__resources && window.__resources.logoSymbol || path("assets/logos/pcs-symbol.svg"),
      alt: "",
      "aria-hidden": "true",
      style: {
        position: "absolute",
        right: -28,
        bottom: -28,
        width: 180,
        opacity: tone === "ink" ? 0.16 : 0.12
      }
    }), frames.map((f, n) => /*#__PURE__*/React.createElement("img", {
      key: f.id,
      src: resolve(f.id),
      alt: n === i ? f.alt || alt : "",
      "aria-hidden": n === i ? undefined : "true",
      loading: eager && n === 0 ? "eager" : "lazy",
      fetchpriority: eager && n === 0 ? "high" : undefined,
      onError: e => {
        e.currentTarget.style.display = "none";
      },
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: pos,
        display: "block",
        opacity: n === i ? 1 : 0,
        transition: reduced ? "none" : "opacity .9s ease-in-out"
      }
    })), frames.length > 1 && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        right: 6,
        bottom: 6,
        display: "flex",
        gap: 0,
        zIndex: 2
      }
    }, frames.map((f, n) => /*#__PURE__*/React.createElement("button", {
      key: f.id,
      type: "button",
      "aria-label": `Show photo ${n + 1} of ${frames.length}`,
      "aria-current": n === i ? "true" : undefined,
      onClick: () => setI(n),
      style: {
        width: 24,
        height: 24,
        padding: 0,
        border: 0,
        background: "transparent",
        cursor: "pointer",
        display: "grid",
        placeItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        width: 8,
        height: 8,
        borderRadius: "50%",
        border: "1px solid rgba(255,255,255,.85)",
        background: n === i ? "#fff" : "rgba(255,255,255,.28)",
        transition: "background .3s ease"
      }
    })))));
  }
  W.Photo = Photo;
  const MORTGAGE_LINKS = [{
    icon: "key",
    title: "First-Time Buyers",
    desc: "From Agreement in Principle to keys in hand.",
    href: "first-time-buyers"
  }, {
    icon: "house2",
    title: "Remortgage",
    desc: "Switch before your deal ends and the lender's higher standard rate kicks in.",
    href: "remortgage"
  }, {
    icon: "trendingUp",
    title: "Buy to Let",
    desc: "Standard buy-to-let, HMOs, limited company and portfolios.",
    href: "buy-to-let"
  }, {
    icon: "users",
    title: "HMO Mortgages",
    desc: "Specialist finance for houses in multiple occupation.",
    href: "hmo-mortgages"
  }, {
    icon: "building",
    title: "Portfolio Landlords",
    desc: "Four or more mortgaged properties, financed as a whole.",
    href: "portfolio-landlord-mortgages"
  }, {
    icon: "user",
    title: "Self-Employed Mortgages",
    desc: "Lenders who assess real income properly.",
    href: "self-employed"
  }, {
    icon: "users",
    title: "Foreign Nationals",
    desc: "Visa holders, settled status and indefinite leave to remain (ILR). A visa does not automatically prevent you from getting a mortgage.",
    href: "foreign-nationals"
  }, {
    icon: "calculator",
    title: "Mortgage Calculator",
    desc: "See what you could borrow in plain numbers.",
    href: "calculator"
  }];
  const PROTECTION_LINKS = [{
    icon: "heart",
    title: "Life Insurance",
    desc: "Cover that pays out so your home stays yours.",
    href: "life-insurance"
  }, {
    icon: "shield",
    title: "Income Protection",
    desc: "Replace part of your income if you cannot work.",
    href: "income-protection"
  }, {
    icon: "award",
    title: "Critical Illness",
    desc: "A lump sum if you are diagnosed with a serious illness.",
    href: "critical-illness"
  }, {
    icon: "building",
    title: "Buildings and Contents",
    desc: "Protect the building and everything inside it.",
    href: "buildings-contents"
  }];
  const ABOUT_LINKS = [{
    icon: "users",
    title: "About Us",
    desc: "Who we are, how we work, and how we are regulated.",
    href: "about"
  }, {
    icon: "book",
    title: "Blog",
    desc: "Guides on mortgages, protection and property finance.",
    href: "blog/"
  }, {
    icon: "calendar",
    title: "Events",
    desc: "Property education events, in person and online.",
    href: "events"
  }, {
    icon: "cap",
    title: "Careers",
    desc: "Join the team. One part time role open now.",
    href: "careers"
  }];
  function MegaPanel({
    links,
    footnote,
    overview,
    onNavigate,
    tone = "blue"
  }) {
    const {
      Icon
    } = window.PCSIcons;
    /* One colour per panel: mortgages blue, protection green (5/12/2026). */
    const g = tone === "green";
    const ac = g ? "var(--pcs-emerald)" : "var(--pcs-blue)",
      acText = g ? "var(--pcs-emerald-press)" : "var(--pcs-blue)",
      tint = g ? "var(--pcs-emerald-tint)" : "var(--pcs-blue-tint)";
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: links.length < 2 ? "minmax(0,1fr)" : "repeat(2, minmax(0,1fr))",
        gap: 4
      }
    }, overview && /*#__PURE__*/React.createElement("a", {
      href: path(overview.href),
      onClick: onNavigate,
      className: "pcs-mega-link pcs-link-row",
      style: {
        gridColumn: "1 / -1",
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 16px",
        borderRadius: 12,
        textDecoration: "none",
        font: "700 14px var(--font-sans)",
        color: acText
      }
    }, overview.label, " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 15
    })), links.map(l => /*#__PURE__*/React.createElement("a", {
      key: l.title,
      href: path(l.href),
      onClick: onNavigate,
      className: "pcs-mega-link",
      style: {
        display: "flex",
        gap: 14,
        padding: "14px 16px",
        borderRadius: 12,
        textDecoration: "none"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "none",
        width: 40,
        height: 40,
        borderRadius: 10,
        background: tint,
        color: ac,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: l.icon,
      size: 20
    })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "block",
        font: "700 15px var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, l.title), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "block",
        font: "400 13.5px/1.4 var(--font-sans)",
        color: "var(--text-muted)",
        marginTop: 3
      }
    }, l.desc)))), footnote && /*#__PURE__*/React.createElement("div", {
      style: {
        gridColumn: "1 / -1",
        marginTop: 6,
        padding: "14px 16px",
        borderRadius: 12,
        background: tint,
        display: "flex",
        alignItems: "center",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "none",
        width: 34,
        height: 34,
        borderRadius: 9,
        background: "#fff",
        color: ac,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 18
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        font: "600 14px var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, footnote)));
  }

  /* Site-wide event announcement bar. Sits above the sticky header, scrolls
     away on scroll, and can be dismissed (remembered per browser). */
  function AnnouncementBar() {
    const {
      Icon
    } = window.PCSIcons;
    const KEY = "pcs-announce-free-consultation";
    const [show, setShow] = React.useState(true);
    React.useEffect(() => {
      try {
        if (localStorage.getItem(KEY)) setShow(false);
      } catch (e) {}
    }, []);
    const dismiss = e => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      try {
        localStorage.setItem(KEY, "1");
      } catch (e2) {}
      setShow(false);
    };
    if (!show) return null;
    /* Static since 4/12/2026: the scrolling loop could not be paused by
       keyboard or touch users (WCAG 2.2.2). One copy, centred; the long line
       is swapped for a short one on phones. */
    const Seg = () => /*#__PURE__*/React.createElement("span", {
      className: "pcs-ann__seg",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "0 14px",
        font: "600 14px var(--font-sans)",
        color: "rgba(255,255,255,.92)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-ann__tag",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        font: "700 11px var(--font-sans)",
        letterSpacing: ".14em",
        textTransform: "uppercase",
        color: "var(--pcs-gold)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 13
    }), " Free consultation"), /*#__PURE__*/React.createElement("span", {
      className: "pcs-ann__long"
    }, "Talk to an adviser for 15 minutes at no cost"), /*#__PURE__*/React.createElement("span", {
      className: "pcs-ann__short",
      style: {
        whiteSpace: "nowrap"
      }
    }, "Free 15-minute adviser call"), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        fontWeight: 700,
        color: "#fff",
        whiteSpace: "nowrap"
      }
    }, "Get Started ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 13
    })));
    return /*#__PURE__*/React.createElement("aside", {
      "aria-label": "Announcement",
      style: {
        background: "var(--pcs-ink)",
        color: "#fff",
        position: "relative",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: path("get-started"),
      style: {
        display: "block",
        textDecoration: "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-ann__row",
      style: {
        display: "flex",
        justifyContent: "center",
        padding: "9px 42px"
      }
    }, /*#__PURE__*/React.createElement(Seg, null))), /*#__PURE__*/React.createElement("button", {
      "aria-label": "Dismiss announcement",
      onClick: dismiss,
      className: "pcs-ann__close",
      style: {
        position: "absolute",
        right: 0,
        top: 0,
        bottom: 0,
        width: 42,
        background: "var(--pcs-ink)",
        border: "none",
        color: "rgba(255,255,255,.7)",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    })));
  }
  W.AnnouncementBar = AnnouncementBar;

  /* Phone-only action bar: Call and Get started within thumb reach.
     Appears once the header CTA has scrolled away and the cookie banner has
     been answered (both sit at the bottom edge). Hidden on the enquiry pages
     themselves. */
  function MobileActionBar() {
    const {
      Icon
    } = window.PCSIcons;
    const [show, setShow] = React.useState(false);
    const hidden = /\/(get-started|contact)(\.html)?\/?$/.test(location.pathname);
    React.useEffect(() => {
      if (hidden) return;
      const check = () => {
        let consent = false;
        try {
          consent = !!localStorage.getItem("pcs-cookie-consent-v1");
        } catch (e) {
          consent = true;
        }
        setShow(consent && window.scrollY > 400);
      };
      window.addEventListener("scroll", check, {
        passive: true
      });
      check();
      return () => window.removeEventListener("scroll", check);
    }, []);
    if (hidden) return null;
    return /*#__PURE__*/React.createElement("div", {
      className: "pcs-actionbar" + (show ? " is-shown" : ""),
      "aria-hidden": !show
    }, /*#__PURE__*/React.createElement("a", {
      href: "tel:03334040589",
      className: "pcs-actionbar__call",
      tabIndex: show ? 0 : -1
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 18
    }), " Call"), /*#__PURE__*/React.createElement("a", {
      href: path("get-started"),
      className: "pcs-actionbar__go",
      tabIndex: show ? 0 : -1
    }, "Get Started ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 18
    })));
  }
  function Header() {
    const {
      Button
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const [open, setOpen] = React.useState(null); // desktop mega: 'mortgages' | 'protection'
    const [drawer, setDrawer] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);
    const closeTimer = React.useRef(null);
    const burgerRef = React.useRef(null);
    React.useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 80);
      window.addEventListener("scroll", onScroll, {
        passive: true
      });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }, []);
    /* Remember the last panel so its contents stay mounted while the panel
       fades out. Without this the inner links unmount the instant `open`
       clears, and you watch an empty white box fade away. */
    const lastOpen = React.useRef(null);
    if (open) lastOpen.current = open;
    const shownPanel = open || lastOpen.current;
    const enter = k => {
      clearTimeout(closeTimer.current);
      setOpen(k);
    };
    /* Keyboard support for the dropdowns. The panel sits after the whole nav
       row in the page, so Tab alone would skip it: opening from the keyboard
       moves focus to the first link, Escape returns to the button, and
       tabbing out of the panel closes it. */
    const megaRef = React.useRef(null);
    const btnRefs = React.useRef({});
    const kbOpen = React.useRef(null);
    React.useEffect(() => {
      if (!open || kbOpen.current !== open) return;
      kbOpen.current = null;
      const t = setTimeout(() => {
        const a = megaRef.current && megaRef.current.querySelector("a");
        if (a) a.focus();
      }, 30);
      return () => clearTimeout(t);
    }, [open]);
    const onBtnKey = key => e => {
      if (e.key === "Escape") {
        setOpen(null);
        return;
      }
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        clearTimeout(closeTimer.current);
        if (open === key && e.key !== "ArrowDown") {
          setOpen(null);
          return;
        }
        kbOpen.current = key;
        setOpen(key);
      }
    };
    const onPanelKey = e => {
      if (e.key === "Escape") {
        const k = open;
        setOpen(null);
        if (k && btnRefs.current[k]) btnRefs.current[k].focus();
      }
    };
    const onPanelBlur = e => {
      const to = e.relatedTarget;
      if (!to || !megaRef.current || megaRef.current.contains(to)) return;
      if (to.classList && to.classList.contains("pcs-nav-btn") && to.getAttribute("aria-haspopup")) return;
      setOpen(null);
    };
    const leave = () => {
      closeTimer.current = setTimeout(() => setOpen(null), 140);
    };
    const closeAll = () => {
      setOpen(null);
      setDrawer(false);
    };
    const simpleLinks = [["Events", "events"], ["Contact", "contact"]];
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ScrollProgress, null), /*#__PURE__*/React.createElement(AnnouncementBar, null), /*#__PURE__*/React.createElement("header", {
      style: {
        position: "sticky",
        top: 0,
        zIndex: 80,
        background: scrolled ? "rgba(255,255,255,.85)" : "rgba(247,247,244,.72)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: scrolled || open ? "1px solid var(--border-subtle)" : "1px solid transparent",
        boxShadow: scrolled ? "0 8px 28px rgba(12,26,58,.09)" : "none",
        transition: "background .25s, border-color .25s, box-shadow .3s"
      },
      onMouseLeave: leave
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto",
        padding: scrolled ? "5px 28px" : "12px 28px",
        display: "flex",
        alignItems: "center",
        gap: 22,
        transition: "padding .3s cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "/",
      onClick: closeAll,
      style: {
        display: "flex",
        flex: "none"
      },
      "aria-label": "Property Clinic Solutions home"
    }, /*#__PURE__*/React.createElement("img", {
      src: window.__resources && window.__resources.logoH || path("assets/logos/pcs-logo-horizontal-web.svg"),
      alt: "Property Clinic Solutions",
      className: "pcs-logo",
      style: {
        height: 44,
        transformOrigin: "left center",
        transform: scrolled ? "scale(.76)" : "none",
        transition: "transform .3s cubic-bezier(0.22, 1, 0.36, 1)"
      }
    })), /*#__PURE__*/React.createElement("nav", {
      className: "pcs-nav",
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginLeft: 12
      }
    }, [["Mortgages", "mortgages"], ["Protection", "protection"], ["About", "about"]].map(([label, key]) => /*#__PURE__*/React.createElement("div", {
      key: key,
      onMouseEnter: () => enter(key),
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "pcs-nav-btn",
      "aria-expanded": open === key,
      "aria-haspopup": "true",
      "aria-controls": "pcs-mega-panel",
      ref: el => {
        btnRefs.current[key] = el;
      },
      onClick: () => {
        clearTimeout(closeTimer.current);
        setOpen(open === key ? null : key);
      },
      onKeyDown: onBtnKey(key),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        background: "none",
        border: "none",
        cursor: "pointer",
        font: "600 15px var(--font-sans)",
        color: open === key ? "var(--pcs-blue)" : "var(--text-body)",
        padding: "8px 12px",
        borderRadius: 8
      }
    }, label, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronDown",
      size: 15,
      style: {
        transition: "transform .2s",
        transform: open === key ? "rotate(180deg)" : "none"
      }
    })))), simpleLinks.map(([label, href]) => /*#__PURE__*/React.createElement("a", {
      key: label,
      href: path(href),
      onClick: closeAll,
      className: "pcs-nav-btn",
      style: {
        font: "600 15px var(--font-sans)",
        color: "var(--text-body)",
        textDecoration: "none",
        padding: "8px 12px",
        borderRadius: 8
      }
    }, label))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: "auto",
        display: "flex",
        alignItems: "center",
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "tel:03334040589",
      className: "pcs-nav-phone",
      style: {
        display: "flex",
        alignItems: "center",
        gap: 7,
        font: "700 15px var(--font-sans)",
        color: "var(--pcs-ink)",
        textDecoration: "none",
        whiteSpace: "nowrap"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 16
    }), " 0333 404 0589"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      href: path("get-started"),
      className: "pcs-book-btn"
    }, "Get Started"), /*#__PURE__*/React.createElement("button", {
      className: "pcs-burger",
      "aria-label": "Open menu",
      "aria-expanded": drawer,
      "aria-haspopup": "dialog",
      ref: burgerRef,
      onClick: () => setDrawer(true),
      style: {
        display: "none",
        background: "none",
        border: "none",
        color: "var(--pcs-ink)",
        cursor: "pointer",
        padding: 6
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "menu",
      size: 26
    })))), /*#__PURE__*/React.createElement("div", {
      className: "pcs-mega",
      id: "pcs-mega-panel",
      ref: megaRef,
      onMouseEnter: () => clearTimeout(closeTimer.current),
      onKeyDown: onPanelKey,
      onBlur: onPanelBlur,
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        top: "100%",
        pointerEvents: open ? "auto" : "none",
        /* hidden (after the fade) takes the closed panel's links out of the Tab order */
        visibility: open ? "visible" : "hidden",
        opacity: open ? 1 : 0,
        transform: open ? "translateY(0)" : "translateY(-8px)",
        transition: "opacity .18s var(--ease-out), transform .18s var(--ease-out), visibility 0s linear " + (open ? "0s" : ".18s")
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 18,
        boxShadow: "var(--shadow-lg)",
        padding: 18,
        marginTop: 6,
        maxWidth: 720
      }
    }, shownPanel === "mortgages" && /*#__PURE__*/React.createElement(MegaPanel, {
      links: MORTGAGE_LINKS,
      overview: {
        label: "All mortgages",
        href: "mortgages"
      },
      footnote: "Whole of market. 90+ lenders.",
      onNavigate: closeAll
    }), shownPanel === "protection" && /*#__PURE__*/React.createElement(MegaPanel, {
      links: PROTECTION_LINKS,
      overview: {
        label: "All protection",
        href: "protection"
      },
      footnote: "Whole of market protection advice. Reviewed every year.",
      onNavigate: closeAll,
      tone: "green"
    }), shownPanel === "about" && /*#__PURE__*/React.createElement(MegaPanel, {
      links: ABOUT_LINKS,
      footnote: "We advise. We protect. We teach.",
      onNavigate: closeAll
    }))))), drawer && /*#__PURE__*/React.createElement(MobileDrawer, {
      onClose: () => {
        setDrawer(false);
        if (burgerRef.current) burgerRef.current.focus();
      }
    }), /*#__PURE__*/React.createElement(MobileActionBar, null));
  }
  W.Header = Header;
  function MobileDrawer({
    onClose
  }) {
    const {
      Button
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    /* Slide in on mount, slide out before unmounting. Opening is deliberate so
       it is slower; dismissing is a system response so it snaps. */
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [shown, setShown] = React.useState(reduce);
    React.useEffect(() => {
      if (reduce) return;
      /* rAF gives the cleanest first frame, but it never fires in a background
         or throttled tab, which would leave the drawer parked off-screen. The
         timer is the fallback; setting the same state twice is a no-op. */
      const r = requestAnimationFrame(() => setShown(true));
      const t = setTimeout(() => setShown(true), 60);
      return () => {
        cancelAnimationFrame(r);
        clearTimeout(t);
      };
    }, [reduce]);
    const close = React.useCallback(() => {
      if (reduce) {
        onClose();
        return;
      }
      setShown(false);
      setTimeout(onClose, 180);
    }, [onClose, reduce]);
    const panelRef = React.useRef(null);
    React.useEffect(() => {
      const panel = panelRef.current;
      const first = panel && panel.querySelector("button");
      if (first) first.focus();
      const onKey = e => {
        if (e.key === "Escape") {
          e.preventDefault();
          close();
          return;
        }
        if (e.key !== "Tab" || !panel) return;
        const items = [...panel.querySelectorAll("a[href], button")];
        if (!items.length) return;
        const a = items[0],
          z = items[items.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [close]);
    const Section = ({
      title,
      links,
      color = "var(--pcs-blue)"
    }) => /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: "1px solid var(--border-subtle)",
        padding: "16px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-label",
      style: {
        color,
        marginBottom: 10
      }
    }, title), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, links.map(l => /*#__PURE__*/React.createElement("a", {
      key: l.title,
      href: path(l.href),
      onClick: close,
      style: {
        font: "600 16px var(--font-sans)",
        color: "var(--pcs-ink)",
        textDecoration: "none",
        padding: "8px 0"
      }
    }, l.title))));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 130
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: close,
      style: {
        position: "absolute",
        inset: 0,
        background: "rgba(12,26,58,.45)",
        opacity: shown ? 1 : 0,
        transition: "opacity " + (shown ? 240 : 180) + "ms var(--ease-out)"
      }
    }), /*#__PURE__*/React.createElement("div", {
      ref: panelRef,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Menu",
      style: {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        width: "min(360px, 88vw)",
        background: "#fff",
        boxShadow: "var(--shadow-xl)",
        overflowY: "auto",
        padding: "18px 22px 32px",
        transform: shown ? "translateX(0)" : "translateX(100%)",
        transition: "transform " + (shown ? 260 : 180) + "ms var(--ease-drawer, cubic-bezier(0.32,0.72,0,1))"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: window.__resources && window.__resources.logoH || path("assets/logos/pcs-logo-horizontal-web.svg"),
      alt: "Property Clinic Solutions",
      style: {
        height: 38
      }
    }), /*#__PURE__*/React.createElement("button", {
      "aria-label": "Close menu",
      onClick: close,
      style: {
        background: "none",
        border: "none",
        color: "var(--pcs-ink)",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 26
    }))), /*#__PURE__*/React.createElement(Section, {
      title: "Mortgages",
      links: MORTGAGE_LINKS
    }), /*#__PURE__*/React.createElement(Section, {
      title: "Protection",
      links: PROTECTION_LINKS,
      color: "var(--pcs-emerald-press)"
    }), /*#__PURE__*/React.createElement(Section, {
      title: "More",
      links: [{
        title: "About Us",
        href: "about"
      }, {
        title: "Careers",
        href: "careers"
      }, {
        title: "Blog",
        href: "blog/"
      }, {
        title: "Events",
        href: "events"
      }, {
        title: "Contact",
        href: "contact"
      }]
    }), /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      fullWidth: true,
      href: path("get-started"),
      style: {
        marginTop: 18
      }
    }, "Get Started"), /*#__PURE__*/React.createElement("a", {
      href: "tel:03334040589",
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 14,
        font: "700 16px var(--font-sans)",
        color: "var(--pcs-ink)",
        textDecoration: "none"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 17
    }), " 0333 404 0589")));
  }

  /* Homepage hero. This is the LIVE design: light paper background, photo on the
     right, floating proof cards. An older dark-background variant existed in
     this file and did not match what was deployed; do not reintroduce it. The
     dark styles (.pcs-hero-dark and the blob/dot layers) live in site.css,
     which index.html does not load, so a dark hero here renders as white text
     on a light background. */
  /* Google rating shown in the hero and the reviews header. Set by hand from the
     Google profile, not counted from the reviews array, so it cannot drift from
     what Google shows. Update count, average and checked date when reviews are added. */
  const GOOGLE_RATING = {
    avg: "5.0",
    count: 22,
    checked: "2026-12-18"
  };
  W.GOOGLE_RATING = GOOGLE_RATING;
  W.GOOGLE_REVIEWS_URL = "https://g.page/r/CfDavhsvj1iCEAI";
  /* Google reviews, added by hand, newest first (see PCS_Website/CLAUDE.md). Shared by the homepage carousel and the service-page reviews block. */
  W.REVIEWS = [{
    name: "Carolyn Simmonds",
    date: "2026-12-18",
    rating: 5,
    text: "The service received from Emmanuel who arranged my last two mortgages was exemplary. I’m a stickler for detail and his communication responsiveness and diligence has out down any other mortgage broker used. I’ve already recommended to others and will continue to do so. Thank you for your service."
  }, {
    name: "Dale Marvell",
    date: "2026-11-13",
    rating: 5,
    text: "Met Emmanuel my Broker by chance and it turned out to be the best thing that could happen. I got told i could not get a mortgage on the property i lived in so gave up. Emmanuel then got involved and we now own our own property. His communication and explaining everything all the way the through was amazing and was always there to answer any questions when needed. Thankful for using property clinic solutions."
  }, {
    name: "Vivian Ampomah",
    date: "2026-11-04",
    rating: 5,
    text: "Excellent services, I will recommend"
  }, {
    name: "Taiwo Adio",
    date: "2026-11-02",
    rating: 5,
    text: "Property Clinic has been incredibly helpful in handling my mortgage applications within a short period of time. Their communication is excellent, and they provide consistent reassurance, guidance and support throughout the entire process. They are professional, efficient and genuinely committed to helping their clients. I have been very impressed with the service they provide and would highly recommend them. Thank you, Property Clinic, for making the process so smooth and stress-free!"
  }, {
    name: "Roselyne Osibona",
    date: "2026-10-29",
    rating: 5,
    text: "Very Excellent Service, Wonderful Customer Sevice."
  }, {
    name: "Sowedi Masaba",
    date: "2026-10-22",
    rating: 5,
    text: "Excellent service from Emmanuel at Property Clinic! He was professional, understanding and very supportive throughout the entire process. He helped speed up my property purchase and made everything smooth and stress-free. Highly recommended!"
  }, {
    name: "Allen Mukuwa",
    date: "2026-10-12",
    rating: 5,
    text: "I would like to thank The Property Clinic Solutions, especially Emmanuel, for his excellent support throughout my home-buying journey. He was professional, helpful and patient, providing clear guidance and reassurance at every stage. I am delighted to have now completed my purchase and moved into my new home! Thank you, Emmanuel, for your dedication and for helping me achieve this important milestone. I would highly recommend The Property Clinic to anyone looking for professional and supportive mortgage advice."
  }, {
    name: "R Haq",
    date: "2026-09-08",
    rating: 5,
    text: "I cannot recommend Property Clinic Solutions highly enough, and in particular, Emmanuel, who has been absolutely outstanding throughout my property finance journey. What started as a particularly complex matter, with numerous challenges and obstacles along the way, was handled with an exceptional level of knowledge, professionalism and determination. Emmanuel took the time to understand my circumstances, what I was trying to achieve and the wider picture, rather than simply treating it as another mortgage application. What truly sets Emmanuel apart is his accessibility and responsiveness. He was always contactable, consistently prompt with his replies (evening out of hours!!) and never made me feel as though I was chasing for an update. No matter how complicated the situation became, he always seemed to have a solution or a practical way forward. Even when faced with the most complex issues, his approach was never simply “it can’t be done” - it was about finding out how it could be done. His knowledge, persistence and ability to navigate the complexities of the process made a tremendous difference. He remained proactive, approachable and committed to getting the matter over the line, even when the challenges seemed never-ending. I’m extremely grateful for all the hard work, support and genuine personal attention. Emmanuel has earned my complete confidence, and I would have no hesitation in recommending him and Property Clinic Solutions to anyone looking for a knowledgeable, reliable and genuinely dedicated mortgage broker. Thank you again, Emmanuel. It has been a pleasure working with you, and I look forward to working together on many more property transactions in the future!"
  }, {
    name: "Mike Dara",
    date: "2026-08-28",
    rating: 5,
    text: "I had an excellent experience working with my mortgage broker from start to finish. The whole mortgage process was made much easier and less stressful thanks to their professionalism, knowledge, and constant support. They were always available to answer my questions, explained everything clearly, and guided me through every step of the process. I really appreciated the effort and dedication they put into helping me secure my mortgage. I would highly recommend them to anyone looking for a reliable, professional, and supportive mortgage broker. Thank you again for all your help!"
  }, {
    name: "d a",
    date: "2026-07-08",
    rating: 5,
    text: "Emmanuel has been exceptional he really went over and beyond for my mortgage. Was always available when I needed him. Thank you sooo much for all your hard work"
  }, {
    name: "Jas Rai",
    date: "2026-07-06",
    rating: 5,
    text: "Emmanuel is the best guy for the job! He helped purchasing my dream home & I will always be grateful to him!"
  }, {
    name: "Patience Mensah",
    date: "2026-05-24",
    rating: 5,
    text: "Emmanuel work is professional and unique we just met Emmanuel two months ago with sad and sorrow but Emmanuel told us, he will help us to get a mortgage offer that time our hope was gone because we was having a different broker who didn't help us to got an offer and our money was wasted but when we met Emmanuel everything was consistently and happy😊😃 and Emmanuel brought hope to our side. Anytime we give Emmanuel a message, he responds quickly, and even weekends always respond to our calls. Recently, Emmanuel has been the best broker. I recommended Emmanuel to everybody who is struggling to get a mortgage offer. Emmanuel is very expect. come, and you will laugh 😃 we are thankful for your tremendous support during this time. Your generous work was a blessing to us. Your thoughtfulness and generosity deeply move us to get an offer. We're overwhelmed with gratitude for your kindness. Word can not express how grateful we are. thank you very much. God bless you Emmanuel 🙏❤️ ♥️ 💖 Patience 🙏"
  }, {
    name: "Mary Oberiko",
    date: "2026-05-17",
    rating: 5,
    text: "We cannot recommend Emmanuel enough. From the very beginning, he was straightforward, professional, and incredibly easy to talk to. He kept us informed throughout the whole process and made what had been a stressful journey feel much more manageable. Not only did he secure our mortgage offer, but he also went the extra mile to negotiate us a better deal, which we truly appreciated. His communication, knowledge, and dedication were outstanding from start to finish. Emmanuel was genuinely a breath of fresh air, and we now feel we have a trusted broker for life. We would highly recommend him to anyone looking for a reliable, honest, and hardworking mortgage broker."
  }, {
    name: "Adeola Banjo",
    date: "2026-05-03",
    rating: 5,
    text: "I am happy I chose PCS. Thank you for a job well-done."
  }, {
    name: "Aasia Henry",
    date: "2026-04-05",
    rating: 5,
    text: "I had an outstanding experience with Property Clinic Solutions. After several unsuccessful attempts to secure a mortgage with other providers, they made what felt impossible, possible. Emmanuel, in particular, went above and beyond, working tirelessly, staying persistent, and guiding me through every step of the process. His dedication, expertise, and clear communication made all the difference. I’m incredibly grateful for the support I received and would highly recommend Property Clinic Solutions to anyone struggling to get a mortgage. Truly a first-class service."
  }, {
    name: "Sheila Nyaluyima",
    date: "2026-03-01",
    rating: 5,
    text: "Emmanuel was a great help to me in achieving my mortgage offer. He worked really hard and was there to answer any questions I had. I would greatly recommend him. He was not frustrated once with the painful process of applying to different lenders each time, really appreciate all you did for me and my family. Thank you from the bottom of my heart."
  }, {
    name: "Risikat Adekoluejo",
    date: "2026-03-01",
    rating: 5,
    text: "I had an exceptional experience working with Property Clinic Solutions. From the very beginning, it was clear that he always puts his clients first. He was incredibly dedicated, never backing down until we received that important call confirming our mortgage approval. His perseverance and commitment made a significant difference in our journey to homeownership. The day we walked into our new house, we felt a wave of gratitude, knowing that we had the best support throughout the process. I highly recommend Mr Emmanuel Olutokun to anyone looking to secure a mortgage. His professionalism and client-focused approach truly set him apart from others. Thank you for your time, support, help and service 🙏"
  }, {
    name: "Augustus Kodua",
    date: "2026-02-22",
    rating: 5,
    text: "The entire Property Clinic Solutions team were brilliant and went over and beyond in helping me own my 1st ever home. Emmanuel was extremely helpful in liaising with the solicitors and although they had got me a mortgage, they continued to offer support until I finally completed and got my keys. I will surely be using them again and will recommend them to all my family and friends."
  }, {
    name: "Shazna Begum",
    date: "2026-02-22",
    rating: 5,
    text: "I had an excellent experience with Property Clinic. Emmanuel was a great adviser who supported me throughout the process of securing a mortgage on my Right to Buy property. The process took around two years, and during that time he was extremely helpful, particularly when it came to renewing my mortgage. I am very grateful for his consistent support and the clear, reliable communication he provided throughout. I would highly recommend Emmanuel to anyone considering purchasing a home or needing expert mortgage advice."
  }, {
    name: "Elizabeth Afon",
    date: "2026-01-25",
    rating: 5,
    text: "It took sometime to get a good broker, I tried 5 different brokers who made it seem getting on the ladder was almost impossible. However I was referred to Property Clinic Solutions and everything happened so smoothly. Mr Emmanuel was so professional and calmly talked/walked me through the process (whilst being also very practical). I do not regret using Property Clinic Solutions and would recommend them over and over again. Thank you for making this journey easy and possible."
  }, {
    name: "Femi Olowe",
    date: "2026-01-18",
    rating: 5,
    text: "Great service, enquiries responded to on time."
  }, {
    name: "Emmanuel",
    date: "2026-01-18",
    rating: 5,
    text: "The absolute best. Demonstrated in-depth knowledge of the processes, very warm attitude, courteous and professional. I highly recommend."
  }];
  function GoogleMark({
    size = 18
  }) {
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 48 48",
      "aria-hidden": "true",
      focusable: "false",
      style: {
        flex: "none"
      }
    }, /*#__PURE__*/React.createElement("path", {
      fill: "#4285F4",
      d: "M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"
    }), /*#__PURE__*/React.createElement("path", {
      fill: "#34A853",
      d: "M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"
    }), /*#__PURE__*/React.createElement("path", {
      fill: "#FBBC05",
      d: "M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z"
    }), /*#__PURE__*/React.createElement("path", {
      fill: "#EA4335",
      d: "M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"
    }));
  }
  W.GoogleMark = GoogleMark;
  function Hero() {
    const {
      Button
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    return /*#__PURE__*/React.createElement("section", {
      id: "top",
      style: {
        background: "var(--surface-page)",
        padding: "76px 28px 84px",
        position: "relative",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1.05fr .95fr",
        gap: 60,
        alignItems: "center"
      },
      className: "pcs-hero-grid"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "pcs-label pcs-hero-anim",
      style: {
        color: "var(--pcs-blue)",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        animationDelay: ".02s"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "shield",
      size: 15
    }), " Professional Property People"), /*#__PURE__*/React.createElement("h1", {
      className: "pcs-hero-title",
      style: {
        margin: "18px 0 0"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-hero-line"
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-hero-word",
      style: {
        color: "var(--pcs-blue)",
        animationDelay: ".1s"
      }
    }, "We advise.")), " ", /*#__PURE__*/React.createElement("span", {
      className: "pcs-hero-line"
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-hero-word",
      style: {
        color: "var(--pcs-emerald)",
        animationDelay: ".24s"
      }
    }, "We protect.")), " ", /*#__PURE__*/React.createElement("span", {
      className: "pcs-hero-line"
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-hero-word",
      style: {
        color: "var(--pcs-ink)",
        animationDelay: ".38s"
      }
    }, "We teach."))), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body pcs-hero-anim",
      style: {
        fontSize: 18.5,
        maxWidth: 540,
        margin: "20px 0 0",
        animationDelay: ".42s"
      }
    }, "A South London mortgage and protection brokerage advising first-time buyers, landlords, the self-employed and complex cases across the UK. Support for this decision and the ones that follow."), /*#__PURE__*/React.createElement("div", {
      className: "pcs-hero-ctas",
      style: {
        display: "flex",
        gap: 12,
        marginTop: 30,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      href: path("get-started?need=home"),
      rightIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "arrowRight",
        size: 18
      })
    }, "Request Your Free Call"), /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      variant: "outline",
      href: path("calculator"),
      leftIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "calculator",
        size: 18
      })
    }, "See What You Could Borrow")), /*#__PURE__*/React.createElement("a", {
      href: "#reviews",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        minHeight: 44,
        marginTop: 10,
        font: "600 14.5px var(--font-sans)",
        color: "var(--pcs-ink)",
        textDecoration: "none"
      }
    }, /*#__PURE__*/React.createElement(GoogleMark, null), " ", /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        color: "#B8860B",
        letterSpacing: 1
      }
    }, "★★★★★"), " Rated ", GOOGLE_RATING.avg, " on Google")), /*#__PURE__*/React.createElement("p", {
      role: "note",
      style: {
        margin: "10px 0 0",
        maxWidth: 520,
        font: "500 13.5px/1.5 var(--font-sans)",
        color: "var(--text-muted)",
        display: "flex",
        gap: 9
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "shield",
      size: 17,
      style: {
        color: "var(--pcs-blue)",
        flex: "none",
        marginTop: 1
      }
    }), RISK)), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Photo, {
      className: "pcs-hero-photo",
      id: "hero-townhouse",
      alt: "A row of classic English red-brick Victorian townhouses",
      h: 480,
      radius: 28,
      eager: true
    }), /*#__PURE__*/React.createElement("div", {
      className: "pcs-hero-anim pcs-hero-chip pcs-hero-chip--a",
      style: {
        position: "absolute",
        left: -22,
        bottom: -22,
        background: "#fff",
        borderRadius: 18,
        boxShadow: "var(--shadow-lg)",
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        maxWidth: 260,
        animationDelay: ".62s"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "none",
        width: 44,
        height: 44,
        borderRadius: 12,
        background: "var(--pcs-emerald-tint)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--pcs-emerald)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "handshake",
      size: 22
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "800 20px var(--font-display)",
        color: "var(--pcs-ink)",
        letterSpacing: "-.01em"
      }
    }, "Whole of market"), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "500 13px var(--font-sans)",
        color: "var(--text-muted)"
      }
    }, "90+ lenders, not a restricted list"))), /*#__PURE__*/React.createElement("div", {
      className: "pcs-hero-anim pcs-hero-chip pcs-hero-chip--b",
      style: {
        position: "absolute",
        right: -14,
        top: 24,
        background: "#fff",
        borderRadius: 14,
        boxShadow: "var(--shadow-md)",
        padding: "10px 14px",
        display: "flex",
        alignItems: "center",
        gap: 8,
        animationDelay: ".72s"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "shield",
      size: 18,
      style: {
        color: "var(--pcs-blue)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        font: "700 14px var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, "Regulated advice")))));
  }
  W.Hero = Hero;
  function Marquee({
    items,
    tone = "ink"
  }) {
    const bg = {
      blue: "var(--pcs-blue)",
      emerald: "var(--pcs-emerald)",
      green: "var(--pcs-emerald)",
      ink: "var(--pcs-ink)"
    }[tone] || "var(--pcs-ink)";
    const dot = tone === "emerald" || tone === "green" ? "rgba(255,255,255,.55)" : "var(--pcs-gold)";
    const row = /*#__PURE__*/React.createElement("div", {
      className: "pcs-marquee-row"
    }, items.map((t, i) => /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 22,
        font: "800 22px var(--font-display)",
        letterSpacing: "-.01em",
        color: "rgba(255,255,255,.92)",
        padding: "0 22px"
      }
    }, i > 0 && /*#__PURE__*/React.createElement("span", {
      className: "pcs-strip-dot",
      style: {
        color: dot,
        fontSize: 18
      },
      "aria-hidden": "true"
    }, "·"), t)));
    return /*#__PURE__*/React.createElement("section", {
      style: {
        background: bg,
        overflow: "hidden",
        padding: "20px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-strip"
    }, row));
  }
  W.Marquee = Marquee;
  function CookieBanner() {
    const {
      Button
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const KEY = "pcs-cookie-consent-v1";
    const [show, setShow] = React.useState(false);
    const [expanded, setExpanded] = React.useState(false);
    const [prefs, setPrefs] = React.useState({
      functional: true,
      preferences: false,
      statistics: false,
      marketing: false
    });
    React.useEffect(() => {
      let saved = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch (e) {}
      if (!saved) setShow(true);
    }, []);
    const persist = obj => {
      try {
        localStorage.setItem(KEY, JSON.stringify({
          ...obj,
          ts: Date.now()
        }));
      } catch (e) {}
      if (obj.statistics && W.loadGA4) W.loadGA4();
      setShow(false);
    };
    const acceptAll = () => persist({
      functional: true,
      preferences: true,
      statistics: true,
      marketing: true
    });
    const rejectAll = () => persist({
      functional: true,
      preferences: false,
      statistics: false,
      marketing: false
    });
    const savePrefs = () => persist(prefs);
    if (!show) return null;
    const Row = ({
      k,
      label,
      desc,
      locked
    }) => /*#__PURE__*/React.createElement("label", {
      style: {
        display: "flex",
        gap: 12,
        padding: "12px 0",
        borderTop: "1px solid var(--border-subtle)",
        cursor: locked ? "default" : "pointer"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: locked ? true : prefs[k],
      disabled: locked,
      onChange: e => setPrefs(p => ({
        ...p,
        [k]: e.target.checked
      })),
      style: {
        width: 18,
        height: 18,
        marginTop: 2,
        accentColor: "var(--pcs-blue)",
        flex: "none"
      }
    }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "block",
        font: "700 14px var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, label, locked && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text-muted)",
        fontWeight: 500
      }
    }, " · always on")), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "block",
        font: "400 13px/1.45 var(--font-sans)",
        color: "var(--text-muted)",
        marginTop: 2
      }
    }, desc)));
    return /*#__PURE__*/React.createElement("div", {
      role: "dialog",
      "aria-label": "Cookie preferences",
      "aria-modal": "false",
      className: "pcs-cookie",
      style: {
        position: "fixed",
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 100,
        display: "flex",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-cookie__card",
      style: {
        width: "min(560px, 100%)",
        background: "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 18,
        boxShadow: "var(--shadow-xl)",
        padding: 22
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 12,
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-cookie__icon",
      style: {
        flex: "none",
        width: 40,
        height: 40,
        borderRadius: 11,
        background: "var(--pcs-blue-tint)",
        color: "var(--pcs-blue)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "lock",
      size: 20
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "pcs-cookie__title",
      style: {
        font: "700 17px var(--font-display)",
        color: "var(--pcs-ink)"
      }
    }, "We value your privacy"), /*#__PURE__*/React.createElement("p", {
      className: "pcs-cookie__text",
      style: {
        font: "400 14px/1.55 var(--font-sans)",
        color: "var(--text-muted)",
        margin: "6px 0 0"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-cookie__long"
    }, "We use cookies to run the site and, with your consent, to understand how it is used. "), /*#__PURE__*/React.createElement("span", {
      className: "pcs-cookie__short"
    }, "Essential cookies only, unless you agree to more. "), "See our ", /*#__PURE__*/React.createElement("a", {
      href: path("cookie-policy"),
      style: {
        color: "var(--pcs-blue)",
        fontWeight: 600
      }
    }, "Cookie Policy"), "."))), expanded && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14
      }
    }, /*#__PURE__*/React.createElement(Row, {
      k: "functional",
      label: "Functional",
      desc: "Required for the site to work. Cannot be switched off.",
      locked: true
    }), /*#__PURE__*/React.createElement(Row, {
      k: "preferences",
      label: "Preferences",
      desc: "Remember choices like your region or saved calculations."
    }), /*#__PURE__*/React.createElement(Row, {
      k: "statistics",
      label: "Statistics",
      desc: "Anonymous analytics that help us improve the site."
    }), /*#__PURE__*/React.createElement(Row, {
      k: "marketing",
      label: "Marketing",
      desc: "Used to make any advertising more relevant to you."
    })), /*#__PURE__*/React.createElement("div", {
      className: "pcs-cookie__actions",
      style: {
        display: "flex",
        gap: 10,
        marginTop: 18,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      onClick: acceptAll
    }, "Accept all"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      onClick: rejectAll
    }, "Reject all"), !expanded ? /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "ghost",
      onClick: () => setExpanded(true)
    }, "Choose") : /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "ghost",
      onClick: savePrefs
    }, "Save choices"))));
  }
  W.CookieBanner = CookieBanner;

  /* Newsletter popup — site-wide modal reusing the Brevo double-opt-in endpoint.
     Shows once per visitor after a short delay, dismissible (X / Esc / backdrop /
     "No thanks"), suppressed on the legal/utility pages and on pages with a
     form to fill in (/get-started, /contact, /careers-apply), where it covered it. A dismissal or a signup
     sets a localStorage flag so it never nags returning visitors. Lives here (in
     the always-loaded parts file) so it works on the homepage and every K.Page. */
  const NP_KEY = "pcs_newsletter_seen";
  const NP_SUPPRESS = ["/privacy", "/complaints", "/cookie-policy", "/get-started", "/contact", "/careers-apply"];
  function NewsletterPopup() {
    const {
      Button,
      Input
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const [open, setOpen] = React.useState(false);
    const [sent, setSent] = React.useState(false);
    const [status, setStatus] = React.useState("idle");
    const dialogRef = React.useRef(null);
    const dismiss = React.useCallback(() => {
      setOpen(false);
      try {
        localStorage.setItem(NP_KEY, "1");
      } catch (e) {}
    }, []);

    /* Earned, not ambushed: only once the visitor has read most of the page,
       and never on top of an unanswered cookie banner. */
    React.useEffect(() => {
      try {
        const path = location.pathname.replace(/\.html$/, "");
        if (NP_SUPPRESS.some(p => path === p || path.endsWith(p))) return;
        if (localStorage.getItem(NP_KEY)) return;
      } catch (e) {
        return;
      }
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max <= 0 || window.scrollY / max < 0.6) return;
        try {
          if (!localStorage.getItem("pcs-cookie-consent-v1")) return;
        } catch (e) {
          return;
        }
        window.removeEventListener("scroll", onScroll);
        setOpen(true);
      };
      window.addEventListener("scroll", onScroll, {
        passive: true
      });
      return () => window.removeEventListener("scroll", onScroll);
    }, []);
    React.useEffect(() => {
      if (!open) return;
      const prev = document.activeElement;
      const onKey = e => {
        if (e.key === "Escape") {
          dismiss();
          return;
        }
        if (e.key === "Tab" && dialogRef.current) {
          const f = dialogRef.current.querySelectorAll('a[href],button,input,[tabindex]:not([tabindex="-1"])');
          if (!f.length) return;
          const first = f[0],
            last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      document.addEventListener("keydown", onKey);
      const t = setTimeout(() => {
        const el = dialogRef.current && dialogRef.current.querySelector("input");
        if (el) el.focus();
      }, 60);
      return () => {
        document.removeEventListener("keydown", onKey);
        clearTimeout(t);
        if (prev && prev.focus) prev.focus();
      };
    }, [open, dismiss]);
    if (!open) return null;
    return /*#__PURE__*/React.createElement("div", {
      role: "presentation",
      onMouseDown: e => {
        if (e.target === e.currentTarget) dismiss();
      },
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(8,12,28,.55)",
        backdropFilter: "blur(2px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        zIndex: 1000
      }
    }, /*#__PURE__*/React.createElement("div", {
      ref: dialogRef,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "pcs-np-title",
      style: {
        background: "#fff",
        borderRadius: 24,
        padding: "34px 32px",
        maxWidth: 460,
        width: "100%",
        boxShadow: "var(--shadow-lg, 0 30px 80px rgba(8,12,28,.35))",
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: dismiss,
      "aria-label": "Close",
      style: {
        position: "absolute",
        top: 14,
        right: 14,
        width: 34,
        height: 34,
        borderRadius: 999,
        border: "none",
        background: "var(--surface-page, #f6f7fb)",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        color: "var(--text-muted)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 18
    })), sent ? /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        padding: "8px 4px"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "checkCircle",
      size: 40,
      style: {
        color: "var(--pcs-emerald)"
      }
    }), /*#__PURE__*/React.createElement("h2", {
      id: "pcs-np-title",
      style: {
        font: "800 24px/1.15 var(--font-display)",
        color: "var(--pcs-ink)",
        margin: "14px 0 8px"
      }
    }, "Almost there"), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        margin: 0
      }
    }, "If the address is right, a confirmation email is on its way: click the link in it to finish subscribing. Check your spam folder if it has not arrived in a few minutes."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 20
      }
    }, /*#__PURE__*/React.createElement(Button, {
      onClick: dismiss
    }, "Done"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h2", {
      id: "pcs-np-title",
      style: {
        font: "800 27px/1.12 var(--font-display)",
        letterSpacing: "-.02em",
        color: "var(--pcs-ink)",
        margin: "10px 0 0"
      }
    }, "One email a month. Nothing more."), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        marginTop: 10
      }
    }, "Mortgages, protection, market updates, and upcoming events. No spam. Unsubscribe any time."), /*#__PURE__*/React.createElement("form", {
      onSubmit: async e => {
        e.preventDefault();
        if (status === "sending") return;
        setStatus("sending");
        const ok = await W.subscribeNewsletter(e.target);
        if (!ok) {
          setStatus("error");
          return;
        }
        try {
          localStorage.setItem(NP_KEY, "1");
        } catch (err) {}
        setStatus("idle");
        setSent(true);
      },
      style: {
        marginTop: 20
      }
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Email address",
      name: "EMAIL",
      type: "email",
      placeholder: "you@example.com",
      required: true,
      leftIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "mail",
        size: 18
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14,
        display: "flex",
        gap: 10,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      size: "lg",
      disabled: status === "sending",
      "aria-busy": status === "sending"
    }, status === "sending" ? "Subscribing…" : "Subscribe"), /*#__PURE__*/React.createElement(Button, {
      type: "button",
      variant: "ghost",
      size: "lg",
      onClick: dismiss
    }, "No thanks")), status === "error" && /*#__PURE__*/React.createElement(W.NewsletterError, null), /*#__PURE__*/React.createElement(W.PrivacyNote, {
      size: 12.5
    })))));
  }
  W.NewsletterPopup = NewsletterPopup;
  function Footer() {
    const {
      Icon
    } = window.PCSIcons;
    const cols = [
    /* Every service page is linked here as well as in the dropdowns. The
       dropdown panels only render when opened, so crawlers reach the deeper
       pages through the footer (SEO pass, 11/11/2026). */
    {
      h: "Mortgages",
      links: [["Residential Mortgages", "mortgages"], ["First-Time Buyers", "first-time-buyers"], ["Self-Employed", "self-employed"], ["Remortgage", "remortgage"], ["Buy to Let", "buy-to-let"], ["HMO Mortgages", "hmo-mortgages"], ["Portfolio Landlords", "portfolio-landlord-mortgages"], ["Foreign Nationals", "foreign-nationals"]]
    }, {
      h: "Protection",
      links: [["All Protection", "protection"], ["Life Insurance", "life-insurance"], ["Critical Illness", "critical-illness"], ["Income Protection", "income-protection"], ["Buildings and Contents", "buildings-contents"]]
    }, {
      h: "Company",
      links: [["About Us", "about"], ["Careers", "careers"], ["Events", "events"], ["Blog", "blog/"], ["Contact", "contact"], ["Mortgage Calculator", "calculator"]]
    }, {
      h: "Other",
      links: [["ETP Birmingham 2027", "etp-birmingham"], ["Property Listings", "https://pcs.property-listings.co.uk/"]]
    }, {
      h: "Legal",
      links: [["Privacy Policy", "privacy"], ["Complaints", "complaints"], ["Cookie Policy", "cookie-policy"]]
    }];
    const socials = [["facebook", "Facebook", "https://www.facebook.com/profile.php?id=61588038074490"], ["instagram", "Instagram", "https://www.instagram.com/withpcs/"], ["linkedin", "LinkedIn", "https://www.linkedin.com/company/property-clinic-solutions/"], ["tiktok", "TikTok", "https://www.tiktok.com/@withpcs_"]];
    return /*#__PURE__*/React.createElement("footer", {
      style: {
        background: "var(--pcs-ink)",
        color: "rgba(255,255,255,.72)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto",
        padding: "60px 28px 30px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-footer-grid",
      style: {
        display: "grid",
        gridTemplateColumns: "1.4fr repeat(5, 1fr)",
        gap: 32
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
      src: window.__resources && window.__resources.logoHRev || path("assets/logos/pcs-logo-horizontal-reversed-web.svg"),
      alt: "Property Clinic Solutions",
      style: {
        height: 44
      }
    }), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "700 13px var(--font-sans)",
        letterSpacing: ".08em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,.55)",
        margin: "16px 0 0"
      }
    }, "Professional Property People"), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 14px/1.6 var(--font-sans)",
        marginTop: 10,
        maxWidth: 280
      }
    }, "Property finance and education for individuals, families, and investors across the UK."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        marginTop: 20
      }
    }, socials.map(([icon, label, url]) => /*#__PURE__*/React.createElement("a", {
      key: label,
      href: url,
      target: "_blank",
      rel: "noopener",
      "aria-label": label,
      className: "pcs-social",
      style: {
        width: 38,
        height: 38,
        borderRadius: 10,
        border: "1px solid rgba(255,255,255,.18)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "rgba(255,255,255,.8)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 18
    }))))), cols.map(c => /*#__PURE__*/React.createElement("div", {
      key: c.h
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "700 12px var(--font-sans)",
        letterSpacing: ".14em",
        textTransform: "uppercase",
        color: "#fff",
        marginBottom: 14
      }
    }, c.h), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 10
      }
    }, c.links.map(([l, href]) => {
      const ext = /^https?:\/\//.test(href);
      return /*#__PURE__*/React.createElement("a", {
        key: l,
        href: path(href),
        ...(ext ? {
          target: "_blank",
          rel: "noopener"
        } : {}),
        className: "pcs-foot-link",
        style: {
          font: "400 14px var(--font-sans)",
          color: "rgba(255,255,255,.72)",
          textDecoration: "none"
        }
      }, l);
    }))))), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: "1px solid rgba(255,255,255,.14)",
        marginTop: 44,
        paddingTop: 24,
        font: "400 12.5px/1.75 var(--font-sans)",
        color: "rgba(255,255,255,.58)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-footer-legal",
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "0 56px",
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        margin: "0 0 10px"
      }
    }, "Property Clinic Solutions Limited is an Appointed Representative of BSL Financial Services Ltd, which is authorised and regulated by the Financial Conduct Authority under FRN 816566. Property Clinic Solutions Limited is registered in England and Wales (company number 15630130). Registered office: 1 Mychell House, Pincott Road, London, SW19 2NN."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
      style: {
        margin: "0 0 10px"
      }
    }, /*#__PURE__*/React.createElement("strong", {
      style: {
        color: "rgba(255,255,255,.82)"
      }
    }, RISK)), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: "0 0 10px"
      }
    }, "Most buy-to-let mortgages are not regulated by the Financial Conduct Authority."), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: "0 0 10px"
      }
    }, "PCS does not advise on overseas property, including our Dubai sessions. Overseas property is not regulated by the Financial Conduct Authority, and you will not have access to the Financial Ombudsman Service or the Financial Services Compensation Scheme for an overseas purchase. Property values and exchange rates can move against you."), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0
      }
    }, "If we cannot resolve a complaint, you may be entitled to refer it to the Financial Ombudsman Service. Full details are available on request and at financial-ombudsman.org.uk."))), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        color: "rgba(255,255,255,.58)"
      }
    }, "© ", new Date().getFullYear(), " Property Clinic Solutions Limited. All rights reserved."))));
  }
  W.Footer = Footer;

  /* Cursor spotlight: a soft glow follows the pointer across any surface tagged
     .pcs-spotlight. Layered as a background image so it never covers text, and
     skipped entirely under reduced-motion. */
  (function initSpotlight() {
    if (reduceMotion()) return;
    const onMove = e => {
      const el = e.target.closest && e.target.closest(".pcs-spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left,
        y = e.clientY - r.top;
      el.style.backgroundImage = "radial-gradient(260px circle at " + x + "px " + y + "px, rgba(255,255,255,.14), transparent 60%)";
    };
    const onLeave = e => {
      const el = e.target.closest && e.target.closest(".pcs-spotlight");
      if (el) el.style.backgroundImage = "";
    };
    document.addEventListener("mousemove", onMove, {
      passive: true
    });
    document.addEventListener("mouseout", onLeave, {
      passive: true
    });
  })();
})();