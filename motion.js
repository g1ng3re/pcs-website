/* PCS marketing site: the animations (live since 25/12/2026, all sixteen approved by Ginger).
   Load after page-kit.jsx, or after home-body.jsx on the homepage. Styles are in motion.css.
   Numbers, never renumber: 1 photo opens through a house shape, 2 drawing that moves on with
   the steps, 3 colour cards that hold still, 4 reviews you flick through, 5 cards dealt from a
   pile, 6 icons that draw themselves, 7 ticks that tick themselves, 8 table that fills in,
   9 words that light up, 10 numbers that count up, 11 street with the lights coming on,
   12 house that builds as you answer, 13 house that fills to the loan to value, 14 past events
   glide in, 15 the two processes on About, 16 colour bar across each guide.
   Articles, legal pages and the intern role stay still on purpose and do not load this file. */
/* ==== Part 1. Steps with one picture that moves on.
   Holds the shared street and house, and the first-time buyer story.
   Drop-in alternative to K.Timeline: same eyebrow/title/steps props, same words.
   The visitor scrolls the steps as normal and one drawing of a house keeps
   pace: a dotted idea, a drawn plan, a real house, the paperwork, the offer,
   then the front door open with the lights on.
   Nothing is pinned or hijacked. The picture is position: sticky, and the
   current step is whichever number has passed the reading line. */
