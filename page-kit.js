/* PCS marketing site — interior page kit.
   Reusable section components composed from the design system + icons.
   Exposes window.PCSKit. Load after home-parts.jsx. */
(function () {
  const K = window.PCSKit = window.PCSKit || {};
  const CALENDLY = window.PCSHome && window.PCSHome.CALENDLY || "https://calendly.com/propertyclinicsolutions/initial-call-with-abraham";
  const RISK = "Your home may be repossessed if you do not keep up repayments on your mortgage.";
  K.RISK = RISK;
  /* Buy-to-let promotions: most BTL lending is outside FCA regulation (added 11/11/2026). */
  K.BTL_REG = "Most buy-to-let mortgages are not regulated by the Financial Conduct Authority.";
  const MAX = 1200;
  function cta(c) {
    if (!c) return null;
    const {
      Button
    } = window.PCSDesignSystem_269f6d;
    const {
      Icon
    } = window.PCSIcons;
    const ext = c.external !== false && /^https?:/.test(c.href || CALENDLY);
    return /*#__PURE__*/React.createElement(Button, {
      size: c.size || "lg",
      variant: c.variant || "primary",
      className: c.className,
      href: (window.PCSHome && window.PCSHome.path ? window.PCSHome.path(c.href) : c.href) || CALENDLY,
      target: ext ? "_blank" : undefined,
      rel: ext ? "noopener" : undefined,
      rightIcon: c.icon === false ? undefined : /*#__PURE__*/React.createElement(Icon, {
        name: c.iconName || "arrowRight",
        size: 18
      })
    }, c.label);
  }
  K.cta = cta;
  function Eyebrow({
    children,
    color = "var(--pcs-blue)"
  }) {
    return /*#__PURE__*/React.createElement("span", {
      className: "pcs-eyebrow",
      style: {
        color
      }
    }, children);
  }
  K.Eyebrow = Eyebrow;

  /* ---- Page hero ---- */
  function PageHero({
    eyebrow,
    title,
    sub,
    primary,
    secondary,
    compliance,
    photo,
    accent = "var(--pcs-blue)"
  }) {
    const {
      Icon
    } = window.PCSIcons;
    const {
      Photo
    } = window.PCSHome;
    const lines = Array.isArray(compliance) ? compliance : compliance ? [compliance] : [];
    return /*#__PURE__*/React.createElement("section", {
      style: {
        background: "var(--surface-page)",
        padding: "72px 28px 76px",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: photo ? "1.05fr .95fr" : "1fr",
        gap: 56,
        alignItems: "center"
      },
      className: "pcs-hero-grid"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
      color: accent
    }, eyebrow), /*#__PURE__*/React.createElement("h1", {
      className: "pcs-page-title"
    }, title), sub && /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 18.5,
        maxWidth: 580,
        margin: "20px 0 0"
      }
    }, sub), /*#__PURE__*/React.createElement("div", {
      className: "pcs-hero-ctas",
      style: {
        display: "flex",
        gap: 12,
        marginTop: 30,
        flexWrap: "wrap"
      }
    }, cta(primary && !primary.variant && accent.indexOf("emerald") !== -1 ? {
      ...primary,
      variant: "secondary"
    } : primary), secondary && cta({
      ...secondary,
      variant: secondary.variant || "outline",
      iconName: secondary.iconName
    })), lines.length > 0 &&
    /*#__PURE__*/
    /* Risk warning: quiet shield lines (restored 4/12/2026 at Ginger's request). Copy is verbatim. */
    React.createElement("div", {
      role: "note"
    }, lines.map((l, i) => /*#__PURE__*/React.createElement("p", {
      key: i,
      style: {
        margin: i === 0 ? "22px 0 0" : "8px 0 0",
        maxWidth: 560,
        font: "500 13.5px/1.5 var(--font-sans)",
        color: "var(--text-muted)",
        display: "flex",
        gap: 9
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "shield",
      size: 17,
      style: {
        color: accent,
        flex: "none",
        marginTop: 1
      }
    }), " ", l)))), photo && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Photo, {
      className: photo.slides ? "" : "pcs-img-zoom",
      id: photo.id,
      alt: photo.alt,
      h: photo.h || 440,
      radius: 28,
      tone: photo.tone || "blue",
      slides: photo.slides,
      eager: true
    }), photo.badge && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: -20,
        bottom: -20,
        background: "#fff",
        borderRadius: 16,
        boxShadow: "var(--shadow-lg)",
        padding: "14px 18px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        maxWidth: 250
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "none",
        width: 42,
        height: 42,
        borderRadius: 11,
        background: photo.badge.tint || "var(--pcs-emerald-tint)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: photo.badge.fg || "var(--pcs-emerald)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: photo.badge.icon || "checkCircle",
      size: 21
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "800 17px var(--font-display)",
        color: "var(--pcs-ink)",
        letterSpacing: "-.01em"
      }
    }, photo.badge.title), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "500 12.5px var(--font-sans)",
        color: "var(--text-muted)"
      }
    }, photo.badge.sub))))));
  }
  K.PageHero = PageHero;

  /* ---- Trust strip ---- */
  function TrustStrip({
    items,
    accent = "var(--pcs-emerald)"
  }) {
    const {
      Icon
    } = window.PCSIcons;
    return /*#__PURE__*/React.createElement("section", {
      className: "pcs-truststrip",
      style: {
        background: "#fff",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-trust-strip",
      style: {
        maxWidth: MAX,
        margin: "0 auto",
        padding: "20px 28px",
        display: "flex",
        flexWrap: "wrap",
        gap: "12px 32px",
        justifyContent: "center",
        alignItems: "center"
      }
    }, items.map(t => /*#__PURE__*/React.createElement("span", {
      key: t,
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        font: "600 14.5px var(--font-sans)",
        color: "var(--text-body)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "checkCircle",
      size: 18,
      style: {
        color: accent
      }
    }), " ", t))));
  }
  K.TrustStrip = TrustStrip;
  function Head({
    eyebrow,
    title,
    lead,
    accent = "var(--pcs-blue)",
    dark,
    max = 720
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: max,
        marginBottom: 44
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      color: dark ? "rgba(255,255,255,.7)" : accent
    }, eyebrow), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0",
        color: dark ? "#fff" : "var(--pcs-ink)",
        fontWeight: 800,
        fontSize: "clamp(28px,3.4vw,36px)",
        lineHeight: 1.1,
        letterSpacing: "-.02em"
      }
    }, title), lead && /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 18,
        marginTop: 14,
        color: dark ? "rgba(255,255,255,.82)" : undefined
      }
    }, lead));
  }
  K.Head = Head;

  /* ---- Editorial prose ---- */
  function Prose({
    eyebrow,
    title,
    paras = [],
    accent,
    bg = "#fff"
  }) {
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "minmax(0,420px) 1fr",
        gap: 56,
        alignItems: "start"
      },
      className: "pcs-split-grid"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
      color: accent || "var(--pcs-blue)"
    }, eyebrow), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0",
        color: "var(--pcs-ink)",
        fontWeight: 800,
        fontSize: "clamp(28px,3.4vw,36px)",
        lineHeight: 1.1,
        letterSpacing: "-.02em"
      }
    }, title)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 16,
        maxWidth: 680
      }
    }, paras.map((p, i) => /*#__PURE__*/React.createElement("p", {
      key: i,
      className: "pcs-body",
      style: {
        fontSize: 17,
        margin: 0
      }
    }, p)))));
  }
  K.Prose = Prose;

  /* ---- Icon cards (key facts / how we help / values) ---- */
  function IconCards({
    eyebrow,
    title,
    lead,
    items,
    columns = 3,
    accent = "var(--pcs-blue)",
    tint,
    bg = "var(--surface-page)",
    dark,
    card = true,
    note
  }) {
    const {
      Icon
    } = window.PCSIcons;
    /* Icon tiles take the tint of their accent: never a green icon on a blue tint. */
    tint = tint || (accent.indexOf("emerald") !== -1 ? "var(--pcs-emerald-tint)" : "var(--pcs-blue-tint)");
    /* Never leave an empty column when a page passes fewer items than columns. */
    const cols = Math.min(columns, items.length);
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: dark ? "var(--pcs-ink)" : bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title,
      lead: lead,
      accent: accent,
      dark: dark
    }), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-" + cols,
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(" + cols + ",1fr)",
        gap: card ? 20 : 2
      }
    }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: card ? {
        background: dark ? "rgba(255,255,255,.04)" : "#fff",
        border: "1px solid " + (dark ? "rgba(255,255,255,.12)" : "var(--border-subtle)"),
        borderRadius: 16,
        padding: 26,
        boxShadow: dark ? "none" : "var(--shadow-sm)"
      } : {
        padding: "22px 24px 22px 0",
        borderTop: "1px solid " + (dark ? "rgba(255,255,255,.14)" : "var(--border-subtle)")
      }
    }, it.icon && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 48,
        height: 48,
        borderRadius: 13,
        background: dark ? "rgba(255,255,255,.08)" : tint,
        color: dark ? "#fff" : accent,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: it.icon,
      size: 23
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 19px/1.2 var(--font-display)",
        letterSpacing: "-.01em",
        color: dark ? "#fff" : "var(--pcs-ink)",
        margin: 0
      }
    }, it.title), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15,
        margin: "8px 0 0",
        color: dark ? "rgba(255,255,255,.74)" : undefined
      }
    }, it.body)))), note && /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15,
        marginTop: 22,
        color: dark ? "rgba(255,255,255,.7)" : "var(--text-muted)",
        maxWidth: 760
      }
    }, note)));
  }
  K.IconCards = IconCards;

  /* ---- Service cards (linked, with optional bullets) ---- */
  /* Every linked card shows where it goes, so it never looks like a plain card. */
  function linkLabel(href) {
    if (/^blog\//.test(href || "")) return "Read the Guide";
    if (/^get-started/.test(href || "")) return "Talk to Us About This";
    return "Find Out More";
  }
  function ServiceCards({
    eyebrow,
    title,
    lead,
    items,
    accent = "var(--pcs-blue)",
    bg = "#fff",
    tick = "var(--pcs-emerald)"
  }) {
    const {
      Icon
    } = window.PCSIcons;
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
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title,
      lead: lead,
      accent: accent
    }), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-2",
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 20
      }
    }, items.map((it, i) => /*#__PURE__*/React.createElement("a", {
      key: i,
      href: it.href ? window.PCSHome && window.PCSHome.path ? window.PCSHome.path(it.href) : it.href : undefined,
      className: "pcs-path-card",
      style: {
        background: bg === "#fff" ? "var(--surface-page)" : "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 18,
        padding: 28,
        textDecoration: "none",
        display: "flex",
        flexDirection: "column"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "none",
        width: 52,
        height: 52,
        borderRadius: 14,
        background: toneBg[it.tone || "blue"],
        color: toneFg[it.tone || "blue"],
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: it.icon,
      size: 26
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 21px/1.2 var(--font-display)",
        color: "var(--pcs-ink)",
        margin: 0,
        letterSpacing: "-.01em"
      }
    }, it.title)), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15.5,
        margin: "16px 0 0"
      }
    }, it.body), it.bullets && /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: "none",
        padding: 0,
        margin: "16px 0 0",
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, it.bullets.map((b, j) => /*#__PURE__*/React.createElement("li", {
      key: j,
      style: {
        display: "flex",
        gap: 9,
        font: "500 14px/1.45 var(--font-sans)",
        color: "var(--text-body)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 17,
      style: {
        color: tick,
        flex: "none",
        marginTop: 2
      }
    }), " ", b))), (it.link || it.href) && /*#__PURE__*/React.createElement("span", {
      className: "pcs-link-row",
      style: {
        marginTop: "auto",
        paddingTop: 20,
        font: "700 15px var(--font-sans)",
        color: accent,
        display: "inline-flex",
        alignItems: "center",
        gap: 6
      }
    }, it.link || linkLabel(it.href), " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 16
    })))))));
  }
  K.ServiceCards = ServiceCards;

  /* ---- Numbered timeline (3, 4, or 6 steps) ---- */
  function Timeline({
    eyebrow,
    title,
    lead,
    steps,
    cta: ctaObj,
    accent = "var(--pcs-blue)",
    bg = "var(--surface-page)",
    stepLabel
  }) {
    stepLabel = stepLabel || textTone(accent);
    const {
      Icon
    } = window.PCSIcons;
    const n = steps.length;
    const cols = n <= 3 ? n : n === 4 ? 4 : 3;
    const tlRef = React.useRef(null);
    const H = window.PCSHome;
    const {
      prog,
      lit,
      track
    } = H.useSteps(tlRef);
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title,
      lead: lead,
      accent: accent
    }), /*#__PURE__*/React.createElement("div", {
      ref: tlRef,
      className: "pcs-timeline pcs-hww",
      style: {
        "--acc": accent,
        display: "grid",
        gridTemplateColumns: "repeat(" + cols + ",1fr)",
        gap: 26,
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(H.StepTrack, {
      track: track,
      prog: prog
    }), steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "pcs-hww-step" + (i < lit ? " is-lit" : ""),
      style: {
        position: "relative",
        zIndex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      "data-dot": true,
      className: "pcs-hww-dot",
      style: {
        width: 64,
        height: 64,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "4px solid " + bg,
        font: "800 24px var(--font-display)"
      }
    }, s.icon ? /*#__PURE__*/React.createElement(Icon, {
      name: s.icon,
      size: 27
    }) : i + 1), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "800 14px var(--font-display)",
        color: stepLabel,
        marginTop: 18
      }
    }, "Step ", i + 1), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 20px/1.2 var(--font-display)",
        color: "var(--pcs-ink)",
        margin: "3px 0 0",
        letterSpacing: "-.01em"
      }
    }, s.title), /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 15,
        margin: "8px 0 0"
      }
    }, s.body)))), ctaObj && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 44
      }
    }, cta(ctaObj))));
  }
  K.Timeline = Timeline;

  /* ---- Comparison / generic table ---- */
  function TableBlock({
    eyebrow,
    title,
    lead,
    head,
    rows,
    accent = "var(--pcs-blue)",
    bg = "#fff"
  }) {
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title,
      lead: lead,
      accent: accent
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        overflowX: "auto"
      },
      tabIndex: 0,
      role: "region",
      "aria-label": title ? `Table: ${title}` : "Table"
    }, /*#__PURE__*/React.createElement("table", {
      className: "pcs-table"
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, head.map((h, i) => /*#__PURE__*/React.createElement("th", {
      key: i
    }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
      key: i
    }, r.map((c, j) => /*#__PURE__*/React.createElement("td", {
      key: j
    }, c)))))))));
  }
  K.TableBlock = TableBlock;

  /* ---- Stat band (dark) ---- */
  function StatBand({
    eyebrow,
    title,
    items,
    bg = "var(--pcs-ink)"
  }) {
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "72px 28px",
        color: "#fff"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto"
      }
    }, title && /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title,
      dark: true,
      max: 640
    }), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-4",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(" + items.length + ",1fr)",
        gap: 24
      }
    }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        padding: "24px 0",
        borderTop: "2px solid rgba(255,255,255,.18)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "800 clamp(40px,4vw,54px)/1 var(--font-display)",
        letterSpacing: "-.03em",
        color: "#fff"
      }
    }, window.PCSHome.CountUp ? /*#__PURE__*/React.createElement(window.PCSHome.CountUp, {
      value: it.value
    }) : it.value), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "600 15px var(--font-sans)",
        color: "rgba(255,255,255,.72)",
        marginTop: 12
      }
    }, it.label))))));
  }
  K.StatBand = StatBand;

  /* ---- List block (limitations / bullets with intro + outro) ---- */
  function ListBlock({
    eyebrow,
    title,
    intro,
    items,
    outro,
    accent = "var(--pcs-blue)",
    bg = "var(--surface-page)",
    icon = "check"
  }) {
    const {
      Icon
    } = window.PCSIcons;
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 880,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title,
      lead: intro,
      accent: accent,
      max: 760
    }), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: "none",
        padding: 0,
        margin: 0,
        display: "grid",
        gap: 12
      }
    }, items.map((t, i) => /*#__PURE__*/React.createElement("li", {
      key: i,
      style: {
        display: "flex",
        gap: 13,
        alignItems: "flex-start",
        background: "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 12,
        padding: "16px 18px",
        font: "500 16px/1.5 var(--font-sans)",
        color: "var(--text-body)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 20,
      style: {
        color: accent,
        flex: "none",
        marginTop: 1
      }
    }), " ", t))), outro && /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 17,
        marginTop: 22
      }
    }, outro)));
  }
  K.ListBlock = ListBlock;

  /* ---- Split feature (text + image) ---- */
  function Split({
    eyebrow,
    title,
    paras = [],
    bullets,
    photo,
    reverse,
    cta: ctaObj,
    accent = "var(--pcs-blue)",
    bg = "#fff"
  }) {
    const {
      Icon
    } = window.PCSIcons;
    const {
      Photo
    } = window.PCSHome;
    const text = /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
      color: accent
    }, eyebrow), /*#__PURE__*/React.createElement("h2", {
      className: "pcs-h2",
      style: {
        margin: "12px 0 0",
        color: "var(--pcs-ink)",
        fontWeight: 800,
        fontSize: "clamp(28px,3.4vw,36px)",
        lineHeight: 1.1,
        letterSpacing: "-.02em"
      }
    }, title), paras.map((p, i) => /*#__PURE__*/React.createElement("p", {
      key: i,
      className: "pcs-body",
      style: {
        fontSize: 17,
        margin: "14px 0 0"
      }
    }, p)), bullets && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "12px 20px",
        marginTop: 22
      },
      className: "pcs-edu-list"
    }, bullets.map((b, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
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
    }), " ", b))), ctaObj && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 26
      }
    }, cta(ctaObj)));
    const img = /*#__PURE__*/React.createElement(Photo, {
      className: "pcs-img-zoom",
      id: photo.id,
      alt: photo.alt,
      h: photo.h || 380,
      radius: 24,
      tone: photo.tone || "emerald"
    });
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 56,
        alignItems: "center"
      },
      className: "pcs-edu-grid"
    }, reverse ? /*#__PURE__*/React.createElement(React.Fragment, null, img, text) : /*#__PURE__*/React.createElement(React.Fragment, null, text, img)));
  }
  K.Split = Split;

  /* ---- FAQ structured data ----
     Built from the same items the accordion shows, so the schema can never
     drift from the visible copy. The prerender bakes it into the static HTML.
     Only plain-string answers are included. */
  function faqSchema(items) {
    const qa = (items || []).filter(([q, a]) => typeof q === "string" && typeof a === "string");
    if (!qa.length) return null;
    const data = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: qa.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: {
          "@type": "Answer",
          text: a
        }
      }))
    };
    return /*#__PURE__*/React.createElement("script", {
      type: "application/ld+json",
      "data-faq-schema": "",
      dangerouslySetInnerHTML: {
        __html: JSON.stringify(data).replace(/</g, "\\u003c")
      }
    });
  }

  /* ---- FAQ accordion ---- */
  /* Text in an accent colour must stay readable: emerald is too light for text on white, so use its darker press shade. */
  const textTone = a => a && a.indexOf("emerald") !== -1 ? "var(--pcs-emerald-press)" : a;
  function FAQ({
    eyebrow,
    title,
    items,
    accent = "var(--pcs-blue)",
    bg = "var(--surface-page)",
    reading
  }) {
    const {
      Icon
    } = window.PCSIcons;
    /* Open and close to the answer's real height rather than a fixed cap, so
       long answers are never clipped and short ones do not lag. */
    const onToggleClick = e => {
      const d = e.currentTarget.parentElement,
        body = d.querySelector(".faq-body");
      const instant = !body || !body.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (instant) {
        if (!d.open && d.parentElement) Array.from(d.parentElement.querySelectorAll("details.faq[open]")).forEach(x => {
          if (x !== d) x.open = false;
        });
        return;
      }
      e.preventDefault();
      if (d._anim) d._anim.cancel();
      const opts = {
        duration: 190,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)"
      };
      const close = x => {
        const b = x.querySelector(".faq-body");
        if (x._anim) x._anim.cancel();
        x.classList.add("is-closing");
        x._anim = b.animate([{
          height: b.offsetHeight + "px",
          opacity: 1
        }, {
          height: "0px",
          opacity: 0
        }], {
          ...opts,
          duration: 150
        });
        x._anim.onfinish = () => {
          x.open = false;
          x.classList.remove("is-closing");
          x._anim = null;
        };
      };
      if (!d.open) {
        /* Opening one answer closes any other open in the same list. */
        const list = d.parentElement;
        if (list) Array.from(list.querySelectorAll("details.faq[open]")).forEach(x => {
          if (x !== d) close(x);
        });
        d.open = true;
        const h = body.scrollHeight;
        d._anim = body.animate([{
          height: "0px",
          opacity: 0
        }, {
          height: h + "px",
          opacity: 1
        }], opts);
        d._anim.onfinish = () => {
          d._anim = null;
        };
      } else {
        close(d);
      }
    };
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-faq-wrap",
      style: {
        maxWidth: MAX,
        margin: "0 auto",
        "--faq-accent": accent,
        "--faq-text": textTone(accent)
      }
    }, /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title,
      accent: accent,
      max: 760
    }), faqSchema(items), /*#__PURE__*/React.createElement("div", {
      "data-faq-list": true
    }, items.map(([q, a], i) => /*#__PURE__*/React.createElement("details", {
      className: "faq",
      key: i,
      open: i === 0
    }, /*#__PURE__*/React.createElement("summary", {
      onClick: onToggleClick
    }, /*#__PURE__*/React.createElement("span", {
      "data-faq-q": true
    }, q), /*#__PURE__*/React.createElement(Icon, {
      name: "chevronDown",
      size: 22,
      className: "chev"
    })), /*#__PURE__*/React.createElement("div", {
      className: "faq-body"
    }, /*#__PURE__*/React.createElement("p", {
      "data-faq-a": true
    }, a))))), reading && reading.length > 0 &&
    /*#__PURE__*/
    /* Guides as a short reading list under the answers, not a section of their own. */
    React.createElement("div", {
      style: {
        marginTop: 36,
        paddingTop: 24,
        borderTop: "1px solid var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "700 13px var(--font-sans)",
        letterSpacing: ".12em",
        textTransform: "uppercase",
        color: "var(--text-muted)"
      }
    }, "Further Reading"), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: "none",
        padding: 0,
        margin: "12px 0 0",
        display: "flex",
        flexDirection: "column",
        gap: 10
      }
    }, reading.map(r => /*#__PURE__*/React.createElement("li", {
      key: r.href
    }, /*#__PURE__*/React.createElement("a", {
      href: window.PCSHome && window.PCSHome.path ? window.PCSHome.path(r.href) : r.href,
      className: "pcs-link-row",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        font: "600 16px/1.4 var(--font-sans)",
        color: textTone(accent),
        textDecoration: "none"
      }
    }, r.title, " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 16,
      style: {
        flex: "none"
      }
    }))))))));
  }
  K.FAQ = FAQ;

  /* ---- Client reviews (real Google reviews from W.REVIEWS, picked by name) ---- */
  function Reviews({
    names = [],
    eyebrow = "Client Reviews",
    title = "What clients say about working with us",
    bg = "#fff"
  }) {
    const H = window.PCSHome || {};
    const {
      Icon
    } = window.PCSIcons;
    const all = H.REVIEWS || [];
    const picked = names.map(n => all.find(r => r.name === n)).filter(Boolean);
    if (!picked.length) return null;
    const rating = H.GOOGLE_RATING;
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: "12px 32px",
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title
    }), rating && H.GoogleMark && /*#__PURE__*/React.createElement("a", {
      href: H.GOOGLE_REVIEWS_URL,
      target: "_blank",
      rel: "noopener",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 9,
        marginBottom: 44,
        font: "600 15px var(--font-sans)",
        color: "var(--pcs-ink)",
        textDecoration: "none"
      }
    }, /*#__PURE__*/React.createElement(H.GoogleMark, null), " ", /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        color: "#B8860B",
        letterSpacing: 1
      }
    }, "★★★★★"), " Rated ", rating.avg, " on Google"))), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-3 pcs-reviews-row",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(" + Math.min(3, picked.length) + ",1fr)",
        gap: 20
      }
    }, picked.map(r => /*#__PURE__*/React.createElement("figure", {
      key: r.name,
      style: {
        margin: 0,
        background: bg === "#fff" ? "var(--surface-page)" : "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 18,
        padding: 26,
        display: "flex",
        flexDirection: "column"
      }
    }, /*#__PURE__*/React.createElement("span", {
      "aria-label": (r.rating || 5) + " out of 5 stars",
      style: {
        color: "#B8860B",
        letterSpacing: 2,
        fontSize: 16
      }
    }, "★".repeat(r.rating || 5)), /*#__PURE__*/React.createElement("blockquote", {
      style: {
        margin: "12px 0 0",
        font: "400 15.5px/1.6 var(--font-sans)",
        color: "var(--text-body)"
      }
    }, r.text), /*#__PURE__*/React.createElement("figcaption", {
      style: {
        marginTop: "auto",
        paddingTop: 16,
        font: "700 15px var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, r.name)))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 26
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: H.GOOGLE_REVIEWS_URL,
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
    }, "See All Our Reviews on Google ", /*#__PURE__*/React.createElement(Icon, {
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
  K.Reviews = Reviews;

  /* ---- Checklist: "What you'll need" signature section. Facts only, never advice. ---- */
  function Checklist({
    eyebrow = "What You'll Need",
    title,
    lead,
    groups,
    note,
    bg = "var(--surface-page)",
    accent = "var(--pcs-blue)"
  }) {
    const {
      Icon
    } = window.PCSIcons;
    const cols = Math.min(4, groups.length);
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title,
      lead: lead,
      accent: accent
    }), /*#__PURE__*/React.createElement("div", {
      className: "pcs-grid-" + cols,
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(" + cols + ",1fr)",
        gap: 20
      }
    }, groups.map((g, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        background: "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 16,
        padding: "24px 24px 22px",
        boxShadow: "var(--shadow-sm)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 16
      }
    }, g.icon && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 40,
        height: 40,
        borderRadius: 11,
        background: "var(--pcs-blue-tint)",
        color: accent,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: g.icon,
      size: 20
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        font: "700 18px/1.2 var(--font-display)",
        letterSpacing: "-.01em",
        color: "var(--pcs-ink)",
        margin: 0
      }
    }, g.title)), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gap: 10
      }
    }, g.items.map((t, j) => /*#__PURE__*/React.createElement("li", {
      key: j,
      style: {
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        font: "400 15px/1.5 var(--font-sans)",
        color: "var(--text-body)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 17,
      style: {
        color: "var(--pcs-emerald)",
        flex: "none",
        marginTop: 3
      }
    }), /*#__PURE__*/React.createElement("span", null, t))))))), note && /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 14,
        margin: "24px 0 0",
        color: "var(--text-muted)",
        maxWidth: 720
      }
    }, note)));
  }
  K.Checklist = Checklist;

  /* ---- Compare: two-column comparison table (e.g. HMO vs standard buy to let). ---- */
  function Compare({
    eyebrow,
    title,
    lead,
    cols,
    rows,
    note,
    bg = "#fff",
    accent = "var(--pcs-blue)"
  }) {
    const cell = {
      padding: "16px 20px",
      borderTop: "1px solid var(--border-subtle)",
      font: "400 15px/1.5 var(--font-sans)",
      color: "var(--text-body)",
      verticalAlign: "top",
      textAlign: "left"
    };
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: bg,
        padding: "80px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement(Head, {
      eyebrow: eyebrow,
      title: title,
      lead: lead,
      accent: accent
    }), /*#__PURE__*/React.createElement("div", {
      className: "pcs-compare",
      style: {
        background: "#fff",
        border: "1px solid var(--border-subtle)",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)"
      }
    }, /*#__PURE__*/React.createElement("table", {
      style: {
        width: "100%",
        borderCollapse: "collapse"
      }
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
      style: {
        background: "var(--pcs-blue-tint)"
      }
    }, /*#__PURE__*/React.createElement("th", {
      style: {
        ...cell,
        borderTop: 0,
        width: "22%"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "pcs-sr-only"
    }, "Feature")), cols.map((c, i) => /*#__PURE__*/React.createElement("th", {
      key: i,
      scope: "col",
      style: {
        ...cell,
        borderTop: 0,
        font: "700 16px/1.3 var(--font-display)",
        color: i === cols.length - 1 ? accent : "var(--pcs-ink)"
      }
    }, c)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
      key: i
    }, /*#__PURE__*/React.createElement("th", {
      scope: "row",
      style: {
        ...cell,
        font: "600 15px/1.4 var(--font-sans)",
        color: "var(--pcs-ink)"
      }
    }, r[0]), r.slice(1).map((v, j) => /*#__PURE__*/React.createElement("td", {
      key: j,
      "data-label": cols[j],
      style: cell
    }, v))))))), note && /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 14,
        margin: "20px 0 0",
        color: "var(--text-muted)",
        maxWidth: 720
      }
    }, note)));
  }
  K.Compare = Compare;

  /* ---- Final CTA band ---- */
  function CTABand({
    eyebrow,
    title,
    body,
    primary,
    slim,
    accent
  }) {
    const {
      Icon
    } = window.PCSIcons;
    /* Protection pages are green, mortgage pages blue. The green band uses the darker shade so white text stays readable. */
    const green = !!(accent && accent.indexOf("emerald") !== -1);
    const bandBg = green ? "var(--pcs-emerald-press)" : "var(--pcs-blue)";
    const btnClass = green ? "pcs-btn--onblue pcs-btn--ongreen" : "pcs-btn--onblue";
    if (slim) {
      /* Slim closing strip: one line and the button (piloted on first-time buyers, 05/12/2026). */
      return /*#__PURE__*/React.createElement("section", {
        className: "reveal",
        style: {
          background: "var(--surface-page)",
          padding: "56px 28px"
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "pcs-spotlight pcs-cta-slim",
        style: {
          maxWidth: MAX,
          margin: "0 auto",
          background: bandBg,
          borderRadius: 22,
          padding: "28px 36px",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "18px 32px",
          flexWrap: "wrap"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 680
        }
      }, /*#__PURE__*/React.createElement("h2", {
        style: {
          font: "800 clamp(22px,2.4vw,26px)/1.15 var(--font-display)",
          letterSpacing: "-.015em",
          margin: 0
        }
      }, title), body && /*#__PURE__*/React.createElement("p", {
        style: {
          font: "400 16px/1.5 var(--font-sans)",
          color: "rgba(255,255,255,.88)",
          margin: "6px 0 0"
        }
      }, body)), cta({
        ...primary,
        variant: "primary",
        className: btnClass
      })));
    }
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: "var(--surface-page)",
        padding: "88px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: MAX,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pcs-spotlight",
      style: {
        background: bandBg,
        borderRadius: 28,
        padding: "56px 48px",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: window.__resources && window.__resources.logoSymbolWhite || (window.PCSHome && window.PCSHome.path ? window.PCSHome.path("assets/logos/pcs-symbol-white.svg") : "assets/logos/pcs-symbol-white.svg"),
      alt: "",
      "aria-hidden": "true",
      style: {
        position: "absolute",
        right: -40,
        bottom: -40,
        width: 240,
        opacity: .12
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      color: "rgba(255,255,255,.78)"
    }, eyebrow), /*#__PURE__*/React.createElement("h2", {
      style: {
        font: "800 clamp(30px,3.6vw,40px)/1.08 var(--font-display)",
        letterSpacing: "-.02em",
        margin: "12px auto 0",
        maxWidth: 720
      }
    }, title), body && /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 18px/1.55 var(--font-sans)",
        color: "rgba(255,255,255,.9)",
        margin: "14px auto 0",
        maxWidth: 560
      }
    }, body), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 28,
        display: "flex",
        justifyContent: "center"
      }
    }, cta({
      ...primary,
      variant: "primary",
      className: btnClass
    }))))));
  }
  K.CTABand = CTABand;

  /* ---- Legal / policy page ---- */
  function Legal({
    eyebrow,
    title,
    updated,
    intro,
    sections
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
      style: {
        background: "var(--pcs-ink)",
        color: "#fff",
        padding: "56px 28px 52px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 820,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      color: "rgba(255,255,255,.7)"
    }, eyebrow), /*#__PURE__*/React.createElement("h1", {
      className: "pcs-page-title",
      style: {
        color: "#fff"
      }
    }, title), updated && /*#__PURE__*/React.createElement("p", {
      style: {
        font: "500 14px var(--font-sans)",
        color: "rgba(255,255,255,.62)",
        margin: "14px 0 0"
      }
    }, "Last updated: ", updated))), /*#__PURE__*/React.createElement("article", {
      className: "reveal",
      style: {
        background: "#fff",
        padding: "60px 28px 80px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 820,
        margin: "0 auto"
      }
    }, intro && /*#__PURE__*/React.createElement("p", {
      className: "pcs-body",
      style: {
        fontSize: 18,
        margin: "0 0 8px"
      }
    }, intro), sections.map((sec, i) => /*#__PURE__*/React.createElement("section", {
      key: i,
      style: {
        marginTop: 40
      }
    }, sec.h && /*#__PURE__*/React.createElement("h2", {
      style: {
        font: "800 23px var(--font-display)",
        color: "var(--pcs-ink)",
        letterSpacing: "-.01em",
        margin: "0 0 14px"
      }
    }, sec.h), (sec.paras || []).map((p, j) => /*#__PURE__*/React.createElement("p", {
      key: j,
      className: "pcs-body",
      style: {
        fontSize: 16.5,
        margin: "0 0 14px"
      }
    }, p)), sec.list && /*#__PURE__*/React.createElement("ul", {
      style: {
        margin: "0 0 14px",
        paddingLeft: 0,
        listStyle: "none",
        display: "grid",
        gap: 10
      }
    }, sec.list.map((li, j) => {
      const item = Array.isArray(li) ? li : [li, null];
      return /*#__PURE__*/React.createElement("li", {
        key: j,
        style: {
          display: "flex",
          gap: 12,
          font: "400 16px/1.6 var(--font-sans)",
          color: "var(--text-body)"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          flex: "none",
          width: 7,
          height: 7,
          borderRadius: 999,
          background: "var(--pcs-blue)",
          marginTop: 10
        }
      }), /*#__PURE__*/React.createElement("span", null, item[1] ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("strong", {
        style: {
          color: "var(--pcs-ink)"
        }
      }, item[0], "."), " ", item[1]) : item[0]));
    })), sec.table && /*#__PURE__*/React.createElement("div", {
      style: {
        margin: "4px 0 14px",
        overflowX: "auto",
        border: "1px solid var(--pcs-line, #e6e8ef)",
        borderRadius: 12
      },
      tabIndex: 0,
      role: "region",
      "aria-label": sec.h ? `Table: ${sec.h}` : "Table"
    }, /*#__PURE__*/React.createElement("table", {
      style: {
        borderCollapse: "collapse",
        width: "100%",
        minWidth: sec.table.head.length > 2 ? 640 : 480,
        font: "400 14.5px/1.55 var(--font-sans)"
      }
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, sec.table.head.map((h, k) => /*#__PURE__*/React.createElement("th", {
      key: k,
      style: {
        textAlign: "left",
        verticalAlign: "top",
        padding: "12px 14px",
        background: "var(--pcs-ink)",
        color: "#fff",
        font: "700 14px var(--font-sans)",
        borderRight: k < sec.table.head.length - 1 ? "1px solid rgba(255,255,255,.15)" : "none"
      }
    }, h)))), /*#__PURE__*/React.createElement("tbody", null, sec.table.rows.map((row, r) => /*#__PURE__*/React.createElement("tr", {
      key: r,
      style: {
        background: r % 2 ? "var(--pcs-tint, #f6f7fb)" : "#fff"
      }
    }, row.map((cell, c) => {
      const lines = Array.isArray(cell) ? cell : [cell];
      return /*#__PURE__*/React.createElement("td", {
        key: c,
        style: {
          textAlign: "left",
          verticalAlign: "top",
          padding: "11px 14px",
          color: "var(--text-body)",
          borderTop: "1px solid var(--pcs-line, #e6e8ef)",
          borderRight: c < row.length - 1 ? "1px solid var(--pcs-line, #e6e8ef)" : "none"
        }
      }, lines.map((ln, li) => /*#__PURE__*/React.createElement("div", {
        key: li,
        style: {
          margin: li ? "4px 0 0" : 0
        }
      }, ln)));
    })))))))))));
  }
  K.Legal = Legal;

  /* ---- Page shell + boot ---- */
  function Page({
    children
  }) {
    const {
      Header,
      Footer,
      CookieBanner,
      NewsletterPopup
    } = window.PCSHome;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(CookieBanner, null), /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement("main", {
      id: "main"
    }, children), /*#__PURE__*/React.createElement(Footer, null), NewsletterPopup && /*#__PURE__*/React.createElement(NewsletterPopup, null));
  }
  K.Page = Page;
  K.initReveal = function () {
    const els = document.querySelectorAll(".reveal");
    const show = e => e.classList.add("reveal--in");
    /* Browsers with view timelines run the reveals in CSS (site.css), so
       mark everything shown and skip the observer and safety net. */
    const cssDriven = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");
    if (cssDriven || !("IntersectionObserver" in window)) {
      els.forEach(show);
      return;
    }
    /* Anything already inside the first screenful is shown immediately. The
       user is looking at it on load, so fading it in only delays the page. */
    const fold = (window.innerHeight || 800) * 0.95;
    const deferred = [];
    els.forEach(e => {
      if (e.getBoundingClientRect().top < fold) show(e);else deferred.push(e);
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          show(en.target);
          io.unobserve(en.target);
        }
      });
    }, {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.04
    });
    deferred.forEach(e => io.observe(e));
    /* Safety net. A fast scroll, an anchor jump or a restored scroll position
       can skip an element entirely, in which case the observer never fires and
       the section would stay invisible for good. Sweep on scroll for anything
       that has reached the viewport, and unbind once everything is shown. */
    let queued = false,
      timer = null;
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    const sweep = () => {
      queued = false;
      const vb = window.innerHeight || 800;
      for (let i = deferred.length - 1; i >= 0; i--) {
        if (deferred[i].getBoundingClientRect().top < vb) {
          show(deferred[i]);
          io.unobserve(deferred[i]);
          deferred.splice(i, 1);
        }
      }
      if (!deferred.length) stop();
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(sweep);
      }
    };
    if (deferred.length) {
      window.addEventListener("scroll", onScroll, {
        passive: true
      });
      /* The interval is the guarantee, not the optimisation: it catches
         anything the observer and the scroll handler both miss. It stops
         itself the moment every section has been shown. */
      timer = setInterval(sweep, 300);
    }
  };

  /* Build a FAQPage schema from rendered .faq blocks and inject once. */
  K.initFaqSchema = function () {
    const qs = document.querySelectorAll("[data-faq-q]");
    if (!qs.length) return;
    /* K.FAQ now renders its own schema inside #root, which the prerender bakes
       into the static HTML. Skip this runtime copy so Google never sees two. */
    if (document.querySelector("script[data-faq-schema]")) return;
    const main = [];
    document.querySelectorAll(".faq").forEach(f => {
      const q = f.querySelector("[data-faq-q]"),
        a = f.querySelector("[data-faq-a]");
      if (q && a) main.push({
        "@type": "Question",
        name: q.textContent,
        acceptedAnswer: {
          "@type": "Answer",
          text: a.textContent
        }
      });
    });
    if (!main.length) return;
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: main
    });
    document.head.appendChild(s);
  };

  /* The browser resolves #hash before React has mounted, so a link like
     /about#process landed at the top of the page. Re-run the jump once the
     content actually exists. */
  K.initHashScroll = function () {
    const id = (window.location.hash || "").slice(1);
    if (!id) return;
    /* One jump is not enough. React commits asynchronously and the hero image
       loads after that, so an early scroll gets undone by the reflow. Re-assert
       the position across the first second, and stop as soon as the user
       scrolls themselves so we never fight them. */
    let cancelled = false;
    const stop = () => {
      cancelled = true;
    };
    window.addEventListener("wheel", stop, {
      once: true,
      passive: true
    });
    window.addEventListener("touchstart", stop, {
      once: true,
      passive: true
    });
    window.addEventListener("keydown", stop, {
      once: true
    });
    const go = () => {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({
        behavior: "auto",
        block: "start"
      });
    };
    [0, 150, 350, 700, 1100].forEach(ms => setTimeout(go, ms));
    window.addEventListener("load", () => setTimeout(go, 80), {
      once: true
    });
  };
  K.boot = function (children) {
    ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(Page, null, children));
    setTimeout(() => {
      K.initReveal();
      K.initFaqSchema();
      K.initHashScroll();
    }, 120);
  };
})();