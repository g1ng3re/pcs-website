/* PCS marketing site — body sections. Extends window.PCSHome.
   Copy is taken verbatim from PCS-Website-Copy-All-Pages.docx (Homepage).
   Client-story quotes are realistic placeholders to be swapped for real ones. */
(function () {
  const W = window.PCSHome = window.PCSHome || {};
  const CALENDLY = W.CALENDLY;
  const EVENTBRITE = W.EVENTBRITE;
  const CountUp = W.CountUp;
  function Eyebrow({
    children,
    color = "var(--pcs-blue)"
  }) {
    return /*#__PURE__*/React.createElement("span", {
      className: "pcs-label",
      style: {
        color
      }
    }, children);
  }

  /* 1 — What We Do */
  function Services() {
    const {
      Card
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const items = [{
      icon: "house2",
      tone: "blue",
      title: "Mortgages",
      body: "For first-time buyers, remortgages, buy-to-let, self-employed, and complex cases. We search the whole UK market and recommend the deal that fits, not the easiest to process.",
      link: "Explore Mortgages",
      href: "mortgages"
    }, {
      icon: "shield",
      tone: "emerald",
      title: "Protection",
      body: "Life cover, critical illness, income protection, and home insurance, built around your real situation. Recommendations across the whole market, reviewed every year.",
      link: "Explore Protection",
      href: "protection"
    }, {
      icon: "cap",
      tone: "gold",
      title: "Education",
      body: "In-person and online events on property, mortgages, credit, and protection. From free community evenings to ticketed deep-dive sessions taught by working professionals.",
      link: "Explore Events",
      href: "events"
    }];
    const toneBg = {
      blue: "var(--pcs-blue-tint)",
      emerald: "var(--pcs-emerald-tint)",
      gold: "var(--pcs-gold-tint)"
    };
    const toneFg = {
      blue: "var(--pcs-blue)",
      emerald: "var(--pcs-emerald)",
      gold: "#8a6310"
    };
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
        maxWidth: 680,
        marginBottom: 44
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      color: "var(--pcs-emerald)"
    }, "What We Do"), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0"
      }
    }, "Three services. One relationship. Built around you."), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 18,
        marginTop: 14
      }
    }, "Most brokers stop at the mortgage. We do not. We advise on the right deal, protect what matters, and teach you the things most advisers never explain.")), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-3",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 22
      }
    }, items.map(it => /*#__PURE__*/React.createElement(Card, {
      key: it.title,
      interactive: true,
      padding: 30
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-card-ico",
      style: {
        width: 56,
        height: 56,
        borderRadius: 15,
        background: toneBg[it.tone],
        color: toneFg[it.tone],
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: it.icon,
      size: 28
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 22px/1.2 var(--font-display)",
        letterSpacing: "-.01em",
        color: "var(--pcs-ink)",
        margin: "18px 0 0"
      }
    }, it.title), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        margin: "10px 0 0"
      }
    }, it.body), /*#__PURE__*/React.createElement("a", {
      href: it.href,
      style: {
        marginTop: "auto",
        paddingTop: 18,
        font: "700 15px var(--font-sans)",
        color: "var(--pcs-blue)",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        textDecoration: "none"
      },
      className: "pcs-link-row"
    }, it.link, " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 16
    })))))));
  }
  W.Services = Services;

  /* 2 — Why PCS */
  function WhyPCS() {
    const {
      Icon
    } = window.PCSIcons;
    const W2 = window.PCSHome;
    const points = [{
      icon: "shield",
      title: "Regulated advice",
      body: "Property Clinic Solutions is an Appointed Representative of BSL Financial Services Ltd, which is authorised and regulated by the Financial Conduct Authority."
    }, {
      icon: "scale",
      title: "Whole of market access",
      body: "90+ lenders and the full UK protection market. We choose what fits you, not what fits a panel."
    }, {
      icon: "users",
      title: "Specialist in complex cases",
      body: "Self-employed, contractor day rates, adverse credit, unusual properties. We regularly help clients with complex circumstances and assess every enquiry individually."
    }, {
      icon: "cap",
      title: "Education built in",
      body: "We teach our clients what most advisers will not. Through events, content, and one to one explanation."
    }, {
      icon: "calendar",
      title: "Reviewed every year",
      body: "Your mortgage and protection are not set and forget. We review your cover and rate annually so you stay on the right deal as life changes."
    }];
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: "#fff",
        padding: "88px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: ".82fr 1.18fr",
        gap: 56,
        alignItems: "start"
      },
      className: "pcs-why-grid"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "sticky",
        top: 96
      },
      className: "pcs-why-head"
    }, /*#__PURE__*/React.createElement(Eyebrow, null, "Why PCS"), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0"
      }
    }, "Advice you can trust. For life."), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 18,
        marginTop: 14,
        maxWidth: 380
      }
    }, "We are not a comparison website. We are not tied to a panel. We are a brokerage that stays with you across every transaction, every review, and every stage of your property journey."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 26
      }
    }, /*#__PURE__*/React.createElement(W2.Photo, {
      className: "pcs-img-zoom",
      id: "why-home",
      alt: "A beautifully renovated UK home interior",
      h: 220,
      radius: 20,
      tone: "emerald"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 2
      },
      className: "pcs-why-points"
    }, points.map((p, i) => /*#__PURE__*/React.createElement("div", {
      key: p.title,
      style: {
        padding: "24px 22px",
        borderTop: "1px solid var(--border-subtle)",
        borderLeft: i % 2 ? "1px solid var(--border-subtle)" : "none"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 46,
        height: 46,
        borderRadius: 12,
        background: "var(--pcs-blue-tint)",
        color: "var(--pcs-blue)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: p.icon,
      size: 22
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 18px/1.2 var(--font-display)",
        color: "var(--pcs-ink)",
        margin: "14px 0 0"
      }
    }, p.title), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 14.5,
        margin: "8px 0 0"
      }
    }, p.body))))));
  }
  W.WhyPCS = WhyPCS;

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
      note: "Including Empowerment Through Property in Purley, Hammersmith and Manchester, plus online sessions"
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
    }, it.value), /*#__PURE__*/React.createElement("div", {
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

  /* Who you will speak to. Names, roles and facts come from the About page
     (MeetEmmanuel and TEAM in about.html); keep the two in step. Only people
     signed off to advise appear here, so Shebuel (Administrator) does not. */
  function Advisers() {
    const {
      Icon
    } = window.PCSIcons;
    const Photo = W.Photo;
    const people = [{
      img: "emmanuel",
      pos: "50% 12%",
      name: "Emmanuel Olukotun",
      role: "Founder and Director",
      line: "CeMAP qualified mortgage and protection adviser, with more than 15 years across the public and private sectors."
    }, {
      img: "ginger",
      pos: "50% 24%",
      name: "Franklyn Ginger-Eke",
      role: "Protection Adviser",
      line: "Advises on life cover, income protection and critical illness, and runs the annual reviews that keep cover up to date."
    }];
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: "#fff",
        padding: "88px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-advisers",
      style: {
        maxWidth: 1200,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "minmax(0,.8fr) minmax(0,1.2fr)",
        gap: "40px 64px",
        alignItems: "end"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 420
      }
    }, /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: 0,
        textWrap: "balance"
      }
    }, "Who you will speak to."), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 17,
        margin: "16px 0 0"
      }
    }, "Your free call is with one of our advisers, not a call centre. The same team stays with you from the first conversation to the annual review."), /*#__PURE__*/React.createElement("a", {
      href: "about",
      className: "pcs-link-row",
      style: {
        marginTop: 22,
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        minHeight: 44,
        font: "700 15px var(--font-sans)",
        color: "var(--pcs-blue)",
        textDecoration: "none"
      }
    }, "Meet the whole team ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 17
    }))), /*#__PURE__*/React.createElement("div", {
      className: "pcs-adv-list",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 28
      }
    }, people.map(m => /*#__PURE__*/React.createElement("figure", {
      key: m.name,
      className: "pcs-adv",
      style: {
        margin: 0
      }
    }, /*#__PURE__*/React.createElement(Photo, {
      className: "pcs-adv-photo",
      id: m.img,
      alt: m.name + ", " + m.role,
      radius: 20,
      tone: "blue",
      pos: m.pos,
      style: {
        height: "auto",
        aspectRatio: "4 / 5"
      }
    }), /*#__PURE__*/React.createElement("figcaption", {
      className: "pcs-adv-cap",
      style: {
        marginTop: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "700 20px/1.2 var(--font-display)",
        color: "var(--pcs-ink)",
        letterSpacing: "-.01em"
      }
    }, m.name), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "600 15px var(--font-sans)",
        color: "var(--pcs-emerald-press)",
        marginTop: 4
      }
    }, m.role), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 15px/1.6 var(--font-sans)",
        color: "var(--text-body)",
        margin: "10px 0 0",
        maxWidth: 320
      }
    }, m.line)))))));
  }
  W.Advisers = Advisers;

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
      body: "A 15 to 30 minute conversation. We listen, ask the right questions, and tell you honestly whether we can help."
    }, {
      n: "2",
      icon: "search",
      title: "Research",
      body: "We compare suitable mortgages and protection policies available through our service and explain the rates, criteria, costs and trade-offs clearly."
    }, {
      n: "3",
      icon: "handshake",
      title: "We handle the rest",
      body: "Application, paperwork, and lender liaison all the way to completion. Then we stay in touch and review your cover or rate annually."
    }];
    const tlRef = React.useRef(null);
    const {
      prog,
      lit,
      track
    } = W.useSteps(tlRef);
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
    }, /*#__PURE__*/React.createElement(Eyebrow, null, "How We Work"), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0"
      }
    }, "Three steps, start to finish.")), /*#__PURE__*/React.createElement("div", {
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
        color: "var(--pcs-emerald)"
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
      href: "get-started",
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
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
      color: "var(--pcs-gold)"
    }, "Why We Teach"), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0"
      }
    }, "Most brokers will not explain it. We will."), /*#__PURE__*/React.createElement("p", {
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
    }, "Three editions ran across 2026, in Croydon, Manchester and Hammersmith. From here we run two a year."), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        margin: "12px 0 0"
      }
    }, "The next two are planned for 2027, one in spring and one in autumn."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 12,
        marginTop: 24,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      href: "empowerment-through-property"
    }, "See Previous Editions"), /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      href: "empowerment-through-property#register"
    }, "Join The List"))))));
  }
  W.Education = Education;

  /* 5b — Upcoming events. Cards drop off automatically the day after their
     date, and the whole section hides when nothing is left. Keep in step with
     the MoreEvents list on events.html. */
  const UPCOMING = [{
    date: "2026-10-10",
    tag: "In person",
    tagTone: "blue",
    price: "Free",
    img: "assets/photos/black-history-month-flyer.jpg",
    title: "Black History Month",
    when: "Saturday 10 October, 11:00am",
    where: "Sherwood Park Hall, Mitcham"
  }, {
    date: "2026-10-17",
    tag: "In person",
    tagTone: "blue",
    price: "Ticketed",
    img: "assets/photos/uk-black-business-show-logo.jpg",
    imgFit: "contain",
    title: "UK Black Business Show",
    when: "Saturday 17 October, 9:00am",
    where: "ExCeL London"
  }, {
    date: "2026-10-18",
    tag: "Online",
    tagTone: "emerald",
    price: "Free",
    img: "assets/photos/first-time-landlord-flyer.jpg",
    title: "First Time Landlord",
    when: "Sunday 18 October, 6:00pm",
    where: "Online",
    href: "https://www.eventbrite.co.uk/e/first-time-landlord-tickets-2002241294611?lid=qpplj5ya16y0"
  }, {
    date: "2026-11-21",
    tag: "In person",
    tagTone: "blue",
    price: "Free",
    img: "assets/photos/property-problem-solutions-flyer.jpg",
    title: "Property Problem Solutions",
    when: "Saturday 21 November, 11:00am",
    where: "Sherwood Park Hall, Mitcham"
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
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "On The Calendar"), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0"
      }
    }, "Upcoming events.")), /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      href: "events#upcoming",
      rightIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "arrowRight",
        size: 18
      })
    }, "See All Events")), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-3",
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
    }, e.tag), /*#__PURE__*/React.createElement(Badge, {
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
      ...(e.href ? {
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
    }, e.href ? "Book your place" : "See details", " ", /*#__PURE__*/React.createElement(Icon, {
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
      "aria-label": "Google review",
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
    const GOOGLE_REVIEWS_URL = "https://g.page/r/CfDavhsvj1iCEAI";
    const reviews = [{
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
    /* Continuous scroll through the reviews. Pauses while the pointer is over
       the carousel (arrows included) and carries on when it leaves. On touch it
       pauses while a finger is down and resumes shortly after. The list is
       doubled so the loop is seamless; the copy is hidden from screen readers.
       Off under reduced motion. */
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    React.useEffect(() => {
      const el = trackRef.current;
      if (!el || reduceMotion) return;
      const zone = el.parentElement;
      let paused = false,
        raf,
        pos = el.scrollLeft,
        last = performance.now(),
        resumeT;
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
      const tick = now => {
        const dt = Math.min(64, now - last);
        last = now;
        if (!paused) {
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
        zone.removeEventListener("pointerenter", onEnter);
        zone.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("touchstart", onTouchStart);
        el.removeEventListener("touchend", onTouchEnd);
      };
    }, []);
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
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      color: "var(--pcs-emerald)"
    }, "Client Stories"), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0"
      }
    }, "What clients say.")), /*#__PURE__*/React.createElement("a", {
      href: GOOGLE_REVIEWS_URL,
      target: "_blank",
      rel: "noopener",
      "aria-label": "Rated 5.0 on Google, opens our Google profile in a new tab",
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
    }, /*#__PURE__*/React.createElement(GoogleG, null), " Rated 5.0 on Google")), /*#__PURE__*/React.createElement("div", {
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
        padding: "4px 2px 10px",
        overscrollBehaviorX: "contain",
        WebkitOverflowScrolling: "touch"
      }
    }, reviews.map((r, i) => /*#__PURE__*/React.createElement(ReviewCard, {
      key: i,
      r: r
    })), !reduceMotion && reviews.map((r, i) => /*#__PURE__*/React.createElement(ReviewCard, {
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

  /* 7 — Find Your Path */
  function FindYourPath() {
    const {
      Icon
    } = window.PCSIcons;
    const cards = [{
      icon: "key",
      title: "First-time buyer",
      body: "From Agreement in Principle to keys in hand. We guide you through every step and teach you what to expect before you sign anything.",
      link: "Explore First-Time Buyer Mortgages",
      href: "first-time-buyers"
    }, {
      icon: "user",
      title: "Self-employed or complex case",
      body: "Contractor day rates, limited company directors, multiple income streams, adverse credit. We have placed cases other brokers refused.",
      link: "Explore Self-Employed Mortgages",
      href: "self-employed"
    }, {
      icon: "trendingUp",
      title: "Landlord or investor",
      body: "Buy-to-let, HMOs, portfolio finance. Whole of market. We grow with you from your first BTL to your portfolio.",
      link: "Explore Buy to Let",
      href: "buy-to-let"
    }, {
      icon: "shield",
      title: "Protection first",
      body: "Life cover, critical illness, income protection. Advice across the full UK protection market.",
      link: "Explore Protection",
      href: "protection"
    }];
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
        maxWidth: 640,
        marginBottom: 44
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, null, "Your Starting Point"), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0"
      }
    }, "Not sure where to start?")), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-4",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: 20
      }
    }, cards.map(c => /*#__PURE__*/React.createElement("a", {
      key: c.title,
      href: c.href,
      className: "pcs-path-card",
      style: {
        background: "var(--surface-page)",
        border: "1px solid var(--border-subtle)",
        borderRadius: 18,
        padding: 26,
        textDecoration: "none",
        display: "flex",
        flexDirection: "column"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-card-ico",
      style: {
        width: 50,
        height: 50,
        borderRadius: 13,
        background: "#fff",
        border: "1px solid var(--border-subtle)",
        color: "var(--pcs-blue)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: c.icon,
      size: 24
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 19px/1.2 var(--font-display)",
        color: "var(--pcs-ink)",
        margin: "16px 0 0",
        letterSpacing: "-.01em"
      }
    }, c.title), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 14.5,
        margin: "8px 0 0"
      }
    }, c.body), /*#__PURE__*/React.createElement("span", {
      style: {
        marginTop: "auto",
        paddingTop: 18,
        font: "700 14px var(--font-sans)",
        color: "var(--pcs-blue)",
        display: "inline-flex",
        alignItems: "center",
        gap: 6
      }
    }, c.link, " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 15
    })))))));
  }
  W.FindYourPath = FindYourPath;

  /* 8 — Newsletter + 9 — Final CTA, combined band */
  function Newsletter() {
    const {
      Button,
      Input
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const [sent, setSent] = React.useState(false);
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: "var(--surface-page)",
        padding: "88px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1100,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 24
      },
      className: "pcs-cta-grid"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 24,
        padding: 36,
        boxShadow: "var(--shadow-sm)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-label",
      style: {
        color: "var(--pcs-emerald)"
      }
    }, "Stay Informed"), /*#__PURE__*/React.createElement("h2", {
      style: {
        font: "800 30px/1.1 var(--font-display)",
        letterSpacing: "-.02em",
        color: "var(--pcs-ink)",
        margin: "12px 0 0"
      }
    }, "One email a month. Nothing more."), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 16,
        marginTop: 12
      }
    }, "Mortgages, protection, market updates, and upcoming events. No spam. Unsubscribe any time."), sent ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 22,
        padding: "16px 18px",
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
        color: "var(--pcs-emerald)",
        flex: "none",
        marginTop: 1
      }
    }), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        font: "500 14.5px/1.5 var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, "Almost there. We have sent a confirmation email. Please click the link in it to complete your subscription (double opt-in).")) : /*#__PURE__*/React.createElement("form", {
      onSubmit: async e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        fd.append("email_address_check", ""); // Brevo honeypot — must stay empty
        fd.append("locale", "en");
        try {
          // Fire-and-forget post to Brevo. mode:"no-cors" avoids the
          // cross-origin block; Brevo sends the double opt-in email and
          // only adds the contact once they confirm via that email.
          await fetch(window.PCSHome.BREVO_NEWSLETTER_URL, {
            method: "POST",
            mode: "no-cors",
            body: fd
          });
        } catch (err) {}
        setSent(true);
      },
      style: {
        marginTop: 22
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
      size: "lg"
    }, "Subscribe")), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 12.5px var(--font-sans)",
        color: "var(--text-muted)",
        margin: "12px 0 0"
      }
    }, "By subscribing you agree to our Privacy Policy."))), /*#__PURE__*/React.createElement("div", {
      className: "pcs-spotlight",
      style: {
        background: "var(--pcs-blue)",
        borderRadius: 24,
        padding: 36,
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: window.__resources && window.__resources.logoSymbolWhite || "assets/logos/pcs-symbol-white.svg",
      alt: "",
      "aria-hidden": "true",
      style: {
        position: "absolute",
        right: -30,
        bottom: -30,
        width: 200,
        opacity: .14
      }
    }), /*#__PURE__*/React.createElement("span", {
      className: "pcs-label",
      style: {
        color: "rgba(255,255,255,.78)"
      }
    }, "Take the Next Step"), /*#__PURE__*/React.createElement("h2", {
      style: {
        font: "800 34px/1.08 var(--font-display)",
        letterSpacing: "-.02em",
        margin: "12px 0 0"
      }
    }, "Ready to talk?"), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 17px/1.55 var(--font-sans)",
        color: "rgba(255,255,255,.9)",
        marginTop: 14,
        maxWidth: 380,
        position: "relative"
      }
    }, "Free 15-minute call. We will tell you honestly whether we can help."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 26,
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      variant: "secondary",
      href: "get-started",
      rightIcon: /*#__PURE__*/React.createElement(Icon, {
        name: "arrowRight",
        size: 18
      })
    }, "Get Started")))));
  }
  W.Newsletter = Newsletter;
})();