(function () {
  const K = window.PCSKit = window.PCSKit || {};
  const SIL = "200,400 200,224 184,222 300,112 416,222 400,224 400,400";
  function useStage(ref, n) {
    const [stage, setStage] = React.useState(1);
    const line = () => window.innerHeight * 0.62;
    const dots = () => Array.from(ref.current ? ref.current.querySelectorAll("[data-dot]") : []);
    React.useEffect(() => {
      let queued = false;
      const read = () => {
        queued = false;
        const y = line();
        const passed = dots().filter(d => d.getBoundingClientRect().top < y).length;
        setStage(Math.min(n, Math.max(1, passed)));
      };
      const on = () => {
        if (!queued) {
          queued = true;
          requestAnimationFrame(read);
        }
      };
      read();
      window.addEventListener("scroll", on, {
        passive: true
      });
      window.addEventListener("resize", on);
      return () => {
        window.removeEventListener("scroll", on);
        window.removeEventListener("resize", on);
      };
    }, [n]);
    /* Pressing a step scrolls it to the reading line, so the page position and
       the picture can never disagree. */
    const go = i => {
      const d = dots()[i];
      if (!d) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollBy({
        top: d.getBoundingClientRect().top - line() + 28,
        behavior: reduce ? "auto" : "smooth"
      });
    };
    return [stage, go];
  }

  /* 24-unit line icon, placed inside the drawing */
  function Ico({
    d,
    x,
    y,
    s = 1,
    stroke = "var(--pcs-ink)",
    w = 1.8,
    fill = "none",
    cls
  }) {
    return /*#__PURE__*/React.createElement("path", {
      className: cls,
      d: d,
      transform: "translate(" + x + " " + y + ") scale(" + s + ")",
      fill: fill,
      stroke: stroke,
      strokeWidth: w,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    });
  }
  const TICK = "M20 6 9 17l-5-5";
  const SHIELD = "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z";
  const PHONE = "M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z";
  const BANK = "M3 21h18M5 18v-7M10 18v-7M14 18v-7M19 18v-7M12 3l9 5H3z";

  /* The house as single strokes, used twice: dotted, then drawn */
  const LINES = ["M200 400V207M400 400V207", "M184 222 300 112 416 222", "M350 159V104H374V182", "M288 180a12 12 0 1 0 24 0 12 12 0 1 0-24 0", "M222 234H268V288H222ZM222 261H268M245 234V288", "M332 234H378V288H332ZM332 261H378M355 234V288", "M208 326 218 312H288L298 326ZM214 326V384H292V326M238 326V384M268 326V384", "M326 400V344a22 22 0 0 1 44 0V400", "M200 304H400"];
  function Neighbour({
    dx
  }) {
    return /*#__PURE__*/React.createElement("g", {
      transform: "translate(" + dx + " 0)"
    }, /*#__PURE__*/React.createElement("polygon", {
      points: SIL,
      className: "ps-nb"
    }), [[222, 234, 46, 54], [332, 234, 46, 54], [214, 326, 78, 58], [328, 330, 40, 70]].map((r, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: r[0],
      y: r[1],
      width: r[2],
      height: r[3],
      rx: "3",
      className: "ps-nb-win"
    })));
  }

  /* The street, the sky and our house. Every drawing on the site starts here. */
  function World({
    bare
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: "ps-glow",
      x1: "0",
      y1: "0",
      x2: "0",
      y2: "1"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0",
      stopColor: "#FFE4A3",
      stopOpacity: ".9"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "1",
      stopColor: "#FFE4A3",
      stopOpacity: "0"
    }))), /*#__PURE__*/React.createElement("g", {
      className: "ps-grid"
    }, Array.from({
      length: 34
    }, (_, i) => /*#__PURE__*/React.createElement("path", {
      key: "v" + i,
      d: "M" + (-200 + i * 30) + " -200V400"
    })), Array.from({
      length: 20
    }, (_, i) => /*#__PURE__*/React.createElement("path", {
      key: "h" + i,
      d: "M-200 " + (400 - i * 30) + "H820"
    }))), /*#__PURE__*/React.createElement("g", {
      className: "ps-stars"
    }, [[52, 44, 2], [128, 88, 1.5], [214, 36, 1.8], [404, 52, 1.5], [566, 40, 2], [446, 104, 1.5], [24, 128, 1.5]].map((s, i) => /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: s[0],
      cy: s[1],
      r: s[2]
    }))), /*#__PURE__*/React.createElement("g", {
      className: "ps-street"
    }, /*#__PURE__*/React.createElement(Neighbour, {
      dx: -216
    }), /*#__PURE__*/React.createElement(Neighbour, {
      dx: 216
    })), /*#__PURE__*/React.createElement("rect", {
      x: "-400",
      y: "400",
      width: "1400",
      height: "400",
      className: "ps-ground"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "322,400 374,400 402,470 294,470",
      className: "ps-path"
    }), !bare && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("g", {
      className: "ps-house"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "350",
      y: "104",
      width: "24",
      height: "84",
      fill: "var(--s-mid)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "346",
      y: "98",
      width: "32",
      height: "9",
      rx: "2",
      fill: "var(--s-roof)"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "200,400 200,214 300,122 400,214 400,400",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "184,222 300,114 416,222",
      fill: "none",
      stroke: "var(--s-roof)",
      strokeWidth: "16",
      strokeLinejoin: "round",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "300",
      cy: "180",
      r: "14",
      fill: "var(--s-soft)",
      stroke: "var(--s-roof)",
      strokeWidth: "3"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "200",
      y: "301",
      width: "200",
      height: "6",
      fill: "var(--s-pale)"
    }), [222, 332].map(x => /*#__PURE__*/React.createElement("g", {
      key: x
    }, /*#__PURE__*/React.createElement("rect", {
      x: x - 4,
      y: "288",
      width: "54",
      height: "7",
      rx: "2",
      fill: "var(--s-soft)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: "234",
      width: "46",
      height: "54",
      rx: "2",
      fill: "var(--s-soft)"
    }))), /*#__PURE__*/React.createElement("polygon", {
      points: "206,326 218,311 288,311 300,326",
      fill: "var(--s-roof)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "214",
      y: "326",
      width: "78",
      height: "74",
      fill: "var(--s-paper)"
    }), [[218, 17], [240, 26], [271, 17]].map(p => /*#__PURE__*/React.createElement("rect", {
      key: p[0],
      x: p[0],
      y: "332",
      width: p[1],
      height: "46",
      fill: "var(--s-soft)"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M320 400V344a28 28 0 0 1 56 0V400Z",
      fill: "var(--s-pale)"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M326 400V344a22 22 0 0 1 44 0V400Z",
      fill: "#0A1430"
    })), /*#__PURE__*/React.createElement("g", {
      className: "ps-dusk"
    }, /*#__PURE__*/React.createElement("polygon", {
      points: "200,400 200,214 300,122 400,214 400,400"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "350,107 374,107 374,172 350,150"
    })), /*#__PURE__*/React.createElement("g", {
      className: "ps-lights"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "300",
      cy: "180",
      r: "12"
    }), [222, 332].map(x => /*#__PURE__*/React.createElement("rect", {
      key: x,
      x: x,
      y: "234",
      width: "46",
      height: "54",
      rx: "2"
    })), [[218, 17], [240, 26], [271, 17]].map(p => /*#__PURE__*/React.createElement("rect", {
      key: p[0],
      x: p[0],
      y: "332",
      width: p[1],
      height: "46"
    }))), /*#__PURE__*/React.createElement("g", {
      className: "ps-hall"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M326 400V344a22 22 0 0 1 44 0V400Z"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "326,400 370,400 398,470 298,470",
      fill: "url(#ps-glow)"
    })), /*#__PURE__*/React.createElement("g", {
      className: "ps-bars"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M222 261H268M245 234V288M332 261H378M355 234V288"
    })), /*#__PURE__*/React.createElement("g", {
      className: "ps-door"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M326 400V344a22 22 0 0 1 44 0V400Z",
      fill: "var(--pcs-ink)"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M333 346a15 15 0 0 1 30 0Z",
      fill: "var(--s-mid)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "333",
      y: "354",
      width: "30",
      height: "16",
      rx: "2",
      fill: "none",
      stroke: "var(--s-nstone)",
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "333",
      y: "376",
      width: "30",
      height: "16",
      rx: "2",
      fill: "none",
      stroke: "var(--s-nstone)",
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "361",
      cy: "373",
      r: "2.6",
      fill: "#fff"
    })), /*#__PURE__*/React.createElement("rect", {
      x: "318",
      y: "397",
      width: "60",
      height: "7",
      rx: "2",
      className: "ps-stepstone"
    }), /*#__PURE__*/React.createElement("g", {
      className: "ps-dots"
    }, LINES.map((d, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: d
    }))), /*#__PURE__*/React.createElement("g", {
      className: "ps-lines"
    }, LINES.map((d, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: d,
      pathLength: "1",
      style: {
        "--i": i
      }
    })))));
  }

  /* A sheet of paper in the paperwork corner */
  function Sheet({
    cls,
    children
  }) {
    return /*#__PURE__*/React.createElement("g", {
      className: "ps-sheet " + cls
    }, /*#__PURE__*/React.createElement("rect", {
      x: "26",
      y: "58",
      width: "132",
      height: "150",
      rx: "12",
      fill: "#fff",
      className: "ps-lift"
    }), children);
  }
  const Rule = ({
    y,
    w = 96,
    x = 44
  }) => /*#__PURE__*/React.createElement("rect", {
    x: x,
    y: y,
    width: w,
    height: "6",
    rx: "3",
    fill: "var(--s-rule)"
  });
  function Scene({
    stage,
    n
  }) {
    let cls = "ps-scene at-" + stage;
    for (let i = 1; i <= stage; i++) cls += " ge-" + i;
    return /*#__PURE__*/React.createElement("div", {
      className: cls,
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 600 460",
      focusable: "false"
    }, /*#__PURE__*/React.createElement(World, null), /*#__PURE__*/React.createElement("g", {
      className: "ps-board"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "128",
      y: "306",
      width: "8",
      height: "104",
      rx: "2",
      className: "ps-post"
    }), /*#__PURE__*/React.createElement("g", {
      className: "ps-sign ps-sign-a"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "78",
      y: "304",
      width: "108",
      height: "62",
      rx: "6",
      fill: "var(--pcs-blue)"
    }), /*#__PURE__*/React.createElement("text", {
      x: "132",
      y: "331"
    }, "Under"), /*#__PURE__*/React.createElement("text", {
      x: "132",
      y: "354"
    }, "offer")), /*#__PURE__*/React.createElement("g", {
      className: "ps-sign ps-sign-b"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "78",
      y: "304",
      width: "108",
      height: "62",
      rx: "6",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("text", {
      x: "132",
      y: "345"
    }, "Sold"))), /*#__PURE__*/React.createElement("g", {
      className: "ps-talk ps-talk-a"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M44 66H150a18 18 0 0 1 18 18V122a18 18 0 0 1-18 18H138L150 166 112 140H44a18 18 0 0 1-18-18V84a18 18 0 0 1 18-18Z",
      fill: "var(--pcs-blue)"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: PHONE,
      x: "46",
      y: "85",
      s: "1.5",
      stroke: "#fff"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "96",
      y: "90",
      width: "54",
      height: "7",
      rx: "3.5",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "96",
      y: "106",
      width: "36",
      height: "7",
      rx: "3.5",
      fill: "#8FA3E0"
    })), /*#__PURE__*/React.createElement("g", {
      className: "ps-talk ps-talk-b"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M450 40H556a18 18 0 0 1 18 18V96a18 18 0 0 1-18 18H488L450 140 462 114H450a18 18 0 0 1-18-18V58a18 18 0 0 1 18-18Z",
      fill: "#fff",
      className: "ps-lift"
    }), /*#__PURE__*/React.createElement("text", {
      x: "466",
      y: "89",
      className: "ps-pound"
    }, "£"), /*#__PURE__*/React.createElement("rect", {
      x: "494",
      y: "64",
      width: "58",
      height: "7",
      rx: "3.5",
      fill: "#A9B9E6"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "494",
      y: "80",
      width: "40",
      height: "7",
      rx: "3.5",
      fill: "#D9E1F7"
    })), /*#__PURE__*/React.createElement(Sheet, {
      cls: "ps-aip"
    }, /*#__PURE__*/React.createElement("text", {
      x: "44",
      y: "100",
      className: "ps-big"
    }, "AIP"), /*#__PURE__*/React.createElement(Rule, {
      y: 118
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 134,
      w: 78
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 150,
      w: 56
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 166,
      w: 48
    }), /*#__PURE__*/React.createElement("g", {
      className: "ps-seal"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "130",
      cy: "180",
      r: "18",
      fill: "var(--pcs-emerald)"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "118",
      y: "169",
      s: ".98",
      stroke: "#fff",
      w: "2.8"
    }))), /*#__PURE__*/React.createElement("g", {
      className: "ps-pin"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M300 96C284 72 272 60 272 42a28 28 0 0 1 56 0C328 60 316 72 300 96Z",
      fill: "var(--pcs-blue)",
      stroke: "#fff",
      strokeWidth: "4"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "300",
      cy: "42",
      r: "10",
      fill: "#fff"
    })), /*#__PURE__*/React.createElement("path", {
      className: "ps-route",
      d: "M172 104Q310 -34 462 108",
      pathLength: "1"
    }), /*#__PURE__*/React.createElement(Sheet, {
      cls: "ps-app"
    }, [82, 122, 162].map((y, i) => /*#__PURE__*/React.createElement("g", {
      key: y
    }, /*#__PURE__*/React.createElement("rect", {
      x: "44",
      y: y,
      width: "26",
      height: "26",
      rx: "7",
      fill: "#EEF2FD"
    }), /*#__PURE__*/React.createElement("g", {
      className: "ps-check",
      style: {
        "--i": i
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: "44",
      y: y,
      width: "26",
      height: "26",
      rx: "7",
      fill: "var(--pcs-blue)"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "48",
      y: y + 4,
      s: ".75",
      stroke: "#fff",
      w: "3.4"
    })), /*#__PURE__*/React.createElement(Rule, {
      x: 82,
      y: y + 4,
      w: [58, 48, 54][i]
    }), /*#__PURE__*/React.createElement(Rule, {
      x: 82,
      y: y + 17,
      w: [40, 56, 34][i]
    })))), /*#__PURE__*/React.createElement("g", {
      className: "ps-badge ps-lender"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "510",
      cy: "136",
      r: "44",
      fill: "#fff",
      className: "ps-lift"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: BANK,
      x: "483",
      y: "108",
      s: "2.25",
      stroke: "var(--pcs-blue)",
      w: "1.7"
    })), /*#__PURE__*/React.createElement("g", {
      className: "ps-env-x"
    }, /*#__PURE__*/React.createElement("g", {
      className: "ps-env-y"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "150",
      y: "82",
      width: "46",
      height: "32",
      rx: "5",
      fill: "#fff",
      stroke: "var(--pcs-blue)",
      strokeWidth: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M153 86 173 101 193 86",
      fill: "none",
      stroke: "var(--pcs-blue)",
      strokeWidth: "3",
      strokeLinejoin: "round"
    }))), /*#__PURE__*/React.createElement(Sheet, {
      cls: "ps-offer"
    }, /*#__PURE__*/React.createElement("text", {
      x: "44",
      y: "100",
      className: "ps-big"
    }, "Offer"), /*#__PURE__*/React.createElement(Rule, {
      y: 118
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 134,
      w: 84
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 150,
      w: 50
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 166,
      w: 40
    }), /*#__PURE__*/React.createElement("g", {
      className: "ps-seal"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "130",
      cy: "180",
      r: "18",
      fill: "var(--pcs-blue)"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "118",
      y: "169",
      s: ".98",
      stroke: "#fff",
      w: "2.8"
    }))), /*#__PURE__*/React.createElement("g", {
      className: "ps-badge ps-cover"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "510",
      cy: "136",
      r: "44",
      fill: "#fff",
      className: "ps-lift"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: SHIELD,
      x: "480",
      y: "106",
      s: "2.5",
      stroke: "var(--pcs-emerald)",
      fill: "var(--pcs-emerald)",
      w: "1"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "494",
      y: "119",
      s: "1.32",
      stroke: "#fff",
      w: "2.6"
    })), /*#__PURE__*/React.createElement("g", {
      className: "ps-keys"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "506",
      cy: "60",
      r: "20",
      fill: "none",
      stroke: "#A9B9E6",
      strokeWidth: "5"
    }), /*#__PURE__*/React.createElement("g", {
      transform: "rotate(12 506 80)"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "506",
      cy: "102",
      r: "22",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "11"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M506 124V196M506 168H524M506 186H520",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "11",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })), /*#__PURE__*/React.createElement("g", {
      transform: "rotate(-26 506 80)"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M506 80V104",
      stroke: "#A9B9E6",
      strokeWidth: "4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M484 122 506 102 528 122V152a5 5 0 0 1-5 5H489a5 5 0 0 1-5-5Z",
      fill: "var(--pcs-green-bright)"
    })))));
  }
  function StepScene({
    eyebrow,
    title,
    lead,
    steps,
    accent = "var(--pcs-blue)",
    bg = "var(--surface-page)",
    story,
    cta,
    head,
    pad = "80px 28px"
  }) {
    const ref = React.useRef(null);
    const n = steps.length;
    const [stage, go] = useStage(ref, n);
    return /*#__PURE__*/React.createElement("section", {
      className: "reveal ps" + (accent.indexOf("emerald") !== -1 ? " ps--green" : ""),
      style: {
        background: bg,
        padding: pad
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1200,
        margin: "0 auto"
      }
    }, head || /*#__PURE__*/React.createElement(K.Head, {
      eyebrow: eyebrow,
      title: title,
      lead: lead,
      accent: accent
    }), /*#__PURE__*/React.createElement("div", {
      className: "ps-wrap"
    }, /*#__PURE__*/React.createElement("div", {
      className: "ps-stick",
      style: {
        "--ps-bg": bg
      }
    }, story ? /*#__PURE__*/React.createElement(K.Story, {
      name: story,
      stage: stage
    }) : /*#__PURE__*/React.createElement(Scene, {
      stage: stage,
      n: n
    })), /*#__PURE__*/React.createElement("ol", {
      className: "ps-steps",
      ref: ref
    }, steps.map((s, i) => {
      const k = i + 1;
      return /*#__PURE__*/React.createElement("li", {
        key: i,
        className: "ps-step" + (k < stage ? " is-done" : k === stage ? " is-now" : ""),
        onClick: () => {
          if (!String(window.getSelection())) go(i);
        }
      }, /*#__PURE__*/React.createElement("button", {
        type: "button",
        "data-dot": true,
        className: "ps-dot",
        "aria-current": k === stage ? "step" : undefined,
        "aria-label": "Show step " + k + ", " + s.title,
        onClick: e => {
          e.stopPropagation();
          go(i);
        }
      }, k), /*#__PURE__*/React.createElement("div", {
        className: "ps-copy"
      }, /*#__PURE__*/React.createElement("h3", null, s.title), /*#__PURE__*/React.createElement("p", {
        className: "pcs-body"
      }, s.body)));
    }))), cta && /*#__PURE__*/React.createElement("div", {
      className: "ps-cta"
    }, cta.label ? K.cta(cta) : cta)));
  }
  K.StepScene = StepScene;
  K.pic = {
    World,
    Sheet,
    Rule,
    Ico,
    TICK,
    SHIELD,
    PHONE,
    BANK,
    useStage
  };
})();

