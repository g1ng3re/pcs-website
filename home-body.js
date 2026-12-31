/* PCS marketing site — body sections. Extends window.PCSHome.
   Copy is taken verbatim from PCS-Website-Copy-All-Pages.docx (Homepage).
   Client-story quotes are realistic placeholders to be swapped for real ones. */
(function () {
  const W = window.PCSHome = window.PCSHome || {};
  const CALENDLY = W.CALENDLY;
  const EVENTBRITE = W.EVENTBRITE;
  const CountUp = W.CountUp;

  /* 1. Where are you starting from? One routing block, in the audience
     priority order set in PRODUCT.md (4/12/2026). Replaced the separate
     "Three services" grid and "Not sure where to start?" cards, which covered
     the same ground. */
  /* The three areas PCS works in, matching the hero's advise / protect / teach.
     Rebuilt 4/12/2026 at Ginger's request: each area lists the pages under it,
     so audiences (first-time buyers, landlords, self-employed) still route in. */
  const AREAS = W.AREAS = [{
    verb: "We advise",
    colour: "var(--pcs-blue)",
    tint: "var(--pcs-blue-tint)",
    icon: "home",
    title: "Mortgages",
    body: "Whole of market advice from Agreement in Principle (a lender's early indication of what it may lend) to completion, and a review before your deal ends.",
    links: [["First-time buyers", "first-time-buyers"], ["Landlords and buy-to-let", "buy-to-let"], ["Self-employed and complex cases", "self-employed"]],
    cta: ["All mortgage advice, including remortgage", "mortgages"]
  }, {
    verb: "We protect",
    colour: "var(--pcs-emerald-press, #0B7F56)",
    tint: "var(--pcs-emerald-tint)",
    icon: "shield",
    title: "Protection",
    body: "Cover that keeps the mortgage and the bills paid if illness, injury or death stops your income. From across the UK protection market, reviewed every year.",
    links: [["Life insurance", "life-insurance"], ["Income protection", "income-protection"], ["Critical illness", "critical-illness"]],
    cta: ["All protection, including home insurance", "protection"]
  }, {
    verb: "We teach",
    colour: "var(--pcs-ink)",
    tint: "var(--pcs-gold-tint)",
    icon: "users",
    title: "Education",
    body: "In-person events and plain-English articles, so you understand a decision before you make it.",
    links: [["Empowerment Through Property", "empowerment-through-property"], ["All events", "events"], ["Articles and guides", "blog"]],
    cta: ["See our events", "events"]
  }];
  function StartingPoint() {
    const {
      Icon
    } = window.PCSIcons;
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: "#fff",
        padding: "88px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 680,
        marginBottom: 40
      }
    }, /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: 0
      }
    }, "Not sure where to start?"), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 18,
        marginTop: 14
      }
    }, "We work in three areas. Start with whichever you need now.")), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-3",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 22
      }
    }, AREAS.map(a => /*#__PURE__*/React.createElement("div", {
      key: a.title,
      style: {
        background: "var(--surface-page)",
        border: "1px solid var(--border-subtle)",
        borderRadius: 20,
        padding: 30,
        display: "flex",
        flexDirection: "column"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 48,
        height: 48,
        borderRadius: 14,
        background: a.tint,
        color: a.colour,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: a.icon,
      size: 24
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "800 26px/1.1 var(--font-display)",
        color: "var(--pcs-ink)",
        margin: "18px 0 0",
        letterSpacing: "-.015em"
      }
    }, a.title), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15,
        margin: "12px 0 0"
      }
    }, a.body), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: "none",
        padding: 0,
        margin: "18px 0 0",
        borderTop: "1px solid var(--border-subtle)"
      }
    }, a.links.map(([t, h]) => /*#__PURE__*/React.createElement("li", {
      key: h,
      style: {
        borderBottom: "1px solid var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: h,
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        minHeight: 44,
        font: "600 15px var(--font-sans)",
        color: "var(--pcs-ink)",
        textDecoration: "none"
      }
    }, t, " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 15,
      style: {
        color: "var(--text-muted)"
      }
    }))))), /*#__PURE__*/React.createElement("a", {
      href: a.cta[1],
      style: {
        marginTop: "auto",
        paddingTop: 22,
        font: "700 15px var(--font-sans)",
        color: "var(--pcs-blue)",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        textDecoration: "none"
      }
    }, a.cta[0], " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 16
    })))))));
  }
  W.StartingPoint = StartingPoint;

  /* 3 — By the Numbers */
  function Numbers() {
    const items = [{
      value: "500+",
      label: "Clients helped by our advisers"
    }, {
      value: "90+",
      label: "Lenders we can access"
    }, {
      value: "8",
      label: "Property events run",
      note: "Including Empowerment Through Property in Croydon, Manchester and Hammersmith, plus online sessions"
    }];
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: "var(--pcs-ink)",
        padding: "72px 28px",
        color: "#fff"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        font: "800 36px/1.1 var(--font-display)",
        letterSpacing: "-.02em",
        margin: "0 0 40px",
        maxWidth: 640,
        textWrap: "balance"
      }
    }, "The work so far"), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-3",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 32
      }
    }, items.map(it => /*#__PURE__*/React.createElement("div", {
      key: it.label,
      style: {
        padding: "24px 0 0",
        borderTop: "2px solid rgba(255,255,255,.18)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "800 54px/1 var(--font-display)",
        letterSpacing: "-.03em",
        color: "#fff",
        fontVariantNumeric: "tabular-nums"
      }
    }, /*#__PURE__*/React.createElement(W.CountUp, {
      value: it.value
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "600 16px var(--font-sans)",
        color: "rgba(255,255,255,.86)",
        marginTop: 12
      }
    }, it.label), it.note && /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 14.5px/1.55 var(--font-sans)",
        color: "rgba(255,255,255,.72)",
        margin: "8px 0 0",
        maxWidth: 340
      }
    }, it.note))))));
  }
  W.Numbers = Numbers;

  /* 4 — How We Work */
  function HowWeWork() {
    const {
      Button
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const steps = [{
      n: "1",
      icon: "phone",
      title: "Free call",
      body: "A 15-minute conversation. We listen, ask the right questions, and tell you honestly whether we can help."
    }, {
      n: "2",
      icon: "search",
      title: "Research",
      body: "We compare suitable mortgages and protection policies available through our service and explain the rates, criteria, costs and trade-offs clearly."
    }, {
      n: "3",
      icon: "handshake",
      title: "We handle the rest",
      body: "Application, paperwork, and chasing the lender all the way to completion. Then we stay in touch and review your cover or rate annually."
    }];
    const tlRef = React.useRef(null);
    const {
      prog,
      lit,
      track
    } = W.useSteps(tlRef);
    /* motion.jsx swaps the row for a drawing that moves on with the steps. */
    if (window.PCSKit && window.PCSKit.homeSteps) return window.PCSKit.homeSteps(steps);
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: "var(--surface-page)",
        padding: "88px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 640,
        marginBottom: 50
      }
    }, /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: 0
      }
    }, "Three steps, start to finish")), /*#__PURE__*/React.createElement("div", {
      ref: tlRef,
      className: "pcs-timeline pcs-hww",
      style: {
        "--acc": "var(--pcs-blue)",
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 28,
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(W.StepTrack, {
      track: track,
      prog: prog
    }), steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
      key: s.n,
      "data-step": true,
      className: "pcs-hww-step" + (i < lit ? " is-lit" : ""),
      style: {
        position: "relative",
        zIndex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      "data-dot": true,
      className: "pcs-hww-dot",
      style: {
        width: 72,
        height: 72,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "4px solid var(--surface-page)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: s.icon,
      size: 30
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "baseline",
        gap: 10,
        marginTop: 20
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: "800 15px var(--font-display)",
        color: "var(--pcs-blue)"
      }
    }, "Step ", s.n)), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 22px/1.2 var(--font-display)",
        color: "var(--pcs-ink)",
        margin: "4px 0 0",
        letterSpacing: "-.01em"
      }
    }, s.title), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        margin: "10px 0 0",
        maxWidth: 320
      }
    }, s.body)))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 44
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      href: "get-started?need=home",
      rightIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "arrowRight",
        size: 18
      })
    }, "Get Started"))));
  }
  W.HowWeWork = HowWeWork;

  /* 5 — Education + Featured Event */
  function Education() {
    const {
      Button,
      Badge
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const W2 = window.PCSHome;
    const list = ["Two in-person editions a year", "Free and ticketed sessions", "Taught by working property and finance professionals", "Online sessions for people who cannot travel"];
    return /*#__PURE__*/React.createElement("section", {
      id: "events",
      className: "reveal",
      style: {
        background: "#fff",
        padding: "88px 28px",
        scrollMarginTop: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 56,
        alignItems: "center"
      },
      className: "pcs-edu-grid"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: 0
      }
    }, "Property decisions, explained before you make them."), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 18,
        marginTop: 14
      }
    }, "Property finance is full of decisions that cost people money for years because no one explained the trade-offs at the start. Empowerment Through Property is our answer to that: a full day, in person, so our clients and our community can make informed decisions rather than lucky ones."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "12px 20px",
        marginTop: 24
      },
      className: "pcs-edu-list"
    }, list.map(t => /*#__PURE__*/React.createElement("div", {
      key: t,
      style: {
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        font: "500 15px/1.4 var(--font-sans)",
        color: "var(--text-body)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "checkCircle",
      size: 19,
      style: {
        color: "var(--pcs-emerald)",
        flex: "none",
        marginTop: 1
      }
    }), " ", t)))), /*#__PURE__*/React.createElement("div", {
      style: {
        background: "var(--surface-page)",
        border: "1px solid var(--border-subtle)",
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "var(--shadow-md)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-img-zoom",
      style: {
        position: "relative",
        background: "var(--pcs-ink)",
        height: 420,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "assets/photos/etp-london.jpg",
      alt: "A full room at Empowerment Through Property in London",
      onError: e => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = "assets/photos/etp-manchester.jpg";
      },
      style: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        top: 16,
        left: 16
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: "gold",
      variant: "solid"
    }, "Our flagship event"))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 26
      }
    }, /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 24px/1.15 var(--font-display)",
        color: "var(--pcs-ink)",
        letterSpacing: "-.01em",
        margin: 0
      }
    }, "Empowerment Through Property"), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "600 15px var(--font-sans)",
        color: "var(--pcs-blue)",
        margin: "6px 0 0"
      }
    }, "Build Wealth, Sustain Health"), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        margin: "12px 0 0"
      }
    }, "Three editions ran in 2026, in Croydon, Manchester and Hammersmith."), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        margin: "12px 0 0"
      }
    }, "Next: Birmingham, on Saturday 3 April 2027, 10am to 2pm, at Plymouth House, West Bromwich."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 12,
        marginTop: 24,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      href: "etp-birmingham"
    }, "Register for Birmingham"), /*#__PURE__*/React.createElement("a", {
      href: "empowerment-through-property",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        minHeight: 44,
        font: "700 15px var(--font-sans)",
        color: "var(--pcs-blue)",
        textDecoration: "none"
      }
    }, "See Previous Editions ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 15
    })))))), /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement(NewsletterSignup, null)));
  }
  W.Education = Education;

  /* 5b — Upcoming events. Cards drop off automatically the day after their
     date, and the whole section hides when nothing is left. Keep in step with
     the MoreEvents list on events.html. */
  const UPCOMING = [{
    date: "2027-01-31",
    tag: "Online",
    tagTone: "emerald",
    img: "assets/photos/new-year-new-key-card-2.jpg",
    title: "New Year = New Key",
    when: "Sunday 31 January, 6:00pm",
    where: "Online",
    href: "https://us06web.zoom.us/meeting/register/7Op9XzWNSzuwfoVl_S5KSA",
    cta: "Register on Zoom"
  }, {
    date: "2027-02-28",
    tag: "Online",
    tagTone: "emerald",
    img: "assets/photos/dubai-property-investment-card-2.jpg",
    title: "Property Investment in Dubai",
    when: "Sunday 28 February, 6:00pm",
    where: "Online",
    href: "https://us06web.zoom.us/meeting/register/KJM0OlFPTA2rmBFVy6w3vg",
    cta: "Register on Zoom"
  }, {
    date: "2027-04-03",
    tag: "In person",
    tagTone: "blue",
    img: "assets/photos/etp-birmingham-flyer-3-april.jpg",
    title: "ETP Birmingham",
    when: "Saturday 3 April, 10:00am to 2:00pm",
    where: "Plymouth House, West Bromwich",
    href: "etp-birmingham",
    cta: "Register your interest"
  }];
  function UpcomingEvents() {
    const {
      Button,
      Badge
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const items = UPCOMING.filter(e => new Date(e.date + "T00:00:00") >= today);
    if (!items.length) return null;
    return /*#__PURE__*/React.createElement("section", {
      id: "upcoming-events",
      className: "reveal",
      style: {
        background: "var(--surface-sunken)",
        padding: "80px 28px",
        scrollMarginTop: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 20,
        flexWrap: "wrap",
        marginBottom: 32
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: 0
      }
    }, "Upcoming events")), /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      href: "events#upcoming",
      rightIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "arrowRight",
        size: 18
      })
    }, "See All Events")), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-3 pcs-swipe-row",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 22
      }
    }, items.map(e => /*#__PURE__*/React.createElement("article", {
      key: e.title,
      style: {
        background: "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 18,
        padding: 22,
        display: "flex",
        flexDirection: "column",
        boxShadow: "var(--shadow-sm)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-img-zoom",
      style: {
        height: 160,
        marginBottom: 16,
        borderRadius: 12,
        overflow: "hidden",
        background: "var(--pcs-ink)"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: e.img,
      alt: e.title,
      loading: "lazy",
      style: {
        width: "100%",
        height: "100%",
        objectFit: e.imgFit || "cover",
        objectPosition: e.imgFit === "contain" ? "center" : "center top",
        display: "block"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: e.tagTone,
      variant: "outline"
    }, e.tag), e.price && /*#__PURE__*/React.createElement(Badge, {
      tone: "gold",
      variant: "outline"
    }, e.price)), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 19px/1.2 var(--font-display)",
        color: "var(--pcs-ink)",
        margin: 0,
        letterSpacing: "-.01em"
      }
    }, e.title), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 8,
        margin: "12px 0 0"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 9,
        font: "500 14px/1.4 var(--font-sans)",
        color: "var(--text-body)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 17,
      style: {
        color: "var(--pcs-blue)",
        flex: "none",
        marginTop: 1
      }
    }), " ", e.when), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 9,
        font: "500 14px/1.4 var(--font-sans)",
        color: "var(--text-body)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mapPin",
      size: 17,
      style: {
        color: "var(--pcs-blue)",
        flex: "none",
        marginTop: 1
      }
    }), " ", e.where)), /*#__PURE__*/React.createElement("a", {
      href: e.href || "events#upcoming",
      ...(e.href && e.href.startsWith("http") ? {
        target: "_blank",
        rel: "noopener"
      } : {}),
      className: "pcs-link-row",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        marginTop: "auto",
        paddingTop: 18,
        font: "700 14.5px var(--font-sans)",
        color: "var(--pcs-blue)",
        textDecoration: "none"
      }
    }, e.cta || (e.href ? "Book your place" : "See details"), " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 16
    })))))));
  }
  W.UpcomingEvents = UpcomingEvents;

  /* Filled star (the icon set's star is an outline; reviews want a solid gold star). */
  function Star({
    on
  }) {
    return /*#__PURE__*/React.createElement("svg", {
      width: "18",
      height: "18",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      style: {
        display: "block",
        flex: "none"
      },
      fill: on ? "var(--pcs-gold)" : "var(--border-default)"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
    }));
  }
  /* The Google "G" mark (attribution that the review comes from Google). */
  function GoogleG() {
    return /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "20",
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

  /* Relative "time ago" from a YYYY-MM-DD date, computed at render so review
     ages stay correct on their own as weeks pass (Google-style wording). */
  function revAge(date) {
    if (!date) return "";
    const then = new Date(date + "T00:00:00");
    const days = Math.max(0, Math.round((Date.now() - then) / 86400000));
    if (days <= 0) return "today";
    if (days === 1) return "a day ago";
    if (days < 7) return days + " days ago";
    const weeks = Math.floor(days / 7);
    if (weeks < 9) return weeks === 1 ? "a week ago" : weeks + " weeks ago";
    const months = Math.floor(days / 30);
    if (months < 12) return months <= 1 ? "a month ago" : months + " months ago";
    const years = Math.floor(days / 365);
    return years <= 1 ? "a year ago" : years + " years ago";
  }
  W.revAge = revAge;
  function ReviewCard({
    r,
    dup
  }) {
    const {
      Avatar
    } = window.PCSDesignSystem_269f6d;
    const pRef = React.useRef(null);
    const [open, setOpen] = React.useState(false);
    const [overflow, setOverflow] = React.useState(false);
    React.useEffect(() => {
      const el = pRef.current;
      if (el) setOverflow(el.scrollHeight > el.clientHeight + 2);
    }, []);
    return /*#__PURE__*/React.createElement("article", {
      "data-rev": true,
      className: "pcs-story-card",
      "aria-hidden": dup ? "true" : undefined,
      inert: dup ? "" : undefined,
      style: {
        flex: "0 0 clamp(280px, 80vw, 360px)",
        scrollSnapAlign: "start",
        background: "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 18,
        boxShadow: "var(--shadow-sm)",
        padding: 26,
        display: "flex",
        flexDirection: "column"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 13
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: r.name,
      src: r.avatar,
      size: "md"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "700 15px var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, r.name), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "500 13px var(--font-sans)",
        color: "var(--text-muted)"
      }
    }, revAge(r.date))), /*#__PURE__*/React.createElement(GoogleG, null)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        margin: "14px 0 0"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "flex",
        gap: 2
      }
    }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement(Star, {
      key: i,
      on: i < (r.rating || 5)
    })))), /*#__PURE__*/React.createElement("p", {
      ref: pRef,
      className: open ? "" : "pcs-rev-text",
      style: {
        font: "400 15px/1.6 var(--font-sans)",
        color: "var(--text-body)",
        margin: "13px 0 0"
      }
    }, r.text), (overflow || open) && /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(o => !o),
      className: "pcs-link-row",
      style: {
        alignSelf: "flex-start",
        marginTop: 12,
        background: "none",
        border: "none",
        padding: 0,
        cursor: "pointer",
        font: "600 14px var(--font-sans)",
        color: "var(--pcs-blue)"
      }
    }, open ? "Show less" : "Read more"));
  }

  /* 6 — Google reviews (scrolling). Each review carries a real "date"
     (YYYY-MM-DD); the "X ago" label is computed at render by revAge() so it
     stays correct as time passes. To add a new review, copy a line, set its
     date to when it was posted, and put it at the top. Set GOOGLE_REVIEWS_URL
     to your Google profile link. */
  function ClientStories() {
    const {
      Icon
    } = window.PCSIcons;
    const trackRef = React.useRef(null);
    const GOOGLE_REVIEWS_URL = W.GOOGLE_REVIEWS_URL;
    /* Data lives in home-parts.jsx (newest first) so service pages can use it.
       The homepage opens with one chosen review, then the rest newest first (22/12/2026). */
    const LEAD_REVIEW = "Dale Marvell";
    const reviews = [...W.REVIEWS.filter(r => r.name === LEAD_REVIEW), ...W.REVIEWS.filter(r => r.name !== LEAD_REVIEW)];
    /* Continuous scroll through the reviews. Pauses while the pointer is over
       the carousel (arrows included) and carries on when it leaves. On touch it
       pauses while a finger is down and resumes shortly after. The list is
       doubled so the loop is seamless; the copy is hidden from screen readers.
       Off under reduced motion. */
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* Auto-scroll only where a mouse can hover to pause it. On touch screens the
       reviews stay still and visitors swipe through them (4/12/2026). */
    const canHover = !window.matchMedia || window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const autoplay = !reduceMotion && canHover;
    /* Keyboard focus inside the carousel pauses it. Ginger chose not to show
       a Pause / Play button (4/12/2026). */
    React.useEffect(() => {
      const el = trackRef.current;
      if (!el || !autoplay) return;
      const zone = el.parentElement;
      let paused = false,
        focused = false,
        raf,
        pos = el.scrollLeft,
        last = performance.now(),
        resumeT;
      const onFocusIn = () => {
        focused = true;
      };
      const onFocusOut = e => {
        if (!zone.contains(e.relatedTarget)) {
          focused = false;
          pos = el.scrollLeft;
        }
      };
      zone.addEventListener("focusin", onFocusIn);
      zone.addEventListener("focusout", onFocusOut);
      const pause = () => {
        clearTimeout(resumeT);
        paused = true;
      };
      const resume = delay => {
        clearTimeout(resumeT);
        resumeT = setTimeout(() => {
          pos = el.scrollLeft;
          paused = false;
        }, delay || 0);
      };
      const onEnter = e => {
        if (e.pointerType !== "touch") pause();
      };
      const onLeave = e => {
        if (e.pointerType !== "touch") resume(0);
      };
      const onTouchStart = () => pause();
      const onTouchEnd = () => resume(1800);
      zone.addEventListener("pointerenter", onEnter);
      zone.addEventListener("pointerleave", onLeave);
      el.addEventListener("touchstart", onTouchStart, {
        passive: true
      });
      el.addEventListener("touchend", onTouchEnd, {
        passive: true
      });
      /* Hold still until the reviews are on screen, so visitors see the lead review first (22/12/2026). */
      let inView = !("IntersectionObserver" in window);
      const io = inView ? null : new IntersectionObserver(en => {
        inView = en[en.length - 1].isIntersecting;
      }, {
        threshold: 0.6
      });
      if (io) io.observe(el);
      const tick = now => {
        const dt = Math.min(64, now - last);
        last = now;
        if (inView && !paused && !focused) {
          if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
          pos += dt * 0.035;
          const half = el.scrollWidth / 2;
          if (pos >= half) pos -= half;
          el.scrollLeft = pos;
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(resumeT);
        if (io) io.disconnect();
        zone.removeEventListener("pointerenter", onEnter);
        zone.removeEventListener("pointerleave", onLeave);
        zone.removeEventListener("focusin", onFocusIn);
        zone.removeEventListener("focusout", onFocusOut);
        el.removeEventListener("touchstart", onTouchStart);
        el.removeEventListener("touchend", onTouchEnd);
      };
    }, []);
    const ratingLabel = `Rated ${W.GOOGLE_RATING.avg} on Google`;
    /* motion.jsx shows the same reviews as a pile you flick through. */
    if (window.PCSKit && window.PCSKit.ReviewDeck) return /*#__PURE__*/React.createElement(window.PCSKit.ReviewDeck, {
      reviews: reviews,
      Card: ReviewCard,
      G: GoogleG,
      label: ratingLabel,
      url: GOOGLE_REVIEWS_URL
    });
    const scroll = dir => {
      const el = trackRef.current;
      if (!el) return;
      const card = el.querySelector("[data-rev]");
      const step = card ? card.offsetWidth + 22 : 360;
      el.scrollBy({
        left: dir * step,
        behavior: "smooth"
      });
    };
    return /*#__PURE__*/React.createElement("section", {
      id: "reviews",
      className: "reveal",
      style: {
        background: "var(--surface-page)",
        padding: "88px 28px",
        scrollMarginTop: 80
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 20,
        flexWrap: "wrap",
        marginBottom: 32
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 640
      }
    }, /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: 0
      }
    }, "What clients say")), /*#__PURE__*/React.createElement("a", {
      href: GOOGLE_REVIEWS_URL,
      target: "_blank",
      rel: "noopener",
      "aria-label": `${ratingLabel}, opens our Google profile in a new tab`,
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        minHeight: 44,
        font: "600 14px var(--font-sans)",
        color: "var(--text-muted)",
        textDecoration: "underline",
        textDecorationColor: "var(--border-subtle)",
        textUnderlineOffset: 4
      }
    }, /*#__PURE__*/React.createElement(GoogleG, null), " ", ratingLabel)), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("button", {
      "aria-label": "Previous reviews",
      className: "pcs-rev-arrow",
      onClick: () => scroll(-1),
      style: {
        left: -10
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronRight",
      size: 22,
      style: {
        transform: "rotate(180deg)"
      }
    })), /*#__PURE__*/React.createElement("button", {
      "aria-label": "Next reviews",
      className: "pcs-rev-arrow",
      onClick: () => scroll(1),
      style: {
        right: -10
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronRight",
      size: 22
    })), /*#__PURE__*/React.createElement("div", {
      ref: trackRef,
      className: "pcs-rev-track",
      style: {
        display: "flex",
        gap: 22,
        overflowX: "auto",
        padding: "4px 26px 10px",
        scrollPaddingLeft: 26,
        overscrollBehaviorX: "contain",
        WebkitOverflowScrolling: "touch"
      }
    }, reviews.map((r, i) => /*#__PURE__*/React.createElement(ReviewCard, {
      key: i,
      r: r
    })), autoplay && reviews.map((r, i) => /*#__PURE__*/React.createElement(ReviewCard, {
      key: "d" + i,
      r: r,
      dup: true
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 26
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: GOOGLE_REVIEWS_URL,
      target: "_blank",
      rel: "noopener",
      className: "pcs-link-row",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        font: "700 15px var(--font-sans)",
        color: "var(--pcs-blue)",
        textDecoration: "none"
      }
    }, "See all our reviews on Google ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 17
    }))), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 13px/1.6 var(--font-sans)",
        color: "var(--text-muted)",
        margin: "18px 0 0",
        maxWidth: 720
      }
    }, "Reviews describe individual clients' experiences. Mortgage availability and outcomes depend on personal circumstances, lender criteria and status.")));
  }
  W.ClientStories = ClientStories;

  /* Monthly email sign-up, sitting with the teaching content it belongs to
     (moved out of the closing band on 4/12/2026 so the page ends on one ask). */
  function FreeGuide() {
    const {
      Button,
      Input
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const [done, setDone] = React.useState(false);
    const [status, setStatus] = React.useState("idle");
    const pdf = W.path ? W.path("assets/guides/pcs-first-time-buyer-guide.pdf") : "assets/guides/pcs-first-time-buyer-guide.pdf";
    const cover = W.path ? W.path("assets/guides/ftb-guide-cover.jpg") : "assets/guides/ftb-guide-cover.jpg";
    return /*#__PURE__*/React.createElement("div", {
      id: "guides",
      className: "pcs-edu-grid",
      style: {
        marginTop: 56,
        paddingTop: 36,
        borderTop: "1px solid var(--border-subtle)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "18px 56px",
        alignItems: "start",
        scrollMarginTop: 90
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 22,
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: cover,
      alt: "Cover of the PCS first-time buyer guide",
      width: "104",
      height: "147",
      loading: "lazy",
      style: {
        flex: "none",
        width: 104,
        height: 147,
        objectFit: "cover",
        borderRadius: 6,
        boxShadow: "var(--shadow-md)",
        border: "1px solid var(--border-subtle)"
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "pcs-eyebrow",
      style: {
        color: "var(--pcs-blue)"
      }
    }, "Free Guide"), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 20px/1.2 var(--font-display)",
        letterSpacing: "-.01em",
        color: "var(--pcs-ink)",
        margin: "8px 0 0"
      }
    }, "Buying your first home"), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        margin: "8px 0 0"
      }
    }, "Eleven pages on deposits, schemes, the real costs and what happens from offer to keys. Written by our advisers, updated December 2026."))), /*#__PURE__*/React.createElement("div", null, done ? /*#__PURE__*/React.createElement("div", {
      role: "status",
      style: {
        padding: "16px 18px",
        borderRadius: 14,
        background: "var(--pcs-blue-tint)"
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        font: "600 15px/1.5 var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, "Your guide is ready."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      href: pdf,
      target: "_blank",
      rel: "noopener",
      rightIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "arrowRight",
        size: 18
      })
    }, "Download the Guide")), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: "12px 0 0",
        font: "400 13.5px/1.5 var(--font-sans)",
        color: "var(--text-muted)"
      }
    }, "We have also emailed you a link to join our monthly email. Confirm it if you would like to hear from us; the guide is yours either way.")) : /*#__PURE__*/React.createElement("form", {
      onSubmit: async e => {
        e.preventDefault();
        if (status === "sending") return;
        setStatus("sending");
        const ok = await W.subscribeNewsletter(e.target);
        if (!ok) {
          setStatus("error");
          return;
        }
        setStatus("idle");
        setDone(true);
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        alignItems: "flex-end",
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: "1 1 220px"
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
    })), /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      size: "lg",
      disabled: status === "sending",
      "aria-busy": status === "sending"
    }, status === "sending" ? "Sending…" : "Get the Guide")), status === "error" && /*#__PURE__*/React.createElement(W.NewsletterError, null), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 12.5px/1.5 var(--font-sans)",
        color: "var(--text-muted)",
        margin: "12px 0 0"
      }
    }, "We will also email you a link to join our monthly email, which you can ignore. See our ", /*#__PURE__*/React.createElement("a", {
      href: W.path ? W.path("privacy") : "privacy",
      style: {
        color: "var(--pcs-blue)",
        fontWeight: 600
      }
    }, "Privacy Policy"), "."))));
  }
  W.FreeGuide = FreeGuide;
  function NewsletterSignup() {
    const {
      Button,
      Input
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const [sent, setSent] = React.useState(false);
    const [status, setStatus] = React.useState("idle");
    return /*#__PURE__*/React.createElement("div", {
      className: "pcs-edu-grid",
      style: {
        marginTop: 56,
        paddingTop: 36,
        borderTop: "1px solid var(--border-subtle)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "18px 56px",
        alignItems: "start"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 20px/1.2 var(--font-display)",
        letterSpacing: "-.01em",
        color: "var(--pcs-ink)",
        margin: 0
      }
    }, "One email a month"), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        margin: "8px 0 0"
      }
    }, "Mortgages, protection, market updates and upcoming events, explained plainly. Unsubscribe any time.")), /*#__PURE__*/React.createElement("div", null, sent ? /*#__PURE__*/React.createElement("div", {
      role: "status",
      style: {
        marginTop: 0,
        padding: "14px 16px",
        borderRadius: 14,
        background: "var(--pcs-emerald-tint)",
        display: "flex",
        gap: 12,
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "checkCircle",
      size: 22,
      style: {
        color: "var(--pcs-emerald-press)",
        flex: "none",
        marginTop: 1
      }
    }), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        font: "500 14.5px/1.5 var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, "Almost there. If the address is right, a confirmation email is on its way: click the link in it to finish subscribing. Check your spam folder if it has not arrived in a few minutes.")) : /*#__PURE__*/React.createElement("form", {
      onSubmit: async e => {
        e.preventDefault();
        if (status === "sending") return;
        setStatus("sending");
        // Brevo sends the confirmation email and only adds the contact
        // once they click it. See W.subscribeNewsletter in home-parts.jsx.
        const ok = await W.subscribeNewsletter(e.target);
        if (!ok) {
          setStatus("error");
          return;
        }
        setStatus("idle");
        setSent(true);
      },
      style: {
        marginTop: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        alignItems: "flex-end",
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: "1 1 220px"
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
    })), /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      size: "lg",
      variant: "outline",
      disabled: status === "sending",
      "aria-busy": status === "sending"
    }, status === "sending" ? "Subscribing…" : "Subscribe")), status === "error" && /*#__PURE__*/React.createElement(W.NewsletterError, null), /*#__PURE__*/React.createElement(W.PrivacyNote, null))));
  }
  W.NewsletterSignup = NewsletterSignup;

  /* Closing band: one ask, full width. */
  function FinalCTA() {
    const {
      Button
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: "var(--surface-page)",
        padding: "88px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-spotlight pcs-final-cta",
      style: {
        maxWidth: 1200,
        margin: "0 auto",
        background: "var(--pcs-blue)",
        borderRadius: 28,
        padding: "56px 56px",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "28px 48px",
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: window.__resources && window.__resources.logoSymbolWhite || "assets/logos/pcs-symbol-white.svg",
      alt: "",
      "aria-hidden": "true",
      style: {
        position: "absolute",
        right: -30,
        bottom: -40,
        width: 240,
        opacity: .12
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        maxWidth: 620
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        font: "800 clamp(30px, 4vw, 42px)/1.06 var(--font-display)",
        letterSpacing: "-.02em",
        margin: 0
      }
    }, "Ready to talk?"), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 18px/1.55 var(--font-sans)",
        color: "rgba(255,255,255,.9)",
        margin: "14px 0 0"
      }
    }, "Free 15-minute call. We will tell you honestly whether we can help, and what happens next.")), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      className: "pcs-btn--onblue",
      href: "get-started?need=home",
      rightIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "arrowRight",
        size: 18
      })
    }, "Get Started"))));
  }
  W.FinalCTA = FinalCTA;
})();