/* ==== Part 2. The step drawings for every service page.
   One street, one house, and a small set of props (a call, lenders on cards,
   a form going off in the post, a calendar, the keys). Each page is a list of
   stages: how the house looks, and which props are on show. */
(function () {
  const K = window.PCSKit;
  const {
    World,
    Sheet,
    Rule,
    Ico,
    TICK,
    SHIELD,
    PHONE,
    BANK
  } = K.pic;
  const HEART = "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z";
  const HOME = "M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5";

  /* house: idea (dotted), plan (drawn), real (daytime), eve (lights on) */
  const STORIES = {
    mortgages: [["idea", "call"], ["plan", "market"], ["eve", "keys", "calL"]],
    remortgage: [["real", "rate"], ["real", "market"], ["real", "form", "post"], ["eve", "deal", "cal"]],
    "buy-to-let": [["plan", "scales"], ["plan", "market"], ["real", "form", "post"], ["eve", "board", "keys"]],
    hmo: [["plan", "scales"], ["plan", "market"], ["real", "form", "post"], ["eve", "shield"]],
    "self-employed": [["idea", "years"], ["plan", "docs"], ["real", "form", "post"], ["eve", "keys", "calL"]],
    "foreign-nationals": [["idea", "passport"], ["plan", "market"], ["real", "docs", "post"], ["eve", "keys", "calL"]],
    protection: [["real", "call", "family"], ["real", "gap", "family"], ["real", "market", "family"], ["eve", "policy", "cover", "family"]],
    "life-insurance": [["real", "gap", "family"], ["real", "market", "family"], ["real", "form", "post", "family"], ["eve", "trust", "cover", "family", "cal"]],
    "income-protection": [["real", "income"], ["real", "market"], ["real", "form", "post"], ["eve", "income", "full", "cover", "cal"]],
    "critical-illness": [["real", "call", "family"], ["real", "market", "family"], ["real", "form", "post", "family"], ["eve", "calL", "cover", "family"]],
    "buildings-contents": [["real", "things"], ["real", "market"], ["real", "form", "post"], ["eve", "things", "full", "cover", "cal"]]
  };
  const GREEN = {
    protection: 1,
    "life-insurance": 1,
    "income-protection": 1,
    "critical-illness": 1,
    "buildings-contents": 1
  };
  const LOOK = {
    idea: "ge-1",
    plan: "ge-1 ge-2",
    real: "ge-1 ge-2 ge-3",
    eve: "ge-1 ge-2 ge-3 ge-6"
  };
  const Seal = ({
    x = 130,
    y = 180,
    c = "var(--s-c)"
  }) => /*#__PURE__*/React.createElement("g", {
    className: "st-pop"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: x,
    cy: y,
    r: "18",
    fill: c
  }), /*#__PURE__*/React.createElement(Ico, {
    d: TICK,
    x: x - 12,
    y: y - 11,
    s: ".98",
    stroke: "#fff",
    w: "2.8"
  }));

  /* A shared house: three floors, the front lifted off so every room shows */
  const ROOMS = [[196, 206], [304, 206], [196, 270], [304, 270], [196, 334], [304, 334]];
  const HMO = ["M184 400V200M416 400V200", "M168 204 300 98 432 204", "M184 200H416M184 264H416M184 328H416M300 200V400", "M288 162a12 12 0 1 0 24 0 12 12 0 1 0-24 0", "M206 256V238M206 250H250V256M206 242H222", "M314 256V238M314 250H358V256M314 242H330", "M206 320V302M206 314H250V320M206 306H222", "M314 320V302M314 314H358V320M314 306H330", "M210 372H268M218 372V394M260 372V394", "M326 400V356a16 16 0 0 1 32 0V400"];
  function SharedHouse() {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("g", {
      className: "ps-house"
    }, /*#__PURE__*/React.createElement("polygon", {
      points: "184,400 184,202 300,108 416,202 416,400",
      fill: "#fff"
    }), ROOMS.map((r, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: r[0],
      y: r[1],
      width: "100",
      height: "58",
      rx: "2",
      fill: "var(--s-pale)"
    })), /*#__PURE__*/React.createElement("polyline", {
      points: "168,204 300,98 432,204",
      fill: "none",
      stroke: "var(--s-roof)",
      strokeWidth: "15",
      strokeLinejoin: "round",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "300",
      cy: "164",
      r: "13",
      fill: "var(--s-soft)",
      stroke: "var(--s-roof)",
      strokeWidth: "3"
    })), /*#__PURE__*/React.createElement("g", {
      className: "sh-lit"
    }, ROOMS.map((r, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: r[0],
      y: r[1],
      width: "100",
      height: "58",
      rx: "2",
      style: {
        "--i": i
      }
    }))), /*#__PURE__*/React.createElement("g", {
      className: "sh-kit"
    }, ROOMS.slice(0, 4).map((r, i) => /*#__PURE__*/React.createElement("g", {
      key: i,
      transform: "translate(" + r[0] + " " + r[1] + ")"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M10 56V30M10 46H62V56",
      stroke: "var(--pcs-ink)",
      strokeWidth: "4",
      fill: "none",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "12",
      y: "38",
      width: "48",
      height: "9",
      rx: "4",
      fill: "var(--s-roof)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "14",
      y: "31",
      width: "16",
      height: "8",
      rx: "4",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M82 57V34",
      stroke: "var(--pcs-ink)",
      strokeWidth: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M74 34 79 20H85L90 34Z",
      fill: "var(--s-mid)"
    }))), /*#__PURE__*/React.createElement("g", {
      transform: "translate(196 334)"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M12 38H72M20 38V58M64 38V58",
      stroke: "var(--pcs-ink)",
      strokeWidth: "4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M42 0V14",
      stroke: "var(--pcs-ink)",
      strokeWidth: "2.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M32 24a10 10 0 0 1 20 0Z",
      fill: "var(--s-roof)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "80",
      y: "18",
      width: "16",
      height: "40",
      rx: "2",
      fill: "var(--s-mid)"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80 34H96",
      stroke: "#fff",
      strokeWidth: "2"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M328 400V360a18 18 0 0 1 36 0V400Z",
      fill: "var(--pcs-ink)"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "357",
      cy: "376",
      r: "2.4",
      fill: "#fff"
    })), /*#__PURE__*/React.createElement("g", {
      className: "ps-dots"
    }, HMO.map((d, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: d
    }))), /*#__PURE__*/React.createElement("g", {
      className: "ps-lines"
    }, HMO.map((d, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: d,
      pathLength: "1",
      style: {
        "--i": i
      }
    }))));
  }
  function Person({
    x,
    s = 1,
    c
  }) {
    return /*#__PURE__*/React.createElement("g", {
      transform: "translate(" + x + " 430) scale(" + s + ")"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "0",
      cy: "-76",
      r: "12",
      fill: "#B9805C"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M-13 -76a13 13 0 0 1 26 0c-6-5-18-6-26 0Z",
      fill: "var(--pcs-ink)"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M-17 -8V-44a17 17 0 0 1 34 0V-8a4 4 0 0 1-4 4H-13a4 4 0 0 1-4-4Z",
      fill: c
    }), /*#__PURE__*/React.createElement("path", {
      d: "M-7 -6V6M7 -6V6",
      stroke: "var(--pcs-ink)",
      strokeWidth: "8",
      strokeLinecap: "round"
    }));
  }
  const PROPS = {
    call: ({
      green,
      name
    }) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M44 66H150a18 18 0 0 1 18 18V122a18 18 0 0 1-18 18H138L150 166 112 140H44a18 18 0 0 1-18-18V84a18 18 0 0 1 18-18Z",
      fill: "var(--s-c)"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: PHONE,
      x: "46",
      y: "85",
      s: "1.5",
      stroke: "#fff"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "96",
      y: "90",
      width: "54",
      height: "7",
      rx: "3.5",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "96",
      y: "106",
      width: "36",
      height: "7",
      rx: "3.5",
      fill: "#fff",
      opacity: ".55"
    }), /*#__PURE__*/React.createElement("g", {
      className: "st-pop",
      style: {
        "--d2": ".45s"
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M450 40H556a18 18 0 0 1 18 18V96a18 18 0 0 1-18 18H488L450 140 462 114H450a18 18 0 0 1-18-18V58a18 18 0 0 1 18-18Z",
      fill: "#fff",
      className: "ps-lift"
    }), green ? /*#__PURE__*/React.createElement(Ico, {
      d: name === "critical-illness" ? HEART : SHIELD,
      x: "448",
      y: "60",
      s: "1.45",
      stroke: "var(--s-c)",
      w: "2"
    }) : /*#__PURE__*/React.createElement("text", {
      x: "466",
      y: "89",
      className: "ps-pound"
    }, "£"), /*#__PURE__*/React.createElement("rect", {
      x: "494",
      y: "64",
      width: "58",
      height: "7",
      rx: "3.5",
      fill: "var(--s-mid)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "494",
      y: "80",
      width: "40",
      height: "7",
      rx: "3.5",
      fill: "var(--s-rule)"
    }))),
    /* five lenders (or insurers) laid out; one is picked */
    market: ({
      green
    }) => [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("g", {
      key: i,
      className: "st-card" + (i === 1 ? " st-pick" : ""),
      style: {
        "--i": i,
        "--x": (2 - i) * 104 + "px"
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: 50 + i * 104,
      y: "18",
      width: "84",
      height: "80",
      rx: "12",
      fill: "#fff",
      className: "ps-lift"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: green ? SHIELD : BANK,
      x: 76 + i * 104,
      y: "30",
      s: "1.35",
      stroke: "var(--s-c)",
      w: "1.9"
    }), /*#__PURE__*/React.createElement("rect", {
      x: 66 + i * 104,
      y: "74",
      width: "52",
      height: "5",
      rx: "2.5",
      fill: "var(--s-mid)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: 74 + i * 104,
      y: "84",
      width: "36",
      height: "5",
      rx: "2.5",
      fill: "var(--s-rule)"
    }), i === 1 && /*#__PURE__*/React.createElement("g", {
      className: "st-pop",
      style: {
        "--d2": "1.15s"
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "236",
      cy: "22",
      r: "15",
      fill: "var(--s-c)",
      stroke: "#fff",
      strokeWidth: "3"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "226",
      y: "13",
      s: ".8",
      stroke: "#fff",
      w: "3.2"
    })))),
    form: () => /*#__PURE__*/React.createElement(Sheet, {
      cls: "is-open"
    }, [82, 122, 162].map((y, i) => /*#__PURE__*/React.createElement("g", {
      key: y
    }, /*#__PURE__*/React.createElement("rect", {
      x: "44",
      y: y,
      width: "26",
      height: "26",
      rx: "7",
      fill: "var(--s-paper)"
    }), /*#__PURE__*/React.createElement("g", {
      className: "st-pop",
      style: {
        "--d2": .6 + i * .16 + "s"
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: "44",
      y: y,
      width: "26",
      height: "26",
      rx: "7",
      fill: "var(--s-c)"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "48",
      y: y + 4,
      s: ".75",
      stroke: "#fff",
      w: "3.4"
    })), /*#__PURE__*/React.createElement(Rule, {
      x: 82,
      y: y + 4,
      w: [58, 48, 54][i]
    }), /*#__PURE__*/React.createElement(Rule, {
      x: 82,
      y: y + 17,
      w: [40, 56, 34][i]
    })))),
    post: ({
      green
    }) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      className: "st-route",
      d: "M172 104Q310 -34 462 108",
      pathLength: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "510",
      cy: "136",
      r: "44",
      fill: "#fff",
      className: "ps-lift"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: green ? SHIELD : BANK,
      x: "483",
      y: "108",
      s: "2.25",
      stroke: "var(--s-c)",
      w: "1.7"
    }), /*#__PURE__*/React.createElement("g", {
      className: "st-env"
    }, /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "150",
      y: "82",
      width: "46",
      height: "32",
      rx: "5",
      fill: "#fff",
      stroke: "var(--s-c)",
      strokeWidth: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M153 86 173 101 193 86",
      fill: "none",
      stroke: "var(--s-c)",
      strokeWidth: "3",
      strokeLinejoin: "round"
    })))),
    deal: () => /*#__PURE__*/React.createElement(Sheet, {
      cls: "is-open"
    }, /*#__PURE__*/React.createElement("text", {
      x: "44",
      y: "100",
      className: "ps-big"
    }, "Deal"), /*#__PURE__*/React.createElement(Rule, {
      y: 118
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 134,
      w: 84
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 150,
      w: 50
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 166,
      w: 40
    }), /*#__PURE__*/React.createElement(Seal, null)),
    policy: () => /*#__PURE__*/React.createElement(Sheet, {
      cls: "is-open"
    }, /*#__PURE__*/React.createElement("text", {
      x: "44",
      y: "100",
      className: "ps-big"
    }, "Cover"), /*#__PURE__*/React.createElement(Rule, {
      y: 118
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 134,
      w: 84
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 150,
      w: 50
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 166,
      w: 40
    }), /*#__PURE__*/React.createElement(Seal, null)),
    trust: () => /*#__PURE__*/React.createElement(Sheet, {
      cls: "is-open"
    }, /*#__PURE__*/React.createElement("text", {
      x: "44",
      y: "100",
      className: "ps-big"
    }, "Trust"), /*#__PURE__*/React.createElement(Rule, {
      y: 118
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 134,
      w: 84
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 150,
      w: 50
    }), /*#__PURE__*/React.createElement(Rule, {
      y: 166,
      w: 40
    }), /*#__PURE__*/React.createElement(Seal, null)),
    cal: () => /*#__PURE__*/React.createElement(Calendar, {
      x: 448,
      y: 64
    }),
    calL: () => /*#__PURE__*/React.createElement(Calendar, {
      x: 30,
      y: 64
    }),
    keys: () => /*#__PURE__*/React.createElement("g", {
      className: "st-swing"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "506",
      cy: "60",
      r: "20",
      fill: "none",
      stroke: "#A9B9E6",
      strokeWidth: "5"
    }), /*#__PURE__*/React.createElement("g", {
      transform: "rotate(12 506 80)"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "506",
      cy: "102",
      r: "22",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "11"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M506 124V196M506 168H524M506 186H520",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "11",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })), /*#__PURE__*/React.createElement("g", {
      transform: "rotate(-26 506 80)"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M506 80V104",
      stroke: "#A9B9E6",
      strokeWidth: "4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M484 122 506 102 528 122V152a5 5 0 0 1-5 5H489a5 5 0 0 1-5-5Z",
      fill: "#6F8CF0"
    }))),
    /* the current deal, gone over with a magnifying glass */
    rate: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("g", {
      className: "ps-lift"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M30 92 66 58H158a10 10 0 0 1 10 10V164a10 10 0 0 1-10 10H66L30 140Z",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "58",
      cy: "116",
      r: "8",
      fill: "var(--s-sky2)"
    })), /*#__PURE__*/React.createElement("text", {
      x: "114",
      y: "134",
      className: "ps-big st-pc"
    }, "%"), /*#__PURE__*/React.createElement("g", {
      className: "st-lens"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "150",
      cy: "150",
      r: "27",
      fill: "var(--s-c)",
      fillOpacity: ".1",
      stroke: "var(--s-c)",
      strokeWidth: "7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M170 170 190 190",
      stroke: "var(--s-c)",
      strokeWidth: "11",
      strokeLinecap: "round"
    }))),
    /* rent on one side, the property on the other */
    scales: () => /*#__PURE__*/React.createElement("g", {
      className: "ps-lift"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M506 66V196M474 198H538",
      stroke: "var(--s-c)",
      strokeWidth: "8",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "506",
      cy: "60",
      r: "8",
      fill: "var(--s-c)"
    }), /*#__PURE__*/React.createElement("g", {
      className: "st-beam"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M438 74H574",
      stroke: "var(--s-c)",
      strokeWidth: "7",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M444 74 426 122M444 74 462 122M568 74 550 122M568 74 586 122",
      stroke: "var(--s-mid)",
      strokeWidth: "2.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M420 122H468a24 18 0 0 1-48 0ZM544 122H592a24 18 0 0 1-48 0Z",
      fill: "var(--s-c)"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M428 122V102L444 88 460 102V122Z",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "439",
      y: "106",
      width: "10",
      height: "16",
      fill: "var(--s-mid)"
    }), [0, 1, 2].map(i => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: "553",
      y: 113 - i * 9,
      width: "30",
      height: "8",
      rx: "4",
      fill: i % 2 ? "#fff" : "var(--s-mid)"
    })))),
    board: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "128",
      y: "306",
      width: "8",
      height: "104",
      rx: "2",
      className: "ps-post"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "78",
      y: "304",
      width: "108",
      height: "62",
      rx: "6",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("text", {
      x: "132",
      y: "345",
      className: "st-board"
    }, "To let")),
    shield: () => /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: "510",
      cy: "136",
      r: "44",
      fill: "#fff",
      className: "ps-lift"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: SHIELD,
      x: "480",
      y: "106",
      s: "2.5",
      stroke: "var(--pcs-emerald)",
      fill: "var(--pcs-emerald)",
      w: "1"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "494",
      y: "119",
      s: "1.32",
      stroke: "#fff",
      w: "2.6"
    })),
    /* two or three years of accounts */
    years: () => /*#__PURE__*/React.createElement(Sheet, {
      cls: "is-open"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M44 182H140",
      stroke: "var(--s-mid)",
      strokeWidth: "3",
      strokeLinecap: "round"
    }), [[50, 44], [80, 66], [110, 88]].map((b, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      className: "st-grow",
      style: {
        "--d2": .45 + i * .16 + "s"
      },
      x: b[0],
      y: 180 - b[1],
      width: "22",
      height: b[1],
      rx: "4",
      fill: i === 2 ? "var(--s-c)" : "var(--s-mid)"
    }))),
    docs: () => [0, 1, 2].map(i => /*#__PURE__*/React.createElement("g", {
      key: i,
      className: "st-doc",
      style: {
        "--i": i,
        "--r": (i - 2) * 7 + "deg"
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: "32",
      y: "58",
      width: "116",
      height: "146",
      rx: "10",
      fill: "#fff",
      className: "ps-lift"
    }), i === 2 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Rule, {
      x: 48,
      y: 80,
      w: 84
    }), /*#__PURE__*/React.createElement(Rule, {
      x: 48,
      y: 98,
      w: 66
    }), /*#__PURE__*/React.createElement(Rule, {
      x: 48,
      y: 116,
      w: 78
    }), /*#__PURE__*/React.createElement(Rule, {
      x: 48,
      y: 134,
      w: 50
    }), /*#__PURE__*/React.createElement(Rule, {
      x: 48,
      y: 152,
      w: 42
    }), /*#__PURE__*/React.createElement(Seal, {
      x: 122,
      y: 176
    })))),
    passport: () => /*#__PURE__*/React.createElement("g", {
      className: "ps-lift"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "36",
      y: "48",
      width: "116",
      height: "156",
      rx: "12",
      fill: "var(--s-c)"
    }), /*#__PURE__*/React.createElement("g", {
      fill: "none",
      stroke: "#fff",
      strokeWidth: "3.5"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "94",
      cy: "112",
      r: "28"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M66 112H122M94 84c-18 18-18 38 0 56M94 84c18 18 18 38 0 56"
    })), /*#__PURE__*/React.createElement("rect", {
      x: "64",
      y: "164",
      width: "60",
      height: "7",
      rx: "3.5",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "76",
      y: "180",
      width: "36",
      height: "6",
      rx: "3",
      fill: "#fff",
      opacity: ".55"
    }), /*#__PURE__*/React.createElement("g", {
      className: "st-pop",
      style: {
        "--d2": ".7s"
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "152",
      cy: "190",
      r: "22",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "139",
      y: "178",
      s: "1.1",
      stroke: "var(--s-c)",
      w: "3"
    }))),
    family: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Person, {
      x: 226,
      c: "var(--pcs-emerald-press)"
    }), /*#__PURE__*/React.createElement(Person, {
      x: 268,
      c: "#F0B429",
      s: ".95"
    }), /*#__PURE__*/React.createElement(Person, {
      x: 303,
      c: "#fff",
      s: ".62"
    })),
    /* what they have, what they need, and the gap between */
    gap: () => /*#__PURE__*/React.createElement(Sheet, {
      cls: "is-open"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M44 184H140",
      stroke: "var(--s-mid)",
      strokeWidth: "3",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "52",
      y: "146",
      width: "32",
      height: "36",
      rx: "4",
      fill: "var(--s-mid)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "100",
      y: "146",
      width: "32",
      height: "36",
      rx: "4",
      fill: "var(--s-mid)"
    }), /*#__PURE__*/React.createElement("rect", {
      className: "st-grow",
      style: {
        "--d2": ".7s"
      },
      x: "100",
      y: "80",
      width: "32",
      height: "62",
      rx: "4",
      fill: "var(--s-c)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "98",
      y: "78",
      width: "36",
      height: "66",
      rx: "6",
      fill: "none",
      stroke: "var(--s-c)",
      strokeWidth: "2.5",
      strokeDasharray: "5 5"
    })),
    /* eight months of pay: some arrive, some stop, then cover fills them in */
    income: () => /*#__PURE__*/React.createElement(Sheet, {
      cls: "is-open"
    }, Array.from({
      length: 9
    }, (_, i) => {
      const x = 58 + i % 3 * 34,
        y = 92 + Math.floor(i / 3) * 38;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("circle", {
        cx: x,
        cy: y,
        r: "13",
        fill: "none",
        stroke: "var(--s-mid)",
        strokeWidth: "2.5",
        strokeDasharray: "4 4"
      }), /*#__PURE__*/React.createElement("g", {
        className: i < 3 ? "st-pop" : "st-late",
        style: {
          "--d2": (i < 3 ? .4 + i * .14 : .5 + (i - 3) * .12) + "s"
        }
      }, /*#__PURE__*/React.createElement("circle", {
        cx: x,
        cy: y,
        r: "14",
        fill: "var(--s-c)"
      }), /*#__PURE__*/React.createElement("text", {
        x: x,
        y: y + 6,
        className: "st-coin"
      }, "£")));
    })),
    /* the sofa, the television, the bike */
    /* (the outline above leaves the house itself clear, so the windows stay warm) */
    things: () => /*#__PURE__*/React.createElement(Sheet, {
      cls: "is-open"
    }, /*#__PURE__*/React.createElement("g", {
      transform: "translate(40 74)",
      fill: "none",
      stroke: "var(--pcs-ink)",
      strokeWidth: "3",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M4 20V12a6 6 0 0 1 6-6H34a6 6 0 0 1 6 6V20M0 20a4 4 0 0 1 8 0V25H36V20a4 4 0 0 1 8 0V32H0Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2 50H42V74H2ZM16 82H28"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "10",
      cy: "116",
      r: "9"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "36",
      cy: "116",
      r: "9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 116 18 102H31L36 116M22 116 18 102M22 116 31 102M16 99H21"
    })), [80, 122, 164].map((y, i) => /*#__PURE__*/React.createElement("g", {
      key: y
    }, /*#__PURE__*/React.createElement("rect", {
      x: "106",
      y: y,
      width: "28",
      height: "28",
      rx: "8",
      fill: "var(--s-paper)"
    }), /*#__PURE__*/React.createElement("g", {
      className: "st-late",
      style: {
        "--d2": .5 + i * .16 + "s"
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: "106",
      y: y,
      width: "28",
      height: "28",
      rx: "8",
      fill: "var(--s-c)"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "110",
      y: y + 4,
      s: ".83",
      stroke: "#fff",
      w: "3.2"
    }))))),
    cover: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      className: "st-dome",
      fillRule: "evenodd",
      d: "M166 400V262A134 190 0 0 1 434 262V400ZM200 400V222H184L300 112 350 159V98H374V182L416 222H400V400Z"
    }), /*#__PURE__*/React.createElement("path", {
      className: "st-arc",
      d: "M166 400V262A134 190 0 0 1 434 262V400",
      pathLength: "1"
    }))
  };
  function Calendar({
    x,
    y
  }) {
    return /*#__PURE__*/React.createElement("g", {
      transform: "translate(" + x + " " + y + ")"
    }, /*#__PURE__*/React.createElement("rect", {
      width: "118",
      height: "112",
      rx: "14",
      fill: "#fff",
      className: "ps-lift"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M0 34V14A14 14 0 0 1 14 0H104a14 14 0 0 1 14 14V34Z",
      fill: "var(--s-c)"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M34 -8V12M84 -8V12",
      stroke: "var(--s-mid)",
      strokeWidth: "7",
      strokeLinecap: "round"
    }), Array.from({
      length: 12
    }, (_, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: 16 + i % 4 * 24,
      y: 46 + Math.floor(i / 4) * 21,
      width: "14",
      height: "12",
      rx: "3",
      fill: "var(--s-rule)"
    })), /*#__PURE__*/React.createElement("g", {
      className: "st-pop",
      style: {
        "--d2": ".8s"
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "71",
      cy: "73",
      r: "19",
      fill: "var(--s-c)"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "60",
      y: "63",
      s: ".9",
      stroke: "#fff",
      w: "3"
    })));
  }

  /* cover sits behind the family but in front of the house */
  const ORDER = ["cover", "board", "family", "post", "market", "call", "rate", "scales", "years", "docs", "passport", "gap", "income", "things", "form", "deal", "policy", "trust", "shield", "cal", "calL", "keys"];
  K.Story = function Story({
    name,
    stage
  }) {
    const story = STORIES[name],
      now = story[Math.min(story.length, stage) - 1],
      green = !!GREEN[name];
    const used = ORDER.filter(k => story.some(s => s.indexOf(k) > 0));
    return /*#__PURE__*/React.createElement("div", {
      className: "ps-scene st-scene " + LOOK[now[0]] + (green ? " is-green" : "") + (now.indexOf("full") > 0 ? " is-full" : ""),
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 600 460",
      focusable: "false"
    }, /*#__PURE__*/React.createElement(World, {
      bare: name === "hmo"
    }), name === "hmo" && /*#__PURE__*/React.createElement(SharedHouse, null), used.map(k => {
      const P = PROPS[k];
      return /*#__PURE__*/React.createElement("g", {
        key: k,
        className: "st st-" + k + (now.indexOf(k) > 0 ? " is-on" : "")
      }, /*#__PURE__*/React.createElement(P, {
        green: green,
        name: name
      }));
    })));
  };
  K.Story.names = Object.keys(STORIES);
  K.storyStages = n => STORIES[n].length;
})();

/* ==== Part 3. Movement for the whole site.
   Each section is wrapped in <Mv name="...">, which marks its moving parts and
   tells them when they come into view. The look lives in motion.css. Nothing
   is hidden unless this file is running, nothing loops, the page scrolls as
   normal, and reduced motion shows everything finished. */
(function () {
  const K = window.PCSKit,
    W = window.PCSHome;
  const {
    Ico,
    TICK
  } = K.pic;
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = v => Math.min(1, Math.max(0, v));

  /* On a slow connection the hero skips its entrance, so the photo and headline
     show at once. This runs in the head, before the page is first drawn. */
  if (performance.now() > 1200) document.documentElement.classList.add("mv-slow");

  /* Parts that arrive together follow one another, 80ms apart. */
  const io = new IntersectionObserver(es => {
    let k = 0;
    es.forEach(e => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      e.target.style.setProperty("--d", Math.min(k++, 9) * 80 + "ms");
      e.target.setAttribute("data-seen", "");
      io.unobserve(e.target);
    });
  }, {
    rootMargin: "0px 0px -14% 0px",
    threshold: 0.01
  });
  const CARDS = ".pcs-grid-1 > *, .pcs-grid-2 > *, .pcs-grid-3 > *, .pcs-grid-4 > *";
  const PHOTOS = ".pcs-img-zoom, .pcs-team-photo, .pcs-founder > div:first-child > div, .ev-photo";
  const draw = n => n.querySelectorAll("svg").forEach(s => {
    if (s.closest(".pcs-link-row, .pcs-btn, .pcs-ltv") || s.querySelectorAll("path").length !== 1) return;
    s.setAttribute("data-draw", "");
    s.firstChild.setAttribute("pathLength", "1");
  });
  const street = n => {
    if (!n.querySelector(".cl-street")) n.insertAdjacentHTML("beforeend", STREET);
  };
  const PARTS = {
    trust: [[".pcs-trust-strip > span", draw]],
    icons: [[CARDS, draw]],
    cards: [[CARDS, draw]],
    ticks: [[CARDS, draw]],
    list: [["ul > li", draw]],
    compare: [["tr"]],
    deal: [[".pcs-grid-3, .pcs-reviews-row"]],
    photo: [[PHOTOS], [".pcs-edu-list > div, .ev-photo ~ div span", draw]],
    close: [[".pcs-spotlight", street]],
    count: [[".pcs-grid-3 > *"]],
    tracks: [["ol > li"]],
    contact: [[".pcs-cta-grid > div:nth-child(2) > div", draw]],
    blog: [[".pcs-bcard"]],
    ltv: [[".pcs-calc-grid > div:nth-child(2) > div"]]
  };
  /* Pages arrive pre-rendered, so the hero is already playing its entrance when
     React rebuilds it. Note when it began, so the rebuilt hero carries on from
     the same moment instead of opening a second time (see --t0 in motion.css). */
  const HERO = /^(win-first|win-settle|mv-title|mv-rise|mv-pop)$/;
  const heroStart = () => {
    const old = document.querySelector("#root [data-mv=top]");
    if (!old || !old.getAnimations) return null;
    const run = old.getAnimations({
      subtree: true
    }).filter(x => HERO.test(x.animationName));
    if (!run.length) return -Infinity; // already finished
    return run[0].startTime; // null if it has not begun
  };
  function Mv({
    name,
    children
  }) {
    const ref = React.useRef(null);
    const [began] = React.useState(() => name === "top" ? heroStart() : null);
    React.useLayoutEffect(() => {
      if (began === null || !ref.current) return;
      const age = Math.min(9000, document.timeline.currentTime - began);
      ref.current.style.setProperty("--t0", -Math.round(age) + "ms");
    }, []);
    React.useLayoutEffect(() => {
      const el = ref.current,
        parts = PARTS[name];
      if (!el || !parts) return;
      const scan = () => parts.forEach(([sel, prep]) => el.querySelectorAll(sel).forEach(n => {
        if (n._mv) return;
        n._mv = true;
        n.setAttribute("data-part", "");
        if (prep) prep(n);
        /* Someone who scrolled before the page finished loading keeps what they can see. */
        if (window.scrollY > 40 && n.getBoundingClientRect().top < window.innerHeight) n.setAttribute("data-seen", "");else io.observe(n);
      }));
      scan();
      const mo = new MutationObserver(scan);
      mo.observe(el, {
        childList: true,
        subtree: true
      });
      return () => mo.disconnect();
    }, []);
    return /*#__PURE__*/React.createElement("div", {
      ref: ref,
      "data-mv": name
    }, children);
  }
  K.Mv = Mv;
  const wrap = (on, key, name) => {
    const C = on[key];
    if (!C) return;
    on[key] = p => /*#__PURE__*/React.createElement(Mv, {
      name: name
    }, /*#__PURE__*/React.createElement(C, p));
  };

  /* A scroll listener that runs once a frame and tidies up after itself */
  function useScroll(fn, deps) {
    React.useEffect(() => {
      let q = false;
      const run = () => {
        q = false;
        fn();
      };
      const on = () => {
        if (!q) {
          q = true;
          requestAnimationFrame(run);
        }
      };
      run();
      window.addEventListener("scroll", on, {
        passive: true
      });
      window.addEventListener("resize", on);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(on);
      return () => {
        window.removeEventListener("scroll", on);
        window.removeEventListener("resize", on);
      };
    }, deps || []);
  }

  /* ---- 11. the closing band: a street whose lights come on ---- */
  const STREET = (() => {
    const w = [84, 66, 92, 72, 88, 62, 98, 74, 80, 68, 94, 70, 86, 64, 90, 76],
      h = [40, 32, 46, 36, 42, 30, 48, 35, 41, 33, 45, 34, 43, 31, 47, 37];
    let x = -20,
      out = "",
      k = 0;
    w.forEach((wd, i) => {
      const t = 72 - h[i],
        r = wd * .3;
      out += `<path class="cl-h" d="M${x} 72V${t}L${x + wd / 2} ${(t - r).toFixed(1)} ${x + wd} ${t}V72Z"/>`;
      [.2, .44, .68].forEach((f, j) => {
        if ((i + j) % 4 !== 3) out += `<rect class="cl-w" style="--i:${k++ * 7 % 23}" x="${(x + wd * f).toFixed(1)}" y="${t + 7}" width="10" height="12" rx="1.5"/>`;
      });
      x += wd + 4;
    });
    return `<svg class="cl-street" viewBox="0 0 1240 72" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${out}</svg>`;
  })();

  /* ---- 9. the mission line: words light as they are read ---- */
  const LINE = [["Knowledge is power, but", "rgba(255,255,255,.72)"], ["the application of knowledge is true power.", "#fff"]];
  K.MissionWords = function MissionWords({
    note
  }) {
    const ref = React.useRef(null);
    const words = LINE.flatMap(([t, c]) => t.split(" ").map(w => [w, c]));
    const [lit, setLit] = React.useState(still() ? words.length : 0);
    useScroll(() => {
      if (still() || !ref.current) return;
      const r = ref.current.getBoundingClientRect(),
        vh = window.innerHeight;
      setLit(Math.round(clamp((vh * .86 - r.top) / (vh * .36 + r.height * .5)) * words.length));
    });
    return /*#__PURE__*/React.createElement(Mv, {
      name: "words"
    }, /*#__PURE__*/React.createElement("section", {
      className: "reveal",
      style: {
        background: "var(--pcs-ink)",
        padding: "88px 28px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 900,
        margin: "0 auto",
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "700 12px var(--font-sans)",
        letterSpacing: ".14em",
        textTransform: "uppercase",
        color: "var(--pcs-gold)",
        marginBottom: 22
      }
    }, "Our mission"), /*#__PURE__*/React.createElement("blockquote", {
      style: {
        margin: 0
      }
    }, /*#__PURE__*/React.createElement("p", {
      ref: ref,
      style: {
        font: "800 clamp(26px, 4vw, 42px)/1.28 var(--font-display)",
        letterSpacing: "-.02em",
        margin: 0
      }
    }, words.map(([w, c], i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, i > 0 && " ", /*#__PURE__*/React.createElement("span", {
      className: "wd" + (i < lit ? " is-lit" : ""),
      style: {
        color: c
      }
    }, w))))), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "400 16px/1.7 var(--font-sans)",
        color: "rgba(255,255,255,.66)",
        margin: "26px auto 0",
        maxWidth: 640
      }
    }, note))));
  };

  /* ---- 14. past events glide in sideways as the page moves ---- */
  K.Glide = function Glide({
    children
  }) {
    const ref = React.useRef(null);
    useScroll(() => {
      const g = ref.current && ref.current.querySelector(".pcs-grid-4");
      if (!g) return;
      const r = ref.current.getBoundingClientRect(),
        vh = window.innerHeight;
      g.style.setProperty("--g", still() ? 0 : (1 - clamp((vh * .92 - r.top) / (vh * .62))).toFixed(3));
    });
    return /*#__PURE__*/React.createElement("div", {
      ref: ref,
      "data-mv": "glide"
    }, children);
  };

  /* ---- 3. "Not sure where to start?": colour cards that hold still ---- */
  function Room({
    stage
  }) {
    const heads = [[70, 0], [150, 1], [232, 2], [316, 3], [398, 4], [478, 5]],
      front = [[30, 1], [118, 3], [206, 5], [296, 0], [386, 2], [474, 4], [560, 1]];
    const hair = ["#0C1A3A", "#3A2A22", "#6B4632", "#1E1512", "#0C1A3A", "#4B352A"],
      top = ["#002AB1", "#0C1A3A", "#DB9F1F", "#5E73B4", "#0C1A3A", "#002AB1"];
    const Head = ([x, c], i, y, s, cls) => /*#__PURE__*/React.createElement("g", {
      key: i,
      className: cls,
      style: {
        "--i": i
      }
    }, /*#__PURE__*/React.createElement("g", {
      transform: "translate(" + x + " " + y + ") scale(" + s + ")"
    }, (i === 1 || i === 4) && /*#__PURE__*/React.createElement("path", {
      className: "rm-hand",
      d: "M30 46V-14",
      stroke: "#B9805C",
      strokeWidth: "13",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M-36 90V52a30 30 0 0 1 30-30H6a30 30 0 0 1 30 30V90Z",
      fill: top[c]
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "0",
      cy: "0",
      r: "24",
      fill: hair[c]
    })));
    return /*#__PURE__*/React.createElement("div", {
      className: "ps-scene rm rm-" + stage,
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 600 460",
      focusable: "false"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "-400",
      y: "330",
      width: "1400",
      height: "300",
      fill: "#EBD6A0"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "112",
      y: "46",
      width: "300",
      height: "196",
      rx: "12",
      fill: "#fff",
      stroke: "#0C1A3A",
      strokeWidth: "8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M262 242V330M206 332H318",
      stroke: "#0C1A3A",
      strokeWidth: "8",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("g", {
      transform: "translate(142 66)",
      fill: "none",
      stroke: "#002AB1",
      strokeWidth: "5",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, ["M16 146V64M104 146V64M4 70 60 16 116 70", "M30 84H50V106H30ZM70 84H90V106H70Z", "M48 146V122H72V146", "M0 146H122"].map((d, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      className: "rm-line",
      style: {
        "--i": i
      },
      d: d,
      pathLength: "1"
    }))), [82, 122, 162].map((y, i) => /*#__PURE__*/React.createElement("g", {
      key: y,
      className: "rm-point",
      style: {
        "--i": i
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "296",
      cy: y,
      r: "12",
      fill: "#DB9F1F"
    }), /*#__PURE__*/React.createElement(Ico, {
      d: TICK,
      x: "288",
      y: y - 8,
      s: ".66",
      stroke: "#0C1A3A",
      w: "4"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "318",
      y: y - 4,
      width: [70, 54, 64][i],
      height: "8",
      rx: "4",
      fill: "#0C1A3A",
      opacity: ".8"
    }))), /*#__PURE__*/React.createElement("g", {
      transform: "translate(494 338)"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M-22 0V-78a24 24 0 0 1 48 0V0Z",
      fill: "#002AB1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "2",
      cy: "-126",
      r: "19",
      fill: "#B9805C"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M-18 -128a20 20 0 0 1 40 0c-9-8-28-9-40 0Z",
      fill: "#0C1A3A"
    }), /*#__PURE__*/React.createElement("path", {
      className: "rm-arm",
      d: "M-14 -76-62 -112",
      stroke: "#002AB1",
      strokeWidth: "15",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M-10 -2V26M14 -2V26",
      stroke: "#0C1A3A",
      strokeWidth: "13",
      strokeLinecap: "round"
    })), heads.map((p, i) => Head(p, i, 372, .82, "rm-seat rm-back")), front.map((p, i) => Head(p, i, 424, 1, "rm-seat rm-front"))));
  }
  if (W.AREAS) W.StartingPoint = function StartDeck() {
    const {
      Icon
    } = window.PCSIcons;
    const areas = W.AREAS,
      ref = React.useRef(null),
      n = [3, 4, 3];
    const [st, setSt] = React.useState([1, 1, 1]);
    const marks = () => Array.from(ref.current.querySelectorAll(".sd-mark")),
      cards = () => Array.from(ref.current.querySelectorAll(".sd-card"));
    const geo = React.useRef({
      top: [],
      h: 0
    });
    useScroll(() => {
      if (!ref.current) return;
      const vh = window.innerHeight,
        c = cards(),
        m = marks(),
        calm = still();
      c.forEach(x => {
        x.style.minHeight = "";
      });
      const h = Math.max.apply(null, c.map(x => x.offsetHeight));
      geo.current = {
        h,
        top: c.map((_, i) => Math.round(Math.min((window.innerWidth <= 920 ? 62 : 90) + i * 10, vh - h - 14)))
      };
      const hold = parseFloat(getComputedStyle(c[0]).marginBottom) || 0,
        y = m.map(x => x.getBoundingClientRect().top);
      setSt(old => {
        const next = c.map((x, i) => calm ? n[i] : Math.min(n[i], Math.max(1, 1 + Math.floor((geo.current.top[i] - y[i] + vh * .3) / (vh * .3 + hold * .55) * n[i]))));
        return next.join() === old.join() ? old : next;
      });
      c.forEach((x, i) => {
        x.style.minHeight = h + "px";
        x.style.top = geo.current.top[i] + "px";
        x.style.setProperty("--cov", i < c.length - 1 && !calm ? clamp(1 - (y[i + 1] - geo.current.top[i + 1]) / h).toFixed(3) : 0);
      });
    });
    /* Tabbing back to a card that is covered brings that card to the front. */
    const onFocus = i => e => {
      if (!e.target.matches(":focus-visible") || parseFloat(cards()[i].style.getPropertyValue("--cov")) < .25) return;
      window.scrollBy(0, marks()[i].getBoundingClientRect().top - geo.current.top[i]);
    };
    const pics = [/*#__PURE__*/React.createElement(K.Story, {
      name: "mortgages",
      stage: st[0]
    }), /*#__PURE__*/React.createElement(K.Story, {
      name: "protection",
      stage: st[1]
    }), /*#__PURE__*/React.createElement(Room, {
      stage: st[2]
    })];
    return /*#__PURE__*/React.createElement("div", {
      "data-mv": "deck"
    }, /*#__PURE__*/React.createElement("section", {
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
      ref: ref,
      className: "sd"
    }, areas.map((a, i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: a.title
    }, /*#__PURE__*/React.createElement("i", {
      className: "sd-mark",
      "aria-hidden": "true"
    }), /*#__PURE__*/React.createElement("div", {
      className: "sd-card sd-" + i,
      onFocus: onFocus(i)
    }, /*#__PURE__*/React.createElement("div", {
      className: "sd-copy"
    }, /*#__PURE__*/React.createElement("h3", null, a.title), /*#__PURE__*/React.createElement("p", null, a.body), /*#__PURE__*/React.createElement("ul", null, a.links.map(([t, h]) => /*#__PURE__*/React.createElement("li", {
      key: h
    }, /*#__PURE__*/React.createElement("a", {
      href: h
    }, t, " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 16
    }))))), /*#__PURE__*/React.createElement("a", {
      href: a.cta[1],
      className: "sd-all"
    }, a.cta[0], " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 17
    }))), /*#__PURE__*/React.createElement("div", {
      className: "sd-pic"
    }, pics[i]))))))));
  };

  /* ---- 4. client reviews as a pile you flick through ---- */
  K.ReviewDeck = function ReviewDeck({
    reviews,
    Card,
    G,
    label,
    url
  }) {
    const {
      Icon
    } = window.PCSIcons;
    const n = reviews.length,
      [at, setAt] = React.useState(0),
      drag = React.useRef(null),
      pile = React.useRef(null);
    const go = d => setAt(v => (v + d + n) % n);
    const down = e => {
      if (e.pointerType !== "mouse" && !e.target.closest("button, a")) drag.current = {
        x: e.clientX,
        id: e.pointerId,
        dx: 0
      };
    };
    const move = e => {
      const d = drag.current;
      if (!d || e.pointerId !== d.id) return;
      d.dx = e.clientX - d.x;
      if (Math.abs(d.dx) > 8) {
        pile.current.classList.add("is-held");
        pile.current.style.setProperty("--dx", d.dx + "px");
      }
    };
    const up = () => {
      const d = drag.current;
      drag.current = null;
      if (!d) return;
      pile.current.classList.remove("is-held");
      pile.current.style.setProperty("--dx", "0px");
      if (d.dx < -56) go(1);else if (d.dx > 56) go(-1);
    };
    return /*#__PURE__*/React.createElement("div", {
      "data-mv": "flick"
    }, /*#__PURE__*/React.createElement("section", {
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
      href: url,
      target: "_blank",
      rel: "noopener",
      "aria-label": label + ", opens our Google profile in a new tab",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        minHeight: 44,
        font: "600 14px var(--font-sans)",
        color: "var(--text-muted)",
        textDecoration: "underline",
        textDecorationColor: "var(--border-default)",
        textUnderlineOffset: 4
      }
    }, /*#__PURE__*/React.createElement(G, null), " ", label)), /*#__PURE__*/React.createElement("div", {
      className: "rd",
      role: "group",
      "aria-roledescription": "carousel",
      "aria-label": "What clients say",
      onKeyDown: e => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-label": "Previous reviews",
      className: "pcs-rev-arrow rd-prev",
      onClick: () => go(-1)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronRight",
      size: 22,
      style: {
        transform: "rotate(180deg)"
      }
    })), /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-label": "Next reviews",
      className: "pcs-rev-arrow rd-next",
      onClick: () => go(1)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronRight",
      size: 22
    })), /*#__PURE__*/React.createElement("div", {
      className: "rd-pile",
      ref: pile,
      "aria-live": "polite",
      onPointerDown: down,
      onPointerMove: move,
      onPointerUp: up,
      onPointerCancel: up
    }, reviews.map((r, i) => {
      /* Every review stays in the page for search engines; those deep in the pile are not drawn. */
      const off = ((i - at) % n + n) % n,
        o = off === n - 1 ? "gone" : off > 3 ? "deep" : off;
      return /*#__PURE__*/React.createElement("div", {
        key: o === "deep" ? "d" + i : i,
        className: "rd-card",
        "data-o": o,
        "aria-hidden": off ? "true" : undefined,
        inert: off ? "" : undefined
      }, /*#__PURE__*/React.createElement(Card, {
        r: r
      }));
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 26
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: url,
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
    }, "Reviews describe individual clients' experiences. Mortgage availability and outcomes depend on personal circumstances, lender criteria and status."))));
  };

  /* ---- 2. homepage steps, with the same picture as the mortgages page ---- */
  K.homeSteps = steps => {
    const {
        Button
      } = window.PCSDesignSystem_269f6d,
      {
        Icon
      } = window.PCSIcons;
    return /*#__PURE__*/React.createElement(K.StepScene, {
      story: "mortgages",
      steps: steps,
      pad: "88px 28px",
      head: /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 640,
          marginBottom: 50
        }
      }, /*#__PURE__*/React.createElement("h2", {
        className: "pcs-h2",
        style: {
          margin: 0
        }
      }, "Three steps, start to finish")),
      cta: /*#__PURE__*/React.createElement(Button, {
        size: "lg",
        href: "get-started?need=home",
        rightIcon: /*#__PURE__*/React.createElement(Icon, {
          name: "arrowRight",
          size: 18
        })
      }, "Get Started")
    });
  };

  /* ---- 12. the enquiry form builds a house as it is answered ---- */
  K.BuildHouse = function BuildHouse({
    at,
    sent,
    green
  }) {
    const n = sent ? 6 : Math.round(clamp(at) * 5);
    let c = "bh";
    for (let i = 1; i <= n; i++) c += " b" + i;
    return /*#__PURE__*/React.createElement("div", {
      "data-mv": "build",
      className: c + (green ? " is-green" : ""),
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "150 84 300 320",
      focusable: "false"
    }, /*#__PURE__*/React.createElement("path", {
      className: "bh-plan",
      d: "M200 400V214L300 122 400 214V400M184 222 300 114 416 222M222 234H268V288H222ZM332 234H378V288H332ZM214 326H292V384H214ZM326 400V344a22 22 0 0 1 44 0V400"
    }), /*#__PURE__*/React.createElement("g", {
      className: "bh-chim"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "350",
      y: "104",
      width: "24",
      height: "84",
      fill: "var(--s-mid)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "346",
      y: "98",
      width: "32",
      height: "9",
      rx: "2",
      fill: "var(--s-roof)"
    })), /*#__PURE__*/React.createElement("polygon", {
      className: "bh-wall",
      points: "200,400 200,214 300,122 400,214 400,400",
      fill: "var(--s-paper)"
    }), /*#__PURE__*/React.createElement("g", {
      className: "bh-roof"
    }, /*#__PURE__*/React.createElement("polyline", {
      points: "184,222 300,114 416,222",
      fill: "none",
      stroke: "var(--s-roof)",
      strokeWidth: "17",
      strokeLinejoin: "round",
      strokeLinecap: "round"
    })), /*#__PURE__*/React.createElement("g", {
      className: "bh-win"
    }, [222, 332].map(x => /*#__PURE__*/React.createElement("g", {
      key: x
    }, /*#__PURE__*/React.createElement("rect", {
      className: "bh-glass",
      x: x,
      y: "234",
      width: "46",
      height: "54",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M" + x + " 261H" + (x + 46) + "M" + (x + 23) + " 234V288",
      stroke: "#fff",
      strokeWidth: "4"
    })))), /*#__PURE__*/React.createElement("g", {
      className: "bh-bay"
    }, /*#__PURE__*/React.createElement("polygon", {
      points: "206,326 218,311 288,311 300,326",
      fill: "var(--s-roof)"
    }), [[218, 17], [240, 26], [271, 17]].map(p => /*#__PURE__*/React.createElement("rect", {
      key: p[0],
      className: "bh-glass",
      x: p[0],
      y: "332",
      width: p[1],
      height: "46"
    }))), /*#__PURE__*/React.createElement("g", {
      className: "bh-door"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M326 400V344a22 22 0 0 1 44 0V400Z",
      fill: "#FFE4A3"
    }), /*#__PURE__*/React.createElement("path", {
      className: "bh-leaf",
      d: "M326 400V344a22 22 0 0 1 44 0V400Z",
      fill: "var(--pcs-ink)"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M156 402H444",
      stroke: "var(--s-mid)",
      strokeWidth: "5",
      strokeLinecap: "round"
    })));
  };

  /* ---- 13. the calculator's house fills to the loan to value ---- */
  K.LtvHouse = function LtvHouse({
    ltv
  }) {
    return /*#__PURE__*/React.createElement("svg", {
      className: "pcs-ltv",
      viewBox: "0 0 120 116",
      width: "96",
      height: "93",
      "aria-hidden": "true",
      focusable: "false"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("clipPath", {
      id: "ltv-h"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M16 112V48L60 8 104 48V112Z"
    }))), /*#__PURE__*/React.createElement("g", {
      clipPath: "url(#ltv-h)"
    }, /*#__PURE__*/React.createElement("rect", {
      width: "120",
      height: "116",
      fill: "rgba(255,255,255,.08)"
    }), /*#__PURE__*/React.createElement("rect", {
      y: "8",
      width: "120",
      height: "104",
      fill: "#7BE0B4",
      style: {
        transform: "scaleY(" + clamp(ltv / 100) + ")",
        transformOrigin: "0 112px"
      }
    })), /*#__PURE__*/React.createElement("path", {
      d: "M16 112V48L60 8 104 48V112Z",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "4",
      strokeLinejoin: "round"
    }));
  };

  /* ---- hang the movements on the shared sections ---- */
  wrap(K, "PageHero", "top");
  wrap(W, "Hero", "top");
  wrap(K, "TrustStrip", "trust");
  wrap(K, "StepScene", "steps");
  wrap(K, "IconCards", "icons");
  wrap(K, "ServiceCards", "cards");
  wrap(K, "Checklist", "ticks");
  wrap(K, "ListBlock", "list");
  wrap(K, "Compare", "compare");
  wrap(K, "Reviews", "deal");
  wrap(W, "UpcomingEvents", "deal");
  wrap(K, "Split", "photo");
  wrap(W, "Education", "photo");
  wrap(W, "Numbers", "count");
  wrap(K, "CTABand", "close");
  wrap(W, "FinalCTA", "close");
})();