import { u as ge, r as w, j as e, H as M, s as nt, a as Pe, A as at, h as Qe, d as De, R as Ee, S as fe, b as rt, w as lt, c as ot, e as Re, f as Me, g as Ae, i as ct, k as Ie } from "./app.js?v=vehicle-speed-17";
const re = "/hmi-assets/apps-20261112/seat/", Be = /* @__PURE__ */ new WeakMap(), ht = [
  ["ventilation", "座椅通风"],
  ["heating", "座椅加热"],
  ["massage", "座椅按摩"],
  ["adjust", "座椅调节"]
], Oe = [
  { key: "frontRight", name: "副驾", x: 708, y: 326 },
  { key: "frontLeft", name: "主驾", x: 708, y: 700 },
  { key: "rearRight", name: "右后排", x: 1158, y: 346 },
  { key: "rearLeft", name: "左后排", x: 1158, y: 686 }
], dt = () => Object.fromEntries(Oe.map((s) => [s.key, { automatic: !1, level: 0 }]));
function pe({ name: s }) {
  return /* @__PURE__ */ e.jsx("img", { src: `${re}${s}.svg`, alt: "", draggable: "false" });
}
function cs({ settings: s, onClimate: t, onFeedback: i }) {
  const n = ge(`${re}background.png`, `${re}background-light.webp`), a = ge(`${re}seats-1724.png`, `${re}seats-light.webp`), [r, l] = w.useState(() => Be.get(s) || dt()), c = (o, x) => {
    l((f) => {
      const y = { ...f, [o.key]: { ...f[o.key], ...x } };
      return s && typeof s == "object" && Be.set(s, y), y;
    });
  }, h = (o) => {
    const x = !r[o.key].automatic;
    c(o, { automatic: x }), i == null || i(`${o.name}座椅自动通风${x ? "已开启" : "已关闭"}；当前为原型状态。`);
  }, d = (o) => {
    const x = (r[o.key].level + 1) % 4;
    c(o, { level: x, automatic: !1 }), i == null || i(`${o.name}座椅通风：${x ? `${x}档` : "关闭"}。`);
  }, m = (o) => i == null ? void 0 : i(`已选择${o}；该详细界面尚未接入，当前保留座椅通风页。`);
  return /* @__PURE__ */ e.jsxs("section", { className: "hmi-seat-app", "aria-label": "座椅", children: [
    /* @__PURE__ */ e.jsx(M, { className: "hmi-seat-background", src: n, alt: "", draggable: "false" }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-seat-artwork", role: "img", "aria-label": "原稿座舱座椅示意", children: /* @__PURE__ */ e.jsx(
      M,
      {
        src: a,
        candidates: a === Pe[0][0] ? Pe : void 0,
        sizes: nt,
        alt: "",
        draggable: "false",
        fetchPriority: "high"
      }
    ) }),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-seat-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ e.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: t, children: "空调" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-seat-ventilation", id: "hmi-seat-tab", onClick: () => i == null ? void 0 : i("当前为座椅通风界面。"), children: "座椅" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => m("香氛"), children: "香氛" })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-seat-menu", role: "group", "aria-label": "座椅功能", children: ht.map(([o, x], f) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        style: { top: 16 + f * 112 },
        "aria-pressed": o === "ventilation",
        onClick: () => o === "ventilation" ? i == null ? void 0 : i("可独立调节四个座椅的通风或自动通风。") : m(x),
        children: [
          /* @__PURE__ */ e.jsx("span", { className: "hmi-seat-menu-icon", children: /* @__PURE__ */ e.jsx(pe, { name: o }) }),
          /* @__PURE__ */ e.jsx("span", { className: "hmi-seat-menu-label", children: x })
        ]
      },
      o
    )) }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-seat-controls", id: "hmi-seat-ventilation", role: "tabpanel", "aria-labelledby": "hmi-seat-tab", children: Oe.map((o) => /* @__PURE__ */ e.jsxs("div", { className: "hmi-seat-control-pair", role: "group", "aria-label": `${o.name}座椅通风`, style: { left: o.x, top: o.y }, children: [
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-seat-auto", "aria-label": `${o.name}座椅自动通风`, "aria-pressed": r[o.key].automatic, onClick: () => h(o), children: /* @__PURE__ */ e.jsx(pe, { name: "auto" }) }),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "hmi-seat-level",
          "aria-label": `${o.name}座椅通风档位`,
          "aria-pressed": r[o.key].level > 0 && !r[o.key].automatic,
          "aria-description": r[o.key].automatic ? "自动模式，点击切换手动档位" : r[o.key].level ? `${r[o.key].level}档，点击切换下一档` : "关闭，点击开启1档",
          title: `${o.name}通风${r[o.key].automatic ? "：自动" : r[o.key].level ? `：${r[o.key].level}档` : "：关闭"}`,
          onClick: () => d(o),
          children: /* @__PURE__ */ e.jsx(pe, { name: `fan-${r[o.key].automatic ? 0 : r[o.key].level}` })
        }
      )
    ] }, o.key)) })
  ] });
}
const ee = "/hmi-assets/apps-20261112/climate/", We = [18, 109.5, 201, 292.25, 384], de = ({ name: s, className: t = "" }) => /* @__PURE__ */ e.jsx("img", { className: t, src: `${ee}${s}.svg`, alt: "", draggable: "false" });
function hs({ store: s, snapshot: t, onSeat: i, onFeedback: n }) {
  const a = ge(`${ee}background.png`, `${ee}background-light.webp`), r = ge(`${ee}overlay.svg`, `${ee}overlay-light.webp`), [l, c] = w.useState(!0), [h, d] = w.useState(3), [m, o] = w.useState({ left: !1, right: !1 }), [x, f] = w.useState(!1), [y, v] = w.useState(!1), [C, A] = w.useState(null), { values: u, session: $ } = t;
  w.useEffect(() => {
    C && $.temperature !== (C === "cool" ? 16 : 30) && A(null);
  }, [$.temperature, C]);
  const p = (b) => n == null ? void 0 : n(b), G = () => {
    c((b) => !b), p(`空调${l ? "已关闭" : "已开启"}；温度保持 ${$.temperature.toFixed(1)}°。`);
  }, Q = (b) => {
    const T = Math.max(1, Math.min(5, Number(b)));
    d(T), c(!0), o({ left: !1, right: !1 }), A(null), p(`空调风量已调至 ${T} 档。`);
  }, P = (b) => {
    const T = !m[b];
    o((xe) => x ? { left: T, right: T } : { ...xe, [b]: T }), T && c(!0), A(null), p(`${b === "left" ? "主驾" : "副驾"}自动空调${T ? "已开启" : "已关闭"}。`);
  }, g = () => {
    const b = !x;
    f(b), b && o({ left: m.left, right: m.left }), p(`空调同步${b ? "已开启" : "已关闭"}。`);
  }, E = (b, T) => {
    s.toggle(b), p(`${T}${u[b] ? "已关闭" : "已开启"}。`);
  }, R = (b) => {
    const T = C === b ? null : b;
    A(T), T && (c(!0), d(5), o({ left: !1, right: !1 }), s.setSession("temperature", T === "cool" ? 16 : 30)), p(T ? `最大制${T === "cool" ? "冷" : "热"}已开启，温度与底栏同步。` : "已退出最大制冷/制热。");
  }, U = (b, T, xe, st, it) => /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "hmi-climate-icon-button",
      style: { left: it },
      "aria-label": T,
      "aria-pressed": !!xe,
      onClick: st,
      children: /* @__PURE__ */ e.jsx(de, { name: b })
    }
  );
  return /* @__PURE__ */ e.jsxs("section", { className: "hmi-climate-app", "aria-label": "空调", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-climate-artwork", "aria-hidden": "true", children: [
      /* @__PURE__ */ e.jsx(M, { className: "hmi-climate-background", src: a, designWidth: 1920, alt: "", draggable: "false", fetchPriority: "high" }),
      ["foot", "face", "windshield"].map((b) => /* @__PURE__ */ e.jsx(M, { className: "hmi-climate-airflow", style: { opacity: l ? 0.8 : 0 }, src: `${ee}${b}.png`, designWidth: 1920, alt: "", draggable: "false" }, b)),
      /* @__PURE__ */ e.jsx(M, { className: "hmi-climate-overlay", src: r, alt: "", draggable: "false" })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-climate-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ e.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-climate-controls", id: "hmi-climate-tab", onClick: () => p("当前为空调界面。"), children: "空调" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: i, children: "座椅" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => p("香氛详细界面尚未接入；可使用下方香氛开关。"), children: "香氛" })
    ] }),
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-climate-vehicle hmi-climate-glass", "aria-label": "空调设置", onClick: () => p("空调设置展开界面尚未接入。"), children: /* @__PURE__ */ e.jsx(de, { name: "vehicle" }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-climate-air-quality", "aria-label": "原稿示意空气质量，PM2.5 为13", children: [
      /* @__PURE__ */ e.jsx("span", { children: "PM2.5" }),
      /* @__PURE__ */ e.jsx("strong", { children: "13" })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { id: "hmi-climate-controls", role: "tabpanel", "aria-labelledby": "hmi-climate-tab", children: [
      /* @__PURE__ */ e.jsx(de, { name: "fan", className: "hmi-climate-fan-icon" }),
      /* @__PURE__ */ e.jsxs("div", { className: "hmi-climate-fan-track hmi-climate-glass", children: [
        /* @__PURE__ */ e.jsx("div", { className: "hmi-climate-fan-fill", style: { width: l ? We[h - 1] + 12 : 0 } }),
        We.map((b, T) => /* @__PURE__ */ e.jsx("i", { className: l && T === h - 1 ? "is-current" : "", style: { left: b, visibility: l && T < h - 1 ? "hidden" : "visible" } }, T)),
        /* @__PURE__ */ e.jsx("input", { "aria-label": "空调风量", "aria-valuetext": l ? `${h}档` : "空调已关闭，调节风量可开启", type: "range", min: "1", max: "5", step: "1", value: h, onChange: (b) => Q(b.target.value) })
      ] }),
      /* @__PURE__ */ e.jsx("output", { className: "hmi-climate-fan-value", "aria-live": "polite", children: l ? h : 0 }),
      /* @__PURE__ */ e.jsxs("div", { className: "hmi-climate-toolbar", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 0 }, "aria-label": "主驾空调同步", "aria-pressed": x, onClick: g, children: "同步" }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 200 }, "aria-label": "主驾自动空调", "aria-pressed": m.left, onClick: () => P("left"), children: "自动" }),
        /* @__PURE__ */ e.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 400 }, role: "group", "aria-label": "除雾与循环", children: [
          U("rear-defog", "后挡风除雾", u.climateRearDefog, () => E("climateRearDefog", "后挡风除雾"), 40),
          U("front-defog", "前挡风除雾", u.climateFrontDefog, () => E("climateFrontDefog", "前挡风除雾"), 138),
          U("recirc", "内循环", y, () => {
            v(!y), p(`内循环${y ? "已关闭" : "已开启"}。`);
          }, 236)
        ] }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-climate-power hmi-climate-glass", "aria-label": "空调电源", "aria-pressed": l, "data-off": !l, onClick: G, children: /* @__PURE__ */ e.jsx(de, { name: "power" }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 914 }, role: "group", "aria-label": "制冷制热与香氛", children: [
          U("maxcool", "最大制冷", C === "cool", () => R("cool"), 40),
          U("maxheat", "最大制热", C === "heat", () => R("heat"), 138),
          U("fragrance", "香氛开关", u.fragrancePower, () => E("fragrancePower", "香氛"), 236)
        ] }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1288 }, "aria-label": "副驾自动空调", "aria-pressed": m.right, onClick: () => P("right"), children: "自动" }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1488 }, "aria-label": "副驾空调同步", "aria-pressed": x, onClick: g, children: "同步" })
      ] })
    ] })
  ] });
}
const mt = [
  ["settings", "设置", "settings", "quick"],
  ["navigation", "导航", "map"],
  ["phone", "电话"],
  ["weather", "天气", "app", "weather"],
  ["album", "相册"],
  ["energy", "能量中心", "settings", "energy"],
  ["karaoke", "全民K歌"],
  ["driving-assist", "全域智驾", "settings", "assist"],
  ["games", "游戏大厅"],
  ["netease-music", "网易云音乐"],
  ["qq-music", "QQ音乐", "app", "music"],
  ["scene-mode", "情景模式"],
  ["360", "360全景", "app", "surround"],
  ["wechat", "微信"],
  ["dashcam", "行车记录仪"]
];
function ds({ onOpenApp: s, onOpenSettings: t, onMap: i, onFeedback: n }) {
  const a = ([, r, l, c]) => {
    l === "app" ? s(c) : l === "settings" ? t(c) : l === "map" ? i() : n(`${r}服务待接入`);
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "hmi-app-center",
      "aria-label": "应用中心",
      style: { backgroundImage: `url('${Qe("/hmi-assets/app-center/background@2x.png")}')` },
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "hmi-app-center-grid", children: mt.map((r) => /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "hmi-app-center-item",
            onClick: () => a(r),
            children: [
              /* @__PURE__ */ e.jsx(at, { name: `center-${r[0]}` }),
              /* @__PURE__ */ e.jsx("span", { children: r[1] })
            ]
          },
          r[0]
        )) }),
        /* @__PURE__ */ e.jsx("img", { className: "hmi-app-center-pagination", src: "/hmi-assets/app-center/pagination.svg", alt: "第1页", draggable: "false" })
      ]
    }
  );
}
const k = (s = 408, t = 128, i, n) => ({
  position: "absolute",
  left: s - 408,
  top: `calc(${t}px - var(--hmi-settings-origin-y, 128px))`,
  width: i,
  height: n
}), ut = (s, t) => s != null && s.startsWith("/") ? s : `/hmi-assets/settings/${t ? "common/" : ""}icons/${s}.svg`, Te = w.createContext(!1);
function ie(s, t) {
  return w.useContext(Te) && t ? t : s;
}
function z({ name: s, common: t = !1, ...i }) {
  return /* @__PURE__ */ e.jsx("img", { "data-settings-icon": !0, src: ut(s, t), alt: "", draggable: "false", ...i });
}
function Ve({ src: s, lightSrc: t, x: i, y: n, width: a, height: r, style: l, ...c }) {
  const h = ie(s, t);
  return /* @__PURE__ */ e.jsx(M, { alt: "", draggable: "false", src: h, style: { ...k(i, n, a, r), ...l }, ...c });
}
function ae({ x: s = 408, y: t, width: i = 1448, height: n, radius: a = 32, style: r, children: l, ...c }) {
  return /* @__PURE__ */ e.jsx("div", { className: "hmi-detail-card", style: { ...k(s, t, i, n), borderRadius: a, ...r }, ...c, children: l });
}
function _({ x: s = 440, y: t, width: i, height: n, size: a = 24, lineHeight: r = 36, weight: l = 400, color: c, children: h, style: d, as: m = "p", ...o }) {
  return /* @__PURE__ */ e.jsx(m, { className: "hmi-detail-text", style: { ...k(s, t, i, n), fontSize: a, lineHeight: `${r}px`, fontWeight: l, color: c, ...d }, ...o, children: h });
}
function N({ x: s = 440, y: t, info: i = !0, children: n, style: a }) {
  return /* @__PURE__ */ e.jsxs("h3", { className: "hmi-setting-title", style: { ...k(s, t), ...a }, children: [
    n,
    i && /* @__PURE__ */ e.jsx(z, { name: "info" })
  ] });
}
function $e({ name: s, src: t, label: i }) {
  const n = ie(`/hmi-assets/settings/cars/${s}.webp`, `/hmi-assets/settings/cars/${s}-light.webp`);
  return /* @__PURE__ */ e.jsx(
    M,
    {
      className: "hmi-settings-car-art",
      src: t ?? n,
      designWidth: t ? void 0 : 1448,
      alt: i,
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function B({ title: s, y: t, height: i, children: n }) {
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(_, { as: "h2", x: 408, y: t, width: 1448, height: 36, color: "var(--hmi-text-secondary)", children: s }),
    /* @__PURE__ */ e.jsx(ae, { y: t + 60, height: i, children: n })
  ] });
}
function L({ x: s = 440, y: t, width: i = 1384, style: n }) {
  return /* @__PURE__ */ e.jsx("div", { className: "hmi-settings-divider", style: { ...k(s, t - 0.5, i, 1), ...n } });
}
function S({ x: s = 440, y: t, width: i = 1384, value: n, onChange: a, children: r, label: l, description: c, icon: h, disabled: d = !1, style: m }) {
  return /* @__PURE__ */ e.jsxs("div", { className: `hmi-setting-toggle-row hmi-detail-toggle ${c ? "has-description" : ""}`, style: { ...k(s, t, i, 128), ...m }, children: [
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-setting-toggle", role: "switch", "aria-label": l || r, "aria-checked": !!n, disabled: d, onClick: () => a(!n), children: /* @__PURE__ */ e.jsx("span", {}) }),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ e.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        h && /* @__PURE__ */ e.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ e.jsx(z, { name: typeof h == "string" ? h : "wiper-row" }) }),
        r
      ] }),
      c && /* @__PURE__ */ e.jsx("p", { children: c })
    ] })
  ] });
}
function W({ x: s = 440, y: t, width: i = 1384, height: n = 80, items: a, value: r, onChange: l, label: c, disabled: h = !1, style: d }) {
  const m = a.map((o, x) => typeof o == "string" ? { value: x, label: o } : o);
  return /* @__PURE__ */ e.jsx("div", { className: "hmi-setting-segments hmi-detail-segments", role: "group", "aria-label": c, style: { ...k(s, t, i, n), ...d }, children: m.map((o) => /* @__PURE__ */ e.jsxs("button", { type: "button", "aria-label": o.ariaLabel || void 0, disabled: h || o.disabled, "aria-pressed": r === o.value, onClick: () => l(o.value), children: [
    o.icon && /* @__PURE__ */ e.jsx(z, { name: o.icon, common: o.common ?? !0 }),
    /* @__PURE__ */ e.jsx("span", { children: o.label })
  ] }, o.value)) });
}
function gt({ x: s = 440, y: t, width: i = 676, value: n, onChange: a, label: r, min: l = 0, max: c = 100, step: h = 1, minLabel: d = "小", maxLabel: m = "大", suffix: o = "", hideValue: x = !1, disabled: f = !1, style: y, thumbWidth: v = 145 }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-setting-slider hmi-detail-slider", style: { ...k(s, t, i, 80), "--hmi-detail-thumb-width": `${v}px`, ...y }, children: [
    /* @__PURE__ */ e.jsx("span", { className: "hmi-slider-min", children: d }),
    /* @__PURE__ */ e.jsx("span", { className: "hmi-slider-max", children: m }),
    /* @__PURE__ */ e.jsx("output", { "aria-hidden": "true", style: { left: (i - v) / 2, width: v }, children: x ? "" : `${n}${o}` }),
    /* @__PURE__ */ e.jsx("input", { type: "range", "aria-label": r, "aria-valuetext": x ? void 0 : `${n}${o}`, min: l, max: c, step: h, disabled: f, value: n, onChange: (C) => a(Number(C.target.value)) })
  ] });
}
function Z({ x: s = 440, y: t, width: i = 320, height: n = 80, children: a, label: r, icon: l, common: c = !1, corner: h = !1, onClick: d, disabled: m = !1, style: o }) {
  return /* @__PURE__ */ e.jsxs("button", { type: "button", className: "hmi-setting-action hmi-detail-action", "aria-label": r || (typeof a == "string" ? a : void 0), disabled: m, style: { ...k(s, t, i, n), ...o }, onClick: d, children: [
    l && /* @__PURE__ */ e.jsx(z, { name: l, common: c }),
    /* @__PURE__ */ e.jsx("span", { children: a }),
    h && /* @__PURE__ */ e.jsx(z, { name: "dropdown-corner", className: "hmi-setting-corner" })
  ] });
}
const xt = "/hmi-assets/settings/icons/info.svg", ft = { mediaVolume: "volume-media", callVolume: "volume-call", voiceVolume: "volume-voice", navigationVolume: "volume-navigation", headlightHeight: "headlight-height" };
function pt(s, t) {
  return s.enabledWhen ? (Array.isArray(s.enabledWhen) ? s.enabledWhen : [s.enabledWhen]).every((n) => t[n.key] === n.value) : !0;
}
function yt({ control: s, values: t, session: i, store: n, onFeedback: a }) {
  var C, A;
  const { type: r, key: l, label: c } = s, h = pt(s, t), d = s.sessionKey ? i[s.sessionKey] : t[l], m = ((C = s.descriptionLabels) == null ? void 0 : C[String(d)]) ?? s.description, o = s.icon || ft[l], x = ((A = s.valueLabels) == null ? void 0 : A[String(d)]) ?? s.value ?? (typeof d == "boolean" ? d ? "已开启" : "已关闭" : d) ?? "—", f = (u) => {
    s.sessionKey ? n.setSession(s.sessionKey, u) : n.set(l, u), s.feedback && a(s.feedback);
  }, y = (s.options || []).map((u) => typeof u == "object" ? u : { value: u, label: String(u) }), v = () => {
    s.command && n.command(s.command), a(s.feedback || `${c}：相关服务待接入。`);
  };
  return /* @__PURE__ */ e.jsx("div", { className: `hmi-framework-control hmi-framework-control--${r}`, "data-setting": l, children: r === "toggle" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "hmi-setting-toggle",
        role: "switch",
        "aria-label": c,
        "aria-checked": !!d,
        disabled: !h,
        onClick: () => f(!d),
        children: /* @__PURE__ */ e.jsx("span", {})
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-framework-toggle-copy", children: [
      /* @__PURE__ */ e.jsx("span", { children: c }),
      m && /* @__PURE__ */ e.jsx("p", { children: m })
    ] })
  ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    (r !== "action" || s.buttonLabel && s.buttonLabel !== c) && /* @__PURE__ */ e.jsxs("div", { className: "hmi-framework-label", children: [
      o && /* @__PURE__ */ e.jsx("img", { className: "hmi-framework-control-icon", src: `/hmi-assets/settings/common/icons/${o}.svg`, alt: "" }),
      /* @__PURE__ */ e.jsx("h3", { children: c }),
      s.info && /* @__PURE__ */ e.jsx("img", { src: xt, alt: "" })
    ] }),
    m && /* @__PURE__ */ e.jsx("p", { className: "hmi-framework-description", children: m }),
    r === "segments" && /* @__PURE__ */ e.jsx("div", { className: "hmi-framework-segments", role: "group", "aria-label": c, children: y.map((u) => /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        disabled: !h,
        "aria-pressed": d === u.value,
        onClick: () => f(u.value),
        children: u.label
      },
      String(u.value)
    )) }),
    r === "range" && /* @__PURE__ */ e.jsxs("div", { className: `hmi-framework-range${s.key === "ambientHuePosition" ? " is-color" : ""}`, children: [
      /* @__PURE__ */ e.jsx("span", { children: s.minLabel ?? s.min ?? 0 }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "range",
          "aria-label": c,
          "aria-valuetext": `${d}${s.unit || ""}`,
          disabled: !h,
          min: s.min ?? 0,
          max: s.max ?? 100,
          step: s.step ?? 1,
          value: d,
          onChange: (u) => f(Number(u.target.value))
        }
      ),
      /* @__PURE__ */ e.jsx("span", { children: s.maxLabel ?? s.max ?? 100 }),
      !s.hideValue && /* @__PURE__ */ e.jsxs("output", { "aria-hidden": "true", children: [
        d,
        s.unit || ""
      ] })
    ] }),
    r === "action" && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "hmi-framework-action",
        disabled: !h,
        onClick: v,
        children: s.buttonLabel || c
      }
    ),
    r === "status" && /* @__PURE__ */ e.jsx("output", { className: "hmi-framework-value", children: x })
  ] }) });
}
function vt({ page: s, snapshot: t, store: i, onFeedback: n }) {
  return s ? s.pending ? /* @__PURE__ */ e.jsx("div", { className: "hmi-settings-framework", children: /* @__PURE__ */ e.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ e.jsx("h2", { children: s.title }),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-framework-card hmi-framework-empty", children: [
      /* @__PURE__ */ e.jsx("h3", { children: "暂无可用内容" }),
      /* @__PURE__ */ e.jsx("p", { children: "此页面将在后续完善。" })
    ] })
  ] }) }) : /* @__PURE__ */ e.jsx("div", { className: "hmi-settings-framework", "data-framework-page": s.sourceId, children: s.sections.map((a, r) => /* @__PURE__ */ e.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ e.jsx("h2", { children: a.title }),
    a.description && /* @__PURE__ */ e.jsx("p", { className: "hmi-framework-description", children: a.description }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-framework-card", children: a.controls.map((l, c) => /* @__PURE__ */ e.jsx(
      yt,
      {
        control: l,
        values: t.values,
        session: t.session,
        store: i,
        onFeedback: n
      },
      `${l.key || l.label}-${l.type}-${c}`
    )) })
  ] }, `${a.title}-${r}`)) }) : null;
}
const Ne = "var(--hmi-text-secondary)", O = (s, t) => (i) => s.set(t, i), D = (s, t, i) => ({ value: s, label: t, ...i ? { icon: i } : {} }), jt = /* @__PURE__ */ e.jsx(z, { name: "info", className: "hmi-le-row-info" });
function ne({ y: s, title: t, field: i, snapshot: n, store: a, withInfo: r = !1, ...l }) {
  return /* @__PURE__ */ e.jsxs(S, { y: s - 8, value: n.values[i], onChange: O(a, i), label: t, ...l, children: [
    t,
    r && jt
  ] });
}
function ce({ y: s, children: t, ...i }) {
  return /* @__PURE__ */ e.jsx(_, { y: s, size: 20, lineHeight: 30, color: Ne, ...i, children: t });
}
function wt({ snapshot: s, store: t }) {
  const i = s.values;
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ e.jsx(B, { title: "车外灯光", y: 240, height: 874 }),
    /* @__PURE__ */ e.jsx(N, { y: 332, children: "车外灯光" }),
    /* @__PURE__ */ e.jsx(W, { y: 398, width: 1030, label: "车外灯光", value: i.exteriorLightMode, onChange: O(t, "exteriorLightMode"), items: [
      D("off", "关闭"),
      { ...D("lowBeam", "", "low-beam"), ariaLabel: "近光灯" },
      { ...D("position", "", "position-light"), ariaLabel: "位置灯" },
      D("auto", "自动")
    ] }),
    /* @__PURE__ */ e.jsxs("button", { type: "button", className: "hmi-setting-action hmi-le-fog", style: k(1502, 398, 322, 80), "aria-pressed": i.rearFogLight, onClick: () => t.set("rearFogLight", !i.rearFogLight), children: [
      /* @__PURE__ */ e.jsx(z, { common: !0, name: "rear-fog" }),
      /* @__PURE__ */ e.jsx("span", { children: "后雾灯" })
    ] }),
    /* @__PURE__ */ e.jsx(L, { y: 534 }),
    /* @__PURE__ */ e.jsx(z, { common: !0, name: "headlight-height", style: k(440, 590, 48, 48) }),
    /* @__PURE__ */ e.jsx(N, { x: 496, y: 593, children: "前照明灯高度调节" }),
    /* @__PURE__ */ e.jsx(W, { y: 662, label: "前照明灯高度调节", value: i.headlightHeight, onChange: O(t, "headlightHeight"), items: [
      D("lowest", "最低"),
      D("low", "低"),
      D("middle", "中"),
      D("high", "高"),
      D("highest", "最高")
    ] }),
    /* @__PURE__ */ e.jsx(L, { y: 798 }),
    /* @__PURE__ */ e.jsx(S, { y: 854, value: i.intelligentHighBeam, onChange: O(t, "intelligentHighBeam"), label: "智能远光辅助", icon: "wiper-row", description: "根据路况信息自动切换远近光或调整远光光型", children: "智能远光辅助" }),
    /* @__PURE__ */ e.jsx(S, { y: 1014, value: i.rearPositionWithDrl, onChange: O(t, "rearPositionWithDrl"), label: "后位置灯随日行灯开启", description: "白天日行灯点亮时，后位置灯同步点亮", children: "后位置灯随日行灯开启" }),
    /* @__PURE__ */ e.jsx(B, { title: "场景灯光", y: 1230, height: 882 }),
    /* @__PURE__ */ e.jsx(N, { y: 1322, children: "伴我回家" }),
    /* @__PURE__ */ e.jsx(W, { y: 1388, label: "伴我回家", value: i.followMeHome, onChange: O(t, "followMeHome"), items: [D("off", "关闭"), D("15", "15s"), D("30", "30s"), D("60", "60s")] }),
    /* @__PURE__ */ e.jsx(ce, { y: 1484, children: "锁车后大灯开启，照亮回家的路" }),
    /* @__PURE__ */ e.jsx(L, { y: 1570 }),
    /* @__PURE__ */ e.jsx(N, { y: 1626, children: "迎送宾灯光" }),
    /* @__PURE__ */ e.jsx(W, { y: 1692, label: "迎送宾灯光", value: i.welcomeLighting, onChange: O(t, "welcomeLighting"), items: [D("off", "关闭"), D("cheerful", "欢快"), D("comfort", "舒适"), D("free", "自由")] }),
    /* @__PURE__ */ e.jsx(L, { y: 1828 }),
    /* @__PURE__ */ e.jsx(ne, { y: 1884, title: "充电光效", field: "chargingLightEffect", snapshot: s, store: t }),
    /* @__PURE__ */ e.jsx(ne, { y: 2028, title: "顶灯自动开启", field: "automaticDomeLight", snapshot: s, store: t })
  ] });
}
function bt({ snapshot: s, store: t }) {
  const i = ie("/hmi-assets/settings/detail-light-energy/cabin.png", "/hmi-assets/settings/detail-light-energy/cabin-light.webp"), n = s.values;
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ e.jsx("div", { className: "hmi-le-cabin-mask-x", style: k(408, 88, 1448, 614), "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("div", { className: "hmi-le-cabin-mask-y", children: /* @__PURE__ */ e.jsx("div", { className: "hmi-le-cabin-inner-x", children: /* @__PURE__ */ e.jsx("div", { className: "hmi-le-cabin-inner-y", children: /* @__PURE__ */ e.jsx(M, { src: i, alt: "", draggable: "false", fetchPriority: "high" }) }) }) }) }),
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-setting-action hmi-le-ambient-power", style: k(971, 582, 322, 80), "aria-label": "氛围灯", "aria-pressed": n.ambientEnabled, onClick: () => t.set("ambientEnabled", !n.ambientEnabled), children: /* @__PURE__ */ e.jsx(z, { common: !0, name: "close" }) }),
    /* @__PURE__ */ e.jsx(ae, { y: 702, height: 468 }),
    /* @__PURE__ */ e.jsx(N, { y: 734, children: "模式设置" }),
    /* @__PURE__ */ e.jsx(W, { y: 800, width: 676, label: "氛围灯模式", value: n.ambientMode, onChange: O(t, "ambientMode"), disabled: !n.ambientEnabled, items: [D("static", "静态"), D("music", "音乐律动")] }),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-le-brightness", style: k(1148, 800, 676, 80), children: [
      /* @__PURE__ */ e.jsx("div", { className: "hmi-le-brightness-fill", style: { width: Math.max(24, 684 * n.ambientBrightness) } }),
      /* @__PURE__ */ e.jsx(z, { name: "nav-lights", className: "hmi-le-brightness-icon" }),
      /* @__PURE__ */ e.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: n.ambientBrightness, disabled: !n.ambientEnabled, "aria-label": "氛围灯亮度", onChange: (a) => t.set("ambientBrightness", Number(a.target.value)) })
    ] }),
    /* @__PURE__ */ e.jsx(L, { y: 936 }),
    /* @__PURE__ */ e.jsx(N, { y: 992, children: "颜色选择" }),
    /* @__PURE__ */ e.jsx(W, { y: 1058, width: 676, label: "氛围灯颜色模式", value: n.ambientColorMode, onChange: O(t, "ambientColorMode"), disabled: !n.ambientEnabled, items: [D("single", "单色"), D("multiple", "多色")] }),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-le-hue", style: k(1148, 1058, 676, 80), children: [
      /* @__PURE__ */ e.jsx("div", { className: "hmi-le-hue-gradient" }),
      /* @__PURE__ */ e.jsx("span", { className: "hmi-le-hue-thumb", style: { left: 4 + 600 * n.ambientHuePosition } }),
      /* @__PURE__ */ e.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: n.ambientHuePosition, disabled: !n.ambientEnabled, "aria-label": "氛围灯颜色", onChange: (a) => t.set("ambientHuePosition", Number(a.target.value)) })
    ] })
  ] });
}
function Nt({ snapshot: s, store: t, discharge: i }) {
  const n = i ? "dischargeLimit" : "chargeLimit", a = s.values[n], r = i ? 93 + (a - 15) * 6.68 : 627 + (a - 92) * 6.68;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("div", { className: `hmi-le-energy-bar ${i ? "is-discharge" : ""}`, style: k(468, 900, 676, 80), children: /* @__PURE__ */ e.jsx("div", {}) }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-le-ticks", style: k(i ? 524 : 842, 988, i ? 422 : 302, 16), "aria-hidden": "true", children: Array.from({ length: i ? 71 : 51 }, (l, c) => /* @__PURE__ */ e.jsx("i", { style: { left: c * 6, height: c === 0 || c === (i ? 70 : 30) || c === 50 && !i ? 16 : 8 } }, c)) }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-le-limit-marker", style: k(468 + Math.min(674, Math.max(2, r)) - 2, 876, 4, 128), "aria-hidden": "true" }),
    /* @__PURE__ */ e.jsxs(_, { x: 468 + Math.min(674, Math.max(2, r)) - 60, y: 826, width: 120, height: 42, size: 28, lineHeight: 42, weight: 600, style: { textAlign: "center" }, children: [
      a,
      "%"
    ] }),
    /* @__PURE__ */ e.jsx("input", { className: "hmi-le-limit-input", style: k(468, 876, 676, 128), "aria-label": i ? "放电电量限值" : "充电限值", "aria-valuetext": `${a}%`, type: "range", min: "0", max: "100", step: "1", value: a, onChange: (l) => t.set(n, Number(l.target.value)) }),
    !i && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(ce, { x: 893, y: 1008, children: "日常用车" }),
      /* @__PURE__ */ e.jsx(ce, { x: 1043, y: 1008, children: "长途用车" })
    ] })
  ] });
}
function Ye({ snapshot: s, store: t, onFeedback: i, discharge: n = !1 }) {
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(ae, { y: 232, height: n ? 832 : 866, children: /* @__PURE__ */ e.jsx($e, { name: n ? "discharge" : "charge", label: n ? "放电车辆示意" : "充电车辆示意" }) }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-le-cltc", style: k(468, 288, 64, 30), children: "CLTC" }),
    /* @__PURE__ */ e.jsx(_, { x: 468, y: 342, width: 129, height: 94, size: 72, lineHeight: 94, weight: 600, children: "873" }),
    /* @__PURE__ */ e.jsx(_, { x: 605, y: 371, width: 59, height: 60, size: 40, lineHeight: 60, weight: 600, children: "km" }),
    /* @__PURE__ */ e.jsx(_, { x: 720, y: 342, width: 90, height: 94, size: 72, lineHeight: 94, weight: 600, children: "56" }),
    /* @__PURE__ */ e.jsx(_, { x: 818, y: 371, width: 35, height: 60, size: 40, lineHeight: 60, weight: 600, children: "%" }),
    /* @__PURE__ */ e.jsx(_, { x: 468, y: 440, size: 28, lineHeight: 42, color: Ne, children: "超级充电中，剩余1小时30分钟" }),
    /* @__PURE__ */ e.jsxs(Z, { x: 468, y: 522, width: 321, onClick: () => i == null ? void 0 : i(`当前仅为原型${n ? "放" : "充"}电会话状态；未连接车辆${n ? "放" : "充"}电设备。`), children: [
      "停止",
      n ? "放" : "充",
      "电"
    ] }),
    /* @__PURE__ */ e.jsx(L, { x: 468, y: 658, width: 676 }),
    /* @__PURE__ */ e.jsx(N, { x: 468, y: 714, info: !1, children: "充电限值" }),
    /* @__PURE__ */ e.jsx(_, { x: 468, y: 760, size: 28, lineHeight: 42, color: Ne, children: n ? "设置放电电量过低，请关注电量并及时补能" : "充电至该电量将需要更长时间，建议长途出行时使用" }),
    /* @__PURE__ */ e.jsx(Nt, { snapshot: s, store: t, discharge: n })
  ] });
}
function Ct({ snapshot: s, store: t, onFeedback: i }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ e.jsx(Ye, { snapshot: s, store: t, onFeedback: i }),
    /* @__PURE__ */ e.jsx(ae, { y: 1154, height: 1024 }),
    /* @__PURE__ */ e.jsx(ne, { y: 1186, title: "定时充电", field: "scheduledCharging", snapshot: s, store: t }),
    /* @__PURE__ */ e.jsx(Z, { y: 1314, width: 321, corner: !0, disabled: !s.values.scheduledCharging, onClick: () => i == null ? void 0 : i("原稿仅给出每天19:23–23:24，未提供时间选择面板。"), children: /* @__PURE__ */ e.jsxs("span", { className: "hmi-le-schedule", children: [
      /* @__PURE__ */ e.jsx("span", { children: "每天" }),
      /* @__PURE__ */ e.jsx("span", { children: "19:23-23:24" })
    ] }) }),
    /* @__PURE__ */ e.jsx(L, { y: 1450 }),
    /* @__PURE__ */ e.jsx(N, { y: 1506, children: "电池温度" }),
    /* @__PURE__ */ e.jsx(Z, { y: 1572, width: 321, onClick: () => i == null ? void 0 : i("电池温度调节接口尚未接入。"), children: "立即预热/预冷" }),
    /* @__PURE__ */ e.jsx(ce, { y: 1668, children: "对电池进行温度调节，会消耗一定电量以提高充电效率，建议去快充站时开启" }),
    /* @__PURE__ */ e.jsx(ne, { y: 1730, title: "导航在途预热/预冷", field: "navigationBatteryConditioning", snapshot: s, store: t, withInfo: !0 }),
    /* @__PURE__ */ e.jsx(L, { y: 1898 }),
    /* @__PURE__ */ e.jsx(N, { y: 1954, children: "充电电流限值" }),
    /* @__PURE__ */ e.jsx(gt, { y: 2020, width: 676, min: 5, max: 32, step: 1, minLabel: "5A", maxLabel: "32A", suffix: "A", label: "充电电流限值", value: s.values.chargeCurrentLimit, onChange: O(t, "chargeCurrentLimit"), thumbWidth: 152 }),
    /* @__PURE__ */ e.jsx(ce, { y: 2116, children: "请根据当前充电设备与环境选择合适电流，仅针对交流充电生效" })
  ] });
}
function kt({ snapshot: s, store: t, onFeedback: i }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ e.jsx(Ye, { snapshot: s, store: t, onFeedback: i, discharge: !0 }),
    /* @__PURE__ */ e.jsx(ae, { y: 1120, height: 320 }),
    /* @__PURE__ */ e.jsx(ne, { y: 1152, title: "对车放电", field: "vehicleToVehicleDischarge", snapshot: s, store: t, withInfo: !0 }),
    /* @__PURE__ */ e.jsx(ne, { y: 1296, title: "电源插座", field: "powerSocket", snapshot: s, store: t, withInfo: !0 })
  ] });
}
const Et = {
  "lights/exterior": { Component: wt, height: 2296, sourceId: "59E2842E-13E3-41B8-B6F8-53491694F82E" },
  "lights/ambient": { Component: bt, height: 1298, originY: 88, sourceId: "DA5CF9B2-5E94-4020-B406-118E3FC4B908" },
  "energy/charge": { Component: Ct, height: 2302, sourceId: "AA0717BC-8326-48E0-A12C-5072240D17E0" },
  "energy/discharge": { Component: kt, height: 1564, sourceId: "D5DAA1CD-5B5E-409F-8DAF-5B4775DCC14D" }
}, At = `// Coordinates are on the full driving-mode card, including its empty right side.
// These asymmetric packets have a small hot head and a longer, dimmer wake.
float flowPacket(float cycles, float head, float tail) {
    float d = fract(cycles + 0.5) - 0.5;
    float width = d > 0.0 ? head : tail;
    return exp(-d * d / (width * width));
}

float flowWindow(float x, float lo, float hi, float feather) {
    return smoothstep(lo, lo + feather, x) * (1.0 - smoothstep(hi - feather, hi, x));
}

float flowRed(vec3 c) {
    return max(0.0, c.r - max(c.g, c.b) * 0.92);
}

float flowGold(vec3 c) {
    return max(0.0, min(c.r - c.b, (c.g - c.b) * 2.1));
}

// Both the background packets and their broader paint reflections use the
// same physical lane, distance and accelerating clock.
vec2 sportLightTravel(float x, float t, float seed, float depth) {
    float velocity = mix(2.80, 4.30, depth * 0.86 + seed * 0.14);
    float pitch = mix(0.63, 0.94, seed);
    float travelTime = t - 0.065 * (1.0 - exp(-t / 0.065));
    float cycle = (x - velocity * travelTime) / pitch + seed * 7.3;
    return vec2((fract(cycle + 0.73) - 0.73) * pitch, velocity / 48.);
}

vec4 flowSport(vec2 p, vec3 source, float t) {
    // A tracked, left-facing car sees the environment travel to the right.
    // Vary the distance between lights independently of their speed. Large
    // gaps and a real exposure length keep the direction readable at 30 Hz.
    float rowHeight = 0.032;
    float row = floor((p.y - 0.349) / rowHeight);
    float seed = fract(sin(row * 17.19 + 1.77) * 331.57);
    float depth = clamp(row / 11.0, 0.0, 1.0);
    vec2 travel = sportLightTravel(p.x, t, seed, depth);
    float offset = travel.x, exposure = travel.y;
    float tip = 1.0 - smoothstep(-0.004, 0.024, offset);
    float head = tip * smoothstep(-exposure, -exposure * 0.33, offset);
    float tailLength = mix(0.24, 0.40, depth);
    float tail = tip * smoothstep(-tailLength, -0.025, offset);

    float lean = (seed - 0.50) * 0.013;
    float laneY = 0.349 + (row + 0.31 + 0.38 * seed) * rowHeight;
    float distanceY = abs(p.y - laneY - lean * (p.x - 0.34));
    float width = mix(0.0014, 0.0032, depth) * (0.73 + 0.42 * head);
    float filament = exp(-distanceY / width);
    float halo = exp(-distanceY / (width * 3.6));
    float field = flowWindow(p.x, 0.002, 0.679, 0.045) * flowWindow(p.y, 0.349, 0.728, 0.025);
    // Let the faster foreground lanes dominate. Above the roofline just a
    // few quieter beams cross the dark negative space.
    float crest = smoothstep(0.36, 0.49, p.y);
    float strength = mix(0.16 + 0.15 * seed, 0.75 + 0.22 * seed, crest);
    float jet = strength * (filament * (0.80 * tail + 0.54 * head) + 0.25 * halo * tail);

    float red = flowRed(source);
    vec2 direction = vec2(1.0, lean);
    float traced = 0.54 * red
        + 0.31 * flowRed(texture2D(uArt, p - 0.019 * direction).rgb)
        + 0.15 * flowRed(texture2D(uArt, p - 0.046 * direction).rgb);
    float printed = traced * (0.16 + 0.90 * tail + 0.40 * head);
    float floorGlint = red * flowWindow(p.y, 0.69, 0.81, 0.026) * tail;
    float heat = clamp(head * filament + 0.38 * red * head, 0.0, 1.0);
    return vec4(mix(vec3(1.0, 0.067, 0.033), vec3(1.0, 0.45, 0.24), heat),
        min(0.94, field * (jet + printed) + 0.44 * floorGlint));
}

// The fixed side photograph supplies panel highlights and recessed details.
float sportPaintPacket(float x, float t, float row) {
    float seed=fract(sin(row*17.19+1.77)*331.57);
    vec2 lamp=sportLightTravel(x,t,seed,row/11.);
    // A curved clearcoat integrates the short hard tip and its longer wake.
    float centre=lamp.x+.082;
    float width=mix(.104,.151,smoothstep(0.,.07,-centre))+.28*lamp.y;
    return exp(-centre*centre/(width*width));
}

vec3 sportPaintReflection(vec2 p, vec3 base, float t) {
    vec2 px=p*vec2(2172.,1044.);
    float front=exp(-pow(abs(px.x-421.)/94.,2.));
    float rear=exp(-pow(abs(px.x-1015.)/98.,2.));
    float shoulder=590.-.023*(px.x-550.)-6.*front+2.*rear;
    float side=(px.y-shoulder)/(12.+5.*rear);
    float shoulderLobe=exp(-side*side);
    float crease=(px.y-(663.-.025*(px.x-580.)))/12.;
    float lowerLobe=exp(-crease*crease);
    float luminance=dot(base,vec3(.213,.715,.072));
    float response=smoothstep(.085,.48,luminance)*(1.-smoothstep(.78,.99,luminance));
    float rayX=p.x+.029*front-.042*rear+clamp(side,-2.,2.)*.011;
    float upper=shoulderLobe*sportPaintPacket(rayX,t,6.);
    float lower=lowerLobe*sportPaintPacket(p.x+.055+.016*rear,t,9.);
    vec3 light=upper*vec3(.118,.035,.029)+lower*vec3(.070,.012,.009);
    return base+(1.-base)*light*response;
}

vec4 flowEco(vec2 p, vec3 source, float t) {
    // The upper triangular aurora folds about the bright hinge at (0.066,0.417).
    // The folds fan out as they travel, and the foot sweeps along the floor.
    float x = p.x - 0.066;
    float outer = 0.417 - x * 0.74;
    float depth = max(0.014, x * 0.91);
    float v = (p.y - outer) / depth;
    float sway = sin(t * 0.83 - x * 6.0);
    float fold = v - (0.40 + 0.30 * sway + 0.06 * sin(x * 20.0 - t * 0.62));
    float fan = flowWindow(x, -0.001, 0.422, 0.044) * flowWindow(v, -0.085, 1.13, 0.14);
    float crest = exp(-abs(fold) / 0.050);
    float veil = exp(-abs(fold + 0.065) / 0.225);
    float light = max(0.0, source.g - 0.5 * (source.r + source.b));
    vec3 borrowed = texture2D(uArt, p + vec2(0.0, 0.012 * sway)).rgb;
    float soft = max(0.0, borrowed.g - (borrowed.r + borrowed.b) * 0.5);
    float rim = exp(-abs(p.y - outer - x * 0.019 * sin(t * 0.73 - x * 7.0)) / 0.0035);
    float upper = fan * (0.41 * veil + 0.33 * crest + 0.24 * soft + 0.28 * rim);
    float planePhase = (p.x - 0.92 * p.y) * 1.7 - t * 0.187;
    float down = flowWindow(p.y, 0.395, 0.75, 0.036)
        * flowPacket(planePhase, 0.064, 0.16) * (0.12 * soft + light * 1.22);
    return vec4(mix(vec3(0.24, 0.90, 0.41), vec3(0.59, 1.0, 0.55), crest),
        clamp(upper + down, 0.0, 0.83));
}

vec4 flowPerformance(vec2 p, vec3 source, float t) {
    // Arc length follows the perspective of the photographed gold vortex.
    vec2 extent = vec2(0.289, 0.13);
    vec2 q = (p - vec2(0.35, 0.571)) / extent;
    float angle = atan(q.y, q.x + 0.000001);
    float phase = angle * 0.15915494;
    float radius = length(q);
    float primary = flowPacket(phase - t * 0.335, 0.030, 0.128);
    float secondary = flowPacket(phase - t * 0.222 + 0.365, 0.029, 0.111);
    float gold = flowGold(source);
    // Transport a second sampling of the real ribbon around its tangent. A
    // tether to the photographed light keeps its loops in the original volume.
    vec2 tangent = vec2(-q.y, q.x) * extent;
    vec2 displacement = tangent * (0.073 + 0.047 * sin(angle * 3.0 - t * 1.9));
    float transported = flowGold(texture2D(uArt, p - displacement).rgb);
    float radial = radius - 0.95 + 0.128 * sin(3.0 * angle + t * 1.45)
        + 0.055 * sin(5.0 * angle - t * 1.3);
    float filament = exp(-abs(radial) * 40.0);
    float field = flowWindow(p.x, 0.017, 0.676, 0.037) * flowWindow(p.y, 0.227, 0.742, 0.032);
    float support = smoothstep(0.023, 0.25, gold + transported);
    float energy = field * (transported * (0.34 + 1.17 * primary + 0.73 * secondary)
        + gold * (0.72 * primary + 0.36 * secondary)
        + support * filament * (0.10 + 0.77 * primary));
    float floorLight = gold * flowWindow(p.y, 0.689, 0.842, 0.033)
        * flowPacket(p.x * 2.6 - t * 0.37, 0.055, 0.19);
    return vec4(mix(vec3(1.0, 0.45, 0.12), vec3(1.0, 0.84, 0.44), primary),
        clamp(energy + floorLight * 0.48, 0.0, 0.92));
}

vec4 flowLight(vec2 p, vec3 source, float t, int mode) {
    if (mode == 0) return flowSport(p, source, t);
    if (mode == 1) return flowEco(p, source, t);
    if (mode == 3) return flowPerformance(p, source, t);
    return vec4(0.0);
}
`, Tt = `// UVs are registered to the entire Sketch card, including its empty right side.
float atmoBand(float distanceToPath, float width) {
  return exp(-distanceToPath * distanceToPath / (width * width));
}

float atmoCrest(float phase) {
  // Cosine lobes join seamlessly as each packet travels around the arc.
  float wave = 0.5 + 0.5 * cos(phase);
  return wave * wave * wave;
}

vec4 comfortLight(vec2 p, vec3 source, float t) {
  vec2 dome = (p - vec2(0.348, 0.689)) / vec2(0.323, 0.487);
  float radius = length(dome);
  float angle = atan(-dome.y, dome.x);
  float shell = smoothstep(0.48, 0.78, radius) * (1.0 - smoothstep(1.00, 1.075, radius));
  shell *= 1.0 - smoothstep(0.679, 0.711, p.y);

  // Carry the original blue strands along the curvature. Their irregular
  // spacing and width survive the motion instead of becoming concentric rings.
  float offset = 0.055 * sin(2.0 * angle - t * 0.72) + 0.033 * sin(4.2 * angle - t * 0.46);
  vec2 tangent = vec2(-dome.y, dome.x) * vec2(0.323, 0.487);
  vec3 advected = texture2D(uArt, clamp(p + tangent * offset, 0.0, 1.0)).rgb;
  float silk = smoothstep(0.038, 0.48, advected.b - advected.r);
  float original = smoothstep(0.025, 0.40, source.b - source.r);
  float packet = atmoCrest(3.4 * angle - t * 1.02);
  float rim = 0.931 + 0.035 * sin(3.8 * angle - 0.66 * t) + 0.019 * sin(7.1 * angle + 0.47 * t);
  float thread = atmoBand(radius - rim, 0.012) + 0.32 * atmoBand(radius - rim, 0.049);
  float aurora = shell * ((0.07 + 0.32 * packet) * silk + 0.11 * original * packet
                        + 0.27 * atmoCrest(2.2 * angle - t * 0.79 + 1.6) * thread);

  // Reflected front lip of the dome. A travelling highlight follows the
  // photographed ellipse, with a softer, displaced reflection below it.
  vec2 ring = (p - vec2(0.348, 0.688)) / vec2(0.318, 0.069);
  float ringAngle = atan(ring.y, ring.x);
  float orbit = atmoCrest(2.0 * ringAngle + 0.90 * t);
  float lip = atmoBand(length(ring) - 1.0, 0.046);
  float reflected = atmoBand(length(ring - vec2(0.0, 0.12)) - 1.0, 0.09);
  float front = smoothstep(-0.10, 0.25, ring.y);
  float floorLight = (0.31 * lip + 0.12 * reflected * front) * orbit * (0.45 + 0.55 * original);
  return vec4(mix(vec3(0.26, 0.55, 1.0), vec3(0.60, 0.89, 1.0), clamp(thread * packet + lip, 0.0, 1.0)),
              min(0.76, aurora + floorLight));
}

vec2 atmoGrainHash(vec2 cell) {
  vec3 h = fract(cell.xyx * vec3(0.1031, 0.11369, 0.13787));
  h += dot(h, h.yxz + 19.19);
  return fract((h.xx + h.yz) * h.zy);
}

float snowGrains(vec2 p, float t, vec2 grid, vec2 wind) {
  vec2 uv = p * grid - t * wind;
  vec2 seed = atmoGrainHash(floor(uv));
  vec2 d = fract(uv) - (0.5 + (seed - 0.5) * 0.55);
  // Narrow streaks crossing the flow at a slight angle, with a diffuse edge.
  d.y += d.x * 0.24;
  float size = 0.68 + seed.x * 0.50;
  vec2 q = d / (vec2(0.156, 0.079) * size);
  return (1.0 - smoothstep(0.06, 1.35, length(q))) * smoothstep(0.28, 0.91, seed.y);
}

vec4 snowLight(vec2 p, vec3 source, float t) {
  float x = p.x;
  float edge = smoothstep(0.004, 0.087, x) * (1.0 - smoothstep(0.584, 0.697, x));
  float plumeY = 0.628 - 0.226 * sin(clamp((x - 0.047) / 0.635, 0.0, 1.0) * 3.14159)
               + 0.026 * sin(x * 17.0 - t * 0.75);
  float plume = atmoBand(p.y - plumeY, 0.091);
  float groundY = 0.692 + 0.013 * sin(x * 22.0 - t * 1.35);
  float drift = atmoBand(p.y - groundY, 0.045);
  float gust = 0.43 + 0.57 * atmoCrest(x * 15.0 - t * 1.40 + sin(x * 9.0));
  float envelope = edge * min(1.0, plume + drift);
  if (envelope < 0.002) return vec4(0.0);

  // Follow the archived snow plume as well as adding mobile ice crystals.
  // Two flow scales keep the white spray from blinking as a single sheet.
  vec2 displace = vec2(0.015 * sin(x * 15.0 - t * 1.55),
                       0.009 * sin(x * 25.0 - t * 1.37));
  vec3 swept = texture2D(uArt, clamp(p - displace, 0.0, 1.0)).rgb;
  float smoke = smoothstep(0.14, 0.62, swept.b) * (0.36 + 0.64 * gust);
  float ice = smoothstep(0.12, 0.60, source.b);
  vec2 curl = vec2(p.x, p.y + 0.023 * sin(12.0 * x - 0.63 * t) + 0.009 * sin(x * 25.0));
  float far = snowGrains(curl, t, vec2(116.0, 55.0), vec2(3.25, -0.58));
  float near = snowGrains(curl + vec2(0.37, 0.62), t, vec2(76.0, 38.0), vec2(4.70, -0.96));
  float frost = envelope * (0.24 * smoke + 0.27 * far + (0.28 + 0.30 * gust) * near);
  float veil = 0.07 * edge * drift * gust * (0.32 + ice);
  return vec4(mix(vec3(0.60, 0.75, 0.89), vec3(0.94, 0.97, 1.0), near), min(0.80, frost + veil));
}

vec4 atmosphereLight(vec2 p, vec3 source, float t, int mode) {
  if (mode == 2) return comfortLight(p, source, t);
  return snowLight(p, source, t);
}
`, $t = `precision highp float;
varying vec2 uv;
uniform sampler2D uArt;
uniform sampler2D uMask;
uniform sampler2D uPrevious;
uniform sampler2D uRoad;
uniform vec2 uWheelPace;
uniform float uHandoff;
uniform int uMode;
uniform float uTime;
uniform vec3 uCard;
uniform float uLight;

#include FLOW
#include ATMOSPHERE

vec3 onCard(vec4 pixel) {
  return mix(uCard,pixel.rgb,pixel.a);
}
float energy(vec3 rgb) {
  if (uMode == 0) return rgb.r - rgb.g;
  if (uMode == 1) return rgb.g - rgb.r;
  if (uMode == 2) return rgb.b - rgb.r;
  if (uMode == 3) return rgb.r - rgb.b;
  return rgb.b * .74 + rgb.g * .26;
}

vec3 passingAsphalt(vec2 p, vec3 lit, vec3 base) {
  // Project one moving road plane into the tracking shot. At tyre contact
  // the road travels one photographed tyre circumference per revolution.
  float rise=uWheelPace.y;
  float running=min(uTime,rise);
  float elapsed=.5*running*running/rise+max(0.,uTime-rise);
  float travel=elapsed*(6.2831853*70./2172.)/uWheelPace.x;
  float scale=(p.y-.53)/(.710-.53);
  vec2 world=vec2((p.x-.34)/scale-travel, .53/scale);
  // Keep long, individually trackable patches in the foreground. A fine
  // texture alone slips by more than one feature per frame at this wheel rate.
  vec2 st=world*vec2(1.85,9.7);
  float broad=texture2D(uRoad,st+vec2(.08,.27)).r-.5;
  vec2 fine=st*vec2(1.67,1.33)+vec2(.28,-.44);
  // Integrate the grain along its travel during a 1/100 s exposure.
  float shutter=(6.2831853*70./2172.)/uWheelPace.x*min(1.,running/rise)*.005*1.85*1.67;
  float grain=(texture2D(uRoad,fine-vec2(shutter,0.)).r
             +2.*texture2D(uRoad,fine).r
             +texture2D(uRoad,fine+vec2(shutter,0.)).r)*.25-.5;
  float relief=.62*broad+.38*grain;
  // Broken, oblique wet seams are fixed to the road, with different offsets
  // and lengths. Their larger features survive frame sampling even close up.
  float course=world.y*24.0;
  float row=floor(course);
  float seed=fract(sin(row*17.13+1.23)*3965.19);
  float along=world.x*mix(1.06,1.69,seed)+seed*8.;
  float cell=fract(sin((floor(along)+row*1.17)*13.29)*1352.83);
  float offset=fract(along)-(.44+.12*cell);
  float length=mix(.13,.39,cell);
  float taper=1.-smoothstep(.08,1.,abs(offset)/length);
  float crosswise=fract(course)-(.30+.38*seed)-offset*(.23+.61*cell);
  float wet=taper*exp(-crosswise*crosswise/(.008+.012*taper));
  float shine=smoothstep(.045,.34,relief)+wet*(.56+.40*broad);
  float flank=smoothstep(.12,.23,abs(p.x-.337));
  float red=clamp((base.r-base.g)*2.8+flank*.67,0.,1.);
  vec3 glints=mix(vec3(.175,.172,.185),vec3(.29,.072,.045),red);
  vec3 pavement=lit*(1.+relief*.46)+vec3(.09)*relief+glints*shine;
  float zone=smoothstep(.683,.723,p.y)*(1.-smoothstep(.86,.977,p.y))
            *smoothstep(.003,.055,p.x)*(1.-smoothstep(.588,.686,p.x));
  return mix(lit,max(vec3(0.),pavement),zone);
}

vec3 passingRedLight(vec2 p,vec3 base) {
  // The brightest streaks are printed in the artwork. Transport those too:
  // sample only the clean light field *behind* the bumper and mirror the
  // ends of the strip. The car is never sampled into the passing scenery.
  float speed=3.58;
  float elapsed=uTime-.065*(1.-exp(-uTime/.065));
  float track=p.x-speed*elapsed;
  float phase=track/.83+p.y*2.7;
  float scan=1.-abs(2.*fract(phase)-1.);
  float next=1.-abs(2.*fract(track/1.16-p.y*3.2+.31)-1.);
  vec3 raw=onCard(texture2D(uArt,vec2(mix(.567,.647,scan),p.y)));
  vec3 distant=onCard(texture2D(uArt,vec2(mix(.569,.645,next),p.y-.002)));
  float moving=.77*flowRed(raw)+.33*flowRed(distant);
  float red=flowRed(base);
  vec3 dark=max(vec3(0.),base-red*vec3(.94,.085,.052));
  vec3 carried=dark+moving*mix(vec3(.94,.06,.025),vec3(1.,.25,.12),smoothstep(.25,.85,moving));
  float field=flowWindow(p.y,.42,.765,.055)*flowWindow(p.x,.008,.673,.055);
  return mix(base,carried,field*.94);
}

vec3 carryBackground(vec2 p,vec3 base) {
  if(uMode==0) return passingRedLight(p,base);
  // Transport the printed light itself as well as the travelling highlights.
  // The two streams trade weight halfway through each cycle so the texture
  // can move in one direction indefinitely without a visible wrap.
  vec2 flow;
  float rate;
  vec2 ring=p-vec2(.35,.63);
  if (uMode==1) {flow=vec2(.009,.022);rate=.40;}
  else if (uMode==2) {flow=vec2(-ring.y*.095,ring.x*.19);rate=.58;}
  else if (uMode==3) {flow=vec2(-ring.y*.23,ring.x*.17);rate=1.17;}
  else {flow=vec2(.032,-.011+.005*sin(25.*p.x+uTime));rate=.91;}
  float phase=fract(uTime*rate + p.y*.69);
  vec2 a=p-flow*(phase-.5), b=p-flow*(fract(phase+.5)-.5);
  vec3 carried=mix(onCard(texture2D(uArt,b)),onCard(texture2D(uArt,a)),1.-abs(2.*phase-1.));
  float freePath=min(texture2D(uMask,a).r,texture2D(uMask,b).r);
  float material=smoothstep(.032,.37,max(energy(base),energy(carried)));
  float floorFade=1.-smoothstep(.72,.87,p.y);
  return mix(base,carried,material*freePath*floorFade*.83);
}

void main() {
  vec2 p=uv;
  vec2 mask=texture2D(uMask,p).rg;
  float paint=uMode==0 ? mask.g : 0.;
  float matte=max(mask.r,paint) * (1.0-smoothstep(.66,.72,p.x));
  if (matte < .003) { gl_FragColor=vec4(0.); return; }
  vec3 base=onCard(texture2D(uArt,p));
  vec3 target;
  if (paint>.003) {
    target=sportPaintReflection(p,base,uTime);
  } else {
    vec3 moved=carryBackground(p,base);
    vec4 core;
    if (uMode==2 || uMode==4) core=atmosphereLight(p,base,uTime,uMode);
    else core=flowLight(p,uMode==0 ? moved : base,uTime,uMode);
    target=moved + (1.-moved)*core.rgb*min(core.a*.95,.82);
    if(uMode==0 && p.y>.683) target=passingAsphalt(p,target,base);
  }
  // Output only the signed change relative to the underlying photograph.
  // This keeps its alpha, card background and wide-gamut static pixels intact.
  target=mix(base,target,smoothstep(0.,uMode==0 ? .18 : .43,uTime));
  if (uHandoff>0.) target=mix(target,paint>.003 ? base : onCard(texture2D(uPrevious,p)),uHandoff);
  // The same moving light on the brighter paint and studio surface reads
  // with less contrast than in the dark illustration.
  vec3 delta=(target-base)*mix(1.,.44,uLight);
  vec3 cover=max(delta/max(1.-base,vec3(.001)),-delta/max(base,vec3(.001)));
  float alpha=clamp(max(cover.r,max(cover.g,cover.b)),0.,1.);
  vec3 premul=clamp(base*alpha+delta,vec3(0.),vec3(alpha));
  gl_FragColor=vec4(premul,alpha)*matte;
}
`, St = ["sport", "eco", "comfort", "performance", "snow"], Lt = `attribute vec2 point;
varying vec2 uv;
void main() {
  uv = vec2((point.x+1.)*.36,(1.-point.y)*.5);
  gl_Position=vec4(point,0.,1.);
}`, Pt = $t.replace("#include FLOW", At).replace("#include ATMOSPHERE", Tt);
function Dt(s) {
  const t = document.createElement("canvas");
  t.width = 1040, t.height = 500;
  const i = t.getContext("2d");
  i.fillStyle = "#f00", i.fillRect(0, 0, t.width, t.height);
  const n = [0, 5, 1, 3, 4][s];
  i.setTransform(t.width / 1300, 0, 0, t.height / 624 * 270 / 218, 0, 198 * t.height / 624), i.fillStyle = "black", i.strokeStyle = "black", i.lineWidth = 4, i.lineJoin = "round", i.filter = "blur(1.2px)";
  const a = new Path2D(`M142 142 Q164 127 199 117 Q237 107 296 106
    Q345 ${79 + n} 380 ${69 + n} Q438 ${50 + n} 513 ${59 + n}
    Q584 ${62 + n} 655 85 Q691 97 721 96 L719 109 L730 143
    L730 163 Q722 179 660 185 Q651 197 619 198 Q581 202 568 184
    L301 184 Q295 199 253 199 Q220 199 209 185 L143 178 Z`);
  if (i.fill(a), i.stroke(a), s === 0) {
    i.setTransform(t.width / 2172, 0, 0, t.height / 1044, 0, 0);
    const r = new Path2D(`M348 586 Q405 562 482 560 Q592 564 715 557
      Q821 552 928 550 Q1024 545 1098 550 L1118 564 Q1135 582 1163 588
      Q1165 606 1155 624 L1123 646 Q1105 652 1098 654
      Q1080 583 1014 586 Q938 586 927 659 L916 682
      Q755 689 537 692 L509 687 Q507 609 457 590
      Q401 567 354 602 Z`);
    r.addPath(new Path2D("M484 591 L526 588 L526 598 L500 611 L485 605 Z")), r.addPath(new Path2D("M708 571 L756 568 L756 578 L708 581 Z")), r.addPath(new Path2D("M917 565 L964 560 L964 571 L917 577 Z")), i.filter = "blur(1.4px)", i.globalCompositeOperation = "lighter", i.fillStyle = "#0f0", i.fill(r, "evenodd");
  }
  return t;
}
function Rt(s) {
  const t = document.createElement("canvas");
  t.width = 128, t.height = 64;
  const i = t.getContext("2d");
  i.fillStyle = "#19181a", i.fillRect(0, 0, t.width, t.height), i.drawImage(s, 540, 767, 378, 88, 0, 0, t.width, t.height);
  const { data: n } = i.getImageData(0, 0, t.width, t.height), a = new Uint8Array(t.width * t.height);
  for (let r = 0; r < t.height; r++) {
    const l = r * t.width;
    let c = 0, h = 0;
    for (let o = 0; o < t.width; o++) {
      const x = (l + o) * 4, f = Math.round(0.21 * n[x] + 0.72 * n[x + 1] + 0.07 * n[x + 2]);
      a[l + o] = f, c += f, h += f * f;
    }
    const d = c / t.width, m = Math.sqrt(Math.max(16, h / t.width - d * d));
    for (let o = 0; o < t.width; o++)
      a[l + o] = Math.min(255, Math.max(0, 128 + 47 * (a[l + o] - d) / m));
  }
  return { width: t.width, height: t.height, values: a };
}
function Mt(s, t) {
  const i = t.createProgram(), n = [];
  for (const [u, $] of [[t.VERTEX_SHADER, Lt], [t.FRAGMENT_SHADER, Pt]]) {
    const p = t.createShader(u);
    t.shaderSource(p, $), t.compileShader(p), t.attachShader(i, p), n.push(p);
  }
  t.linkProgram(i);
  const a = t.getProgramParameter(i, t.LINK_STATUS), r = a ? "" : n.map((u) => t.getShaderInfoLog(u)).join(`
`) + t.getProgramInfoLog(i);
  if (n.forEach((u) => t.deleteShader(u)), !a)
    throw t.deleteProgram(i), new Error(r);
  t.useProgram(i);
  const l = t.createBuffer();
  t.bindBuffer(t.ARRAY_BUFFER, l), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), t.STATIC_DRAW);
  const c = t.getAttribLocation(i, "point");
  t.enableVertexAttribArray(c), t.vertexAttribPointer(c, 2, t.FLOAT, !1, 0, 0);
  const h = ["uArt", "uMask", "uPrevious", "uRoad"].map((u, $) => {
    const p = t.createTexture();
    return t.activeTexture(t.TEXTURE0 + $), t.bindTexture(t.TEXTURE_2D, p), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, new Uint8Array(4)), t.uniform1i(t.getUniformLocation(i, u), $), p;
  }), d = t.getUniformLocation(i, "uMode"), m = t.getUniformLocation(i, "uTime"), o = t.getUniformLocation(i, "uHandoff"), x = t.getUniformLocation(i, "uWheelPace"), f = t.getUniformLocation(i, "uCard"), y = t.getUniformLocation(i, "uLight");
  let v = null, C = !1, A = !1;
  return {
    use(u, $, p, G, Q) {
      if (u === v) return;
      C = !!v, [h[0], h[2]] = [h[2], h[0]], t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, h[2]), v = u;
      const P = St.indexOf($);
      if ([u, Dt(P)].forEach((g, E) => {
        t.activeTexture(t.TEXTURE0 + E), t.bindTexture(t.TEXTURE_2D, h[E]), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, g);
      }), P === 0 && (t.uniform2f(x, p, G), !A)) {
        const g = Rt(u);
        t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, h[3]), t.texImage2D(t.TEXTURE_2D, 0, t.LUMINANCE, g.width, g.height, 0, t.LUMINANCE, t.UNSIGNED_BYTE, g.values), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.MIRRORED_REPEAT), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.MIRRORED_REPEAT), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR_MIPMAP_LINEAR), t.generateMipmap(t.TEXTURE_2D), A = !0;
      }
      Q ? t.uniform3f(f, 238 / 255, 242 / 255, 252 / 255) : t.uniform3f(f, 0.098, 0.094, 0.102), t.uniform1f(y, Number(Q)), t.uniform1i(d, P);
    },
    resize() {
      const u = s.getBoundingClientRect(), $ = Math.min(devicePixelRatio, 2), p = Math.max(1, Math.min(1564, Math.round(u.width * $))), G = Math.max(1, Math.min(1044, Math.round(u.height * $)));
      (s.width !== p || s.height !== G) && (s.width = p, s.height = G), t.viewport(0, 0, p, G);
    },
    draw(u) {
      const $ = Math.min(1, u / 0.32);
      t.uniform1f(o, C ? 1 - $ * $ * (3 - 2 * $) : 0), t.uniform1f(m, u), t.drawArrays(t.TRIANGLES, 0, 3);
    },
    dispose() {
      h.forEach((u) => t.deleteTexture(u)), t.deleteBuffer(l), t.deleteProgram(i);
    }
  };
}
function It({ image: s, mode: t, visible: i, wheelPeriod: n, wheelRise: a, light: r }) {
  const l = w.useRef(null), c = w.useRef(null), h = w.useRef(null);
  return w.useLayoutEffect(() => {
    var d;
    c.current = { image: s, mode: t, visible: i, wheelPeriod: n, wheelRise: a, light: r }, (d = h.current) == null || d.call(h);
  }, [s, t, i, n, a, r]), w.useLayoutEffect(() => {
    const d = l.current, m = matchMedia("(prefers-reduced-motion:reduce)");
    let o = null, x = null, f = 0, y = 0, v = 0, C = null, A = !1;
    function u() {
      cancelAnimationFrame(f), f = 0, y = 0;
    }
    function $(P) {
      y && (v += Math.min(0.08, (P - y) / 1e3)), y = P, x.draw(v), f = requestAnimationFrame($);
    }
    function p() {
      const { image: P, mode: g, visible: E, wheelPeriod: R, wheelRise: U, light: b } = c.current;
      if (!P || !E || m.matches || A) {
        u();
        return;
      }
      if (!x) {
        if (o = d.getContext("webgl", { alpha: !0, antialias: !1, depth: !1, stencil: !1, premultipliedAlpha: !0 }), !o || o.isContextLost()) return;
        try {
          x = Mt(d, o);
        } catch (T) {
          console.error("Driving light shader", T), A = !0;
          return;
        }
      }
      C !== P && (x.use(P, g, R, U, b), C = P, v = 0, y = 0), x.resize(), x.draw(v), f || (f = requestAnimationFrame($));
    }
    const G = (P) => {
      P.preventDefault(), u(), x = null, C = null;
    }, Q = () => {
      A = !1, p();
    };
    return h.current = p, m.addEventListener("change", p), window.addEventListener("resize", p), d.addEventListener("webglcontextlost", G), d.addEventListener("webglcontextrestored", Q), p(), () => {
      u(), h.current = null, m.removeEventListener("change", p), window.removeEventListener("resize", p), d.removeEventListener("webglcontextlost", G), d.removeEventListener("webglcontextrestored", Q), x == null || x.dispose(), o && queueMicrotask(() => {
        var P;
        d.isConnected || (P = o.getExtension("WEBGL_lose_context")) == null || P.loseContext();
      });
    };
  }, []), /* @__PURE__ */ e.jsx("canvas", { ref: l, className: "hmi-mode-light", "aria-hidden": "true" });
}
const Ke = {
  sport: { period: 0.068, rise: 0.19, reflection: 0.13, axles: [[418, 671.5, 56.5, 56, 805], [1015.5, 673.5, 56.5, 56, 805]] },
  eco: { period: 3.45, rise: 1.9, reflection: 0.09, axles: [[421, 675, 58, 56, 798], [1033.5, 676, 56.5, 56, 798]] },
  comfort: { period: 2.42, rise: 1.45, reflection: 0.055, axles: [[418, 673, 56.5, 54.5, 797], [1023, 674.5, 56, 55.5, 799]] },
  performance: { period: 1.05, rise: 0.32, reflection: 0.07, axles: [[411.5, 671.5, 55.5, 55, 797], [1025.5, 671.5, 56, 55.5, 797]] },
  snow: { period: 4.4, rise: 2.05, reflection: 0.08, axles: [[420, 675.5, 55.5, 54, 800], [1018.5, 676, 54.5, 54.5, 801]] }
}, ye = "/hmi-assets/settings/cars";
let me;
function Bt(s) {
  if (me) return me;
  const t = s.naturalWidth / 4, i = 2 * Math.PI / (80 * Ke.sport.period);
  return me = [0, 1].map((n) => {
    const a = document.createElement("canvas");
    a.width = a.height = t;
    const r = a.getContext("2d");
    r.translate(t / 2, t / 2), r.beginPath(), r.arc(0, 0, t / 2, 0, 2 * Math.PI), r.clip(), r.globalCompositeOperation = "lighter";
    const l = 32;
    for (let c = 0; c < l; c++) {
      const h = (c + 0.5) / l;
      r.globalAlpha = (0.44 + 1.68 * (1 - h) ** 2) / l, r.save(), r.rotate(h * i), r.drawImage(s, t, n * t, t, t, -t / 2, -t / 2, t, t), r.restore();
    }
    return a;
  }), me;
}
function Wt({ surface: s }) {
  const t = w.useRef(null);
  return w.useLayoutEffect(() => {
    t.current.getContext("2d").drawImage(s, 0, 0);
  }, [s]), /* @__PURE__ */ e.jsxs("span", { className: "hmi-wheel-spokes hmi-wheel-shutter", children: [
    /* @__PURE__ */ e.jsx("canvas", { ref: t, width: s.width, height: s.height }),
    /* @__PURE__ */ e.jsx("i", { className: "hmi-wheel-launch-detail" })
  ] });
}
function He({ axle: s, rear: t, reflected: i, shutter: n }) {
  const [a, r, l, c, h] = s, d = {
    left: `${(a + 0.5 - l) / 2172 * 100}%`,
    top: `${((i ? h : r) + 0.5) / 1044 * 100}%`,
    width: `${2 * l / 2172 * 100}%`,
    "--wheel-projection": c / l * (i ? 0.82 : 1),
    "--axle-row": t ? "100%" : "0%"
  };
  return /* @__PURE__ */ e.jsxs("div", { "aria-hidden": "true", className: "hmi-wheel" + (i ? " hmi-wheel-reflection" : ""), style: d, children: [
    (!i || !n) && /* @__PURE__ */ e.jsx("i", { className: "hmi-wheel-base" }),
    /* @__PURE__ */ e.jsx("span", { className: "hmi-wheel-face", children: n ? /* @__PURE__ */ e.jsx(Wt, { surface: n }) : /* @__PURE__ */ e.jsx("i", { className: "hmi-wheel-spokes" }) }),
    !i && /* @__PURE__ */ e.jsx("i", { className: "hmi-wheel-light" })
  ] });
}
function Ht({ mode: s }) {
  const t = w.useRef(null), i = w.useContext(Te), n = `${ye}/${s.key}${i ? "-light" : ""}.webp`, [a, r] = w.useState(!1), [l, c] = w.useState(() => ({ mode: s, light: i, src: n, moving: !1 }));
  w.useEffect(() => {
    let y = !0;
    const v = De(`${ye}/wheels/${s.key}.webp`, "auto").catch(() => null), C = { mode: s, light: i, src: n, moving: !1 };
    return De(n).then(async (A) => {
      if (!y) return;
      c({ ...C, image: A });
      const u = await v;
      y && u && c({
        ...C,
        image: A,
        moving: !0,
        shutters: s.key === "sport" ? Bt(u) : null
      });
    }).catch(() => {
      y && c(C);
    }), () => {
      y = !1;
    };
  }, [s, i, n]), w.useEffect(() => {
    let y = !1;
    const v = () => r(y && !document.hidden), C = new IntersectionObserver(([A]) => {
      y = A.isIntersecting, v();
    });
    return C.observe(t.current), document.addEventListener("visibilitychange", v), () => {
      C.disconnect(), document.removeEventListener("visibilitychange", v);
    };
  }, []);
  const { key: h, title: d } = l.mode, { axles: m, period: o, rise: x, reflection: f } = Ke[h];
  return /* @__PURE__ */ e.jsxs("div", { ref: t, className: "hmi-driving-art", "data-light": l.light, "data-running": a, style: {
    "--wheel-atlas": `url("${ye}/wheels/${h}.webp")`,
    "--wheel-period": `${o}s`,
    "--wheel-rise": `${x}s`,
    "--launch-end": `${-180 * x / o}deg`,
    "--reflection-strength": f
  }, children: [
    /* @__PURE__ */ e.jsx($e, { name: h, src: l.src, label: `${d}模式车模` }),
    /* @__PURE__ */ e.jsx(It, { image: l.image, light: l.light, mode: h, visible: a, wheelPeriod: o, wheelRise: x }),
    l.moving && /* @__PURE__ */ e.jsx("div", { className: "hmi-wheel-layers", "aria-hidden": "true", children: m.map((y, v) => {
      var C, A;
      return /* @__PURE__ */ e.jsxs(Ee.Fragment, { children: [
        /* @__PURE__ */ e.jsx(He, { axle: y, rear: v === 1, shutter: (C = l.shutters) == null ? void 0 : C[v] }),
        /* @__PURE__ */ e.jsx(He, { axle: y, rear: v === 1, shutter: (A = l.shutters) == null ? void 0 : A[v], reflected: !0 })
      ] }, v);
    }) }, h)
  ] });
}
const Ze = (s) => `/hmi-assets/settings/detail-driving/${s}.png`, Je = (s) => `/hmi-assets/settings/detail-driving/${s}-light.webp`, K = (s, t) => s.map((i, n) => ({ value: i, label: t[n] })), _e = K(["low", "middle", "high"], ["低", "中", "高"]), ve = [
  { key: "sport", title: "运动", description: "动力响应更积极，转向反馈更直接", summary: "低趴姿态，迅捷响应", color: "color(display-p3 0.8941176471 0.2705882353 0.2352941176)", wordWidth: 135 },
  { key: "eco", title: "经济", description: "降低能耗，延长续航", summary: "节能续航，柔和平顺", color: "color(display-p3 0.0708705882 0.8802784314 0.4196039216)", wordWidth: 98 },
  { key: "comfort", title: "舒适", description: "轻松平顺，适合日常通勤", summary: "轻松驾控，静谧平稳", color: "var(--hmi-source-blue)", wordWidth: 165 },
  { key: "performance", title: "高能", description: "高输出响应，释放强劲动力", summary: "高功释放，强劲爆发", color: "color(display-p3 1 0.7333333333 0.3921568627)", wordWidth: 133 },
  { key: "snow", title: "雪地", description: "稳定牵引，适合低附着路面", summary: "稳定防滑，安全起步", color: "color(display-p3 0.8980392157 0.9098039216 0.9607843137)", wordWidth: 137 }
];
function le({ y: s, children: t }) {
  return /* @__PURE__ */ e.jsx(_, { y: s, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: t });
}
function ue(s) {
  return /* @__PURE__ */ e.jsx("div", { className: "hmi-dad-compact-toggle", children: /* @__PURE__ */ e.jsx(S, { ...s, style: { height: 112 } }) });
}
function _t({ value: s, onChange: t }) {
  const i = ve.find((n) => n.key === s) || ve[0];
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(B, { title: "驾驶模式", y: 144, height: 696, children: /* @__PURE__ */ e.jsx(Ht, { mode: i }) }),
    /* @__PURE__ */ e.jsx(_, { x: 468, y: 264, size: 36, lineHeight: 54, weight: 600, children: i.title }),
    /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: "hmi-driving-mode-dot", style: { ...k(552, 287, 8, 8), background: i.color } }),
    /* @__PURE__ */ e.jsx(Ve, { src: Ze(`word-${i.key}`), lightSrc: Je(`word-${i.key}`), x: 570, y: 268, width: i.wordWidth, height: 53 }),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-driving-mode-enabled", style: { ...k(468, 342, 130, 48), "--mode-color": i.color }, children: [
      /* @__PURE__ */ e.jsx("span", { className: "hmi-driving-mode-check", children: /* @__PURE__ */ e.jsx(z, { name: "check", common: !0, style: i.key === "snow" ? { filter: "brightness(0)" } : void 0 }) }),
      /* @__PURE__ */ e.jsx("span", { className: "hmi-driving-mode-enabled-text", children: "已启用" })
    ] }),
    /* @__PURE__ */ e.jsx(_, { x: 468, y: 406, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: i.description }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-driving-modes", role: "group", "aria-label": "驾驶模式", style: k(1436, 264, 360, 576), children: ve.map((n) => /* @__PURE__ */ e.jsxs("button", { type: "button", "aria-pressed": s === n.key, onClick: () => t(n.key), children: [
      /* @__PURE__ */ e.jsx("span", { className: "hmi-driving-mode-icon", children: /* @__PURE__ */ e.jsx(z, { name: `mode-${n.key}`, common: !0 }) }),
      /* @__PURE__ */ e.jsx("span", { className: "hmi-driving-mode-label", children: n.title }),
      /* @__PURE__ */ e.jsx("span", { className: "hmi-driving-mode-summary", children: n.summary })
    ] }, n.key)) })
  ] });
}
function Ut({ snapshot: s, store: t }) {
  const i = s.values, n = (a) => (r) => t.set(a, r);
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-driving-detail", children: [
    /* @__PURE__ */ e.jsx(_t, { value: i.drivingMode, onChange: n("drivingMode") }),
    /* @__PURE__ */ e.jsx(B, { title: "驾驶感受", y: 956, height: 704 }),
    /* @__PURE__ */ e.jsx(N, { y: 1048, children: "能量回收等级" }),
    /* @__PURE__ */ e.jsx(W, { y: 1114, value: i.regenerationLevel, onChange: n("regenerationLevel"), label: "能量回收等级", items: [..._e, { value: "adaptive", label: "自适应" }] }),
    /* @__PURE__ */ e.jsx(le, { y: 1210, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ e.jsx(L, { y: 1296 }),
    /* @__PURE__ */ e.jsx(N, { y: 1352, children: "动力模式" }),
    /* @__PURE__ */ e.jsx(W, { y: 1418, width: 1030, value: i.powerMode, onChange: n("powerMode"), label: "动力模式", items: K(["electric", "hybrid", "preserve"], ["纯电优先", "油电混动", "保电模式"]) }),
    /* @__PURE__ */ e.jsx(le, { y: 1514, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ e.jsx(ue, { y: 1576, value: i.forceElectric, onChange: n("forceElectric"), children: "强制纯电" }),
    /* @__PURE__ */ e.jsx(B, { title: "悬架", y: 1776, height: 864 }),
    /* @__PURE__ */ e.jsx(N, { y: 1868, info: !1, children: "悬架高度" }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-driving-suspension-height", children: /* @__PURE__ */ e.jsx(W, { y: 1934, width: 1030, value: i.suspensionHeight, onChange: n("suspensionHeight"), label: "悬架高度", items: _e, disabled: i.suspensionServiceMode }) }),
    /* @__PURE__ */ e.jsx(le, { y: 2030, children: "根据前方路况自动调节悬架高度，提高驾驶员行驶体检" }),
    /* @__PURE__ */ e.jsx(ue, { y: 2092, value: i.speedAdaptiveSuspension, onChange: n("speedAdaptiveSuspension"), children: "悬架高度随车速自动调节" }),
    /* @__PURE__ */ e.jsx(S, { y: 2236, value: i.easyLoading, onChange: n("easyLoading"), description: "开启后，开后备箱时后轴下降到便捷载物高度", children: "便捷载物" }),
    /* @__PURE__ */ e.jsx(ue, { y: 2396, value: i.easyEntrySuspension, onChange: n("easyEntrySuspension"), children: "便捷上下车自动调节" }),
    /* @__PURE__ */ e.jsx(S, { y: 2540, value: i.suspensionServiceMode, onChange: n("suspensionServiceMode"), description: "维修模式下，悬架高度调节被禁止", children: "悬架维修模式" }),
    /* @__PURE__ */ e.jsx(B, { title: "行驶辅助", y: 2756, height: 1120 }),
    /* @__PURE__ */ e.jsx(S, { y: 2848, value: i.electronicParking, onChange: n("electronicParking"), description: "车辆停稳后按下按钮，电机驱动卡钳夹紧刹车盘以完成驻车制动", children: "电子驻车" }),
    /* @__PURE__ */ e.jsx(S, { y: 3008, value: i.stabilityControl, onChange: n("stabilityControl"), description: "提高车辆行驶的稳定性，减少车辆侧滑", children: "车身稳定系统" }),
    /* @__PURE__ */ e.jsx(S, { y: 3168, value: i.hillDescent, onChange: n("hillDescent"), description: "车辆通过陡峭的下坡路段时，主动制动减速", children: "陡坡缓降" }),
    /* @__PURE__ */ e.jsx(ue, { y: 3328, value: i.comfortStop, onChange: n("comfortStop"), children: "舒适停车" }),
    /* @__PURE__ */ e.jsx(S, { y: 3472, value: i.crabMode, onChange: n("crabMode"), description: "前后轮按照相同转角转动，车辆沿着车轮方向斜线行驶", children: "蟹行模式" }),
    /* @__PURE__ */ e.jsx(L, { y: 3656 }),
    /* @__PURE__ */ e.jsx(N, { y: 3712, info: !1, children: "自动驻车" }),
    /* @__PURE__ */ e.jsx(W, { y: 3778, width: 676, value: i.autoHoldActivation, onChange: n("autoHoldActivation"), label: "自动驻车", items: K(["automatic", "deepPress"], ["自动激活", "深踩激活"]) }),
    /* @__PURE__ */ e.jsx(le, { y: 3874, children: "车辆刹停后，将自动激活驻车" })
  ] });
}
function J({ name: s, y: t }) {
  const i = t < 980;
  return /* @__PURE__ */ e.jsx(
    Ve,
    {
      src: Ze(s),
      lightSrc: Je(s),
      x: 1348,
      y: t,
      width: 476,
      height: 180,
      className: "hmi-adas-figure",
      loading: i ? "eager" : "lazy",
      fetchPriority: i ? "high" : "low"
    }
  );
}
function zt({ snapshot: s, store: t }) {
  const i = s.values, n = (a) => (r) => t.set(a, r);
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-active-safety-detail", children: [
    /* @__PURE__ */ e.jsx(B, { title: "前向安全", y: 256, height: 850 }),
    /* @__PURE__ */ e.jsx(S, { y: 348, value: i.forwardCollisionWarning, onChange: n("forwardCollisionWarning"), description: "车辆前方存在碰撞风险时，发出警报提醒", children: "前向碰撞预警" }),
    /* @__PURE__ */ e.jsx(J, { name: "forward-collision", y: 340 }),
    /* @__PURE__ */ e.jsx(N, { y: 508, info: !1, children: "灵敏度设置" }),
    /* @__PURE__ */ e.jsx(W, { y: 574, width: 1030, value: i.forwardWarningSensitivity, onChange: n("forwardWarningSensitivity"), label: "前向碰撞预警灵敏度", disabled: !i.forwardCollisionWarning, items: K(["low", "middle", "high"], ["低挡", "中挡", "高挡"]) }),
    /* @__PURE__ */ e.jsx(L, { y: 710 }),
    /* @__PURE__ */ e.jsx(S, { y: 766, value: i.automaticEmergencyBraking, onChange: n("automaticEmergencyBraking"), description: "车辆前方存在碰撞风险时，进行自动紧急制动", children: "自动紧急制动" }),
    /* @__PURE__ */ e.jsx(J, { name: "emergency-braking", y: 740 }),
    /* @__PURE__ */ e.jsx(L, { y: 950 }),
    /* @__PURE__ */ e.jsx(S, { y: 1006, value: i.emergencySteering, onChange: n("emergencySteering"), description: "车辆前方存在碰撞风险时，进行紧急转向辅助", children: "紧急转向辅助" }),
    /* @__PURE__ */ e.jsx(J, { name: "emergency-steering", y: 970 }),
    /* @__PURE__ */ e.jsx(B, { title: "后向安全", y: 1222, height: 432 }),
    /* @__PURE__ */ e.jsx(S, { y: 1314, value: i.rearCollisionWarning, onChange: n("rearCollisionWarning"), description: "检测到后方有快速接近的目标时，发出警报提醒", children: "后向碰撞预警" }),
    /* @__PURE__ */ e.jsx(J, { name: "rear-collision", y: 1306 }),
    /* @__PURE__ */ e.jsx(L, { y: 1498 }),
    /* @__PURE__ */ e.jsx(S, { y: 1554, value: i.lowSpeedEmergencyBraking, onChange: n("lowSpeedEmergencyBraking"), description: "车辆低速时，检测到碰撞风险，自动紧急制动", children: "低速紧急制动" }),
    /* @__PURE__ */ e.jsx(J, { name: "low-speed-braking", y: 1534 }),
    /* @__PURE__ */ e.jsx(B, { title: "侧向安全", y: 1770, height: 788 }),
    /* @__PURE__ */ e.jsx(S, { y: 1862, value: i.laneDepartureAssist, onChange: n("laneDepartureAssist"), description: "检测到车辆偏离车道时，将报警提示或辅助转向", children: "车道偏离辅助" }),
    /* @__PURE__ */ e.jsx(J, { name: "lane-departure", y: 1854 }),
    /* @__PURE__ */ e.jsx(N, { y: 2022, info: !1, children: "辅助模式" }),
    /* @__PURE__ */ e.jsx(W, { y: 2088, width: 676, value: i.laneAssistMode, onChange: n("laneAssistMode"), label: "车道偏离辅助模式", disabled: !i.laneDepartureAssist, items: K(["warning", "warningAndAssist"], ["仅报警", "仅报警与辅助"]) }),
    /* @__PURE__ */ e.jsx(N, { y: 2200, info: !1, children: "报警方式" }),
    /* @__PURE__ */ e.jsx(W, { y: 2266, width: 676, value: i.laneWarningMode, onChange: n("laneWarningMode"), label: "车道偏离报警方式", disabled: !i.laneDepartureAssist, items: K(["sound", "vibration"], ["声音", "振动"]) }),
    /* @__PURE__ */ e.jsx(L, { y: 2402 }),
    /* @__PURE__ */ e.jsx(S, { y: 2458, value: i.emergencyLaneKeeping, onChange: n("emergencyLaneKeeping"), description: "偏离车道存在碰撞风险，辅助车辆维持在自车道内", children: "紧急车道保持" }),
    /* @__PURE__ */ e.jsx(J, { name: "lane-keeping", y: 2426 })
  ] });
}
function Gt({ value: s, onChange: t }) {
  const i = s <= 50 ? 342 * s / 50 : 342 + 326 * (s - 50) / 50;
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-center-brightness", style: k(440, 330, 676, 80), children: [
    /* @__PURE__ */ e.jsx("span", { className: "hmi-center-brightness-fill", style: { width: i } }),
    /* @__PURE__ */ e.jsx("img", { "data-settings-icon": !0, src: "/hmi-assets/settings/detail-driving/brightness.svg", alt: "", draggable: "false" }),
    /* @__PURE__ */ e.jsx("output", { "aria-hidden": "true", children: s }),
    /* @__PURE__ */ e.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: s, "aria-label": "中控屏亮度调节", onChange: (n) => t(Number(n.target.value)) })
  ] });
}
function qt({ snapshot: s, store: t, onFeedback: i }) {
  const n = s.values, a = (r) => (l) => t.set(r, l);
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-center-display-detail", children: [
    /* @__PURE__ */ e.jsx(ae, { y: 232, height: 1030 }),
    /* @__PURE__ */ e.jsx(N, { y: 264, info: !1, children: "中控屏亮度调节" }),
    /* @__PURE__ */ e.jsx(Gt, { value: n.centerBrightness, onChange: a("centerBrightness") }),
    /* @__PURE__ */ e.jsx(Z, { x: 1148, y: 330, width: 322, onClick: () => i == null ? void 0 : i("已记录自动亮度调节意图；自动调节规则待后续接入。"), children: "自动" }),
    /* @__PURE__ */ e.jsx(L, { y: 466 }),
    /* @__PURE__ */ e.jsx(N, { y: 522, info: !1, children: "系统主题" }),
    /* @__PURE__ */ e.jsx(W, { y: 588, width: 1030, value: n.systemTheme, onChange: a("systemTheme"), label: "系统主题", items: K(["auto", "light", "dark"], ["自动", "浅色", "深色"]) }),
    /* @__PURE__ */ e.jsx(le, { y: 684, children: "“自动”选项将根据日出日落时间自动切换深浅主题" }),
    /* @__PURE__ */ e.jsx(L, { y: 770 }),
    /* @__PURE__ */ e.jsx(N, { y: 826, info: !1, children: "时间制式" }),
    /* @__PURE__ */ e.jsx(W, { y: 892, width: 676, value: n.timeFormat, onChange: a("timeFormat"), label: "时间制式", items: K(["12h", "24h"], ["12小时制", "24小时制"]) }),
    /* @__PURE__ */ e.jsx(L, { y: 1028 }),
    /* @__PURE__ */ e.jsx(N, { y: 1084, info: !1, children: "清洁模式" }),
    /* @__PURE__ */ e.jsx(Z, { y: 1150, onClick: () => i == null ? void 0 : i("已记录屏幕清洁意图；原稿未提供后续面板。"), children: "屏幕清洁" })
  ] });
}
const Xt = {
  "driving/main": { Component: Ut, height: 4060, sourceId: "66576840-72FF-4E51-96E3-63092093DCD9" },
  "assist/active": { Component: zt, height: 2742, sourceId: "7F865A1B-FE21-4A36-9E84-3FAE1D34092A" },
  "display/center": { Component: qt, height: 1386, sourceId: "E774F988-391D-4062-868D-1BF6DF3384B8" }
}, F = (s) => `/hmi-assets/settings/detail-sound/${s}.png`, Ce = (s) => `/hmi-assets/settings/detail-sound/${s}-light.webp`, Se = "var(--hmi-text-secondary)", Ue = (s, t) => s.map((i, n) => ({ value: i, label: t[n] }));
function Fe() {
  const s = [
    ["interior", 0.04, 2, 0],
    ["fridge", -0.02, 1, 0],
    ["device", 0.02, 0.52, 0],
    ["lamp", -0.02, 0.52, 0],
    ["glow", 0, 2, 135],
    ["glow-soft", 0, 2, 138.6188214026187]
  ];
  return /* @__PURE__ */ e.jsx("svg", { width: "0", height: "0", "aria-hidden": "true", className: "hmi-sds-filter-definitions", children: /* @__PURE__ */ e.jsx("defs", { children: s.map(([t, i, n, a]) => /* @__PURE__ */ e.jsxs("filter", { id: `hmi-sds-${t}`, x: "-20%", y: "-20%", width: "140%", height: "140%", colorInterpolationFilters: "sRGB", children: [
    /* @__PURE__ */ e.jsx("feColorMatrix", { type: "hueRotate", values: a }),
    /* @__PURE__ */ e.jsx("feColorMatrix", { type: "saturate", values: n }),
    /* @__PURE__ */ e.jsxs("feComponentTransfer", { children: [
      /* @__PURE__ */ e.jsx("feFuncR", { type: "linear", slope: "1", intercept: i }),
      /* @__PURE__ */ e.jsx("feFuncG", { type: "linear", slope: "1", intercept: i }),
      /* @__PURE__ */ e.jsx("feFuncB", { type: "linear", slope: "1", intercept: i })
    ] }),
    t === "glow-soft" && /* @__PURE__ */ e.jsx("feGaussianBlur", { stdDeviation: "14.4814814814815" })
  ] }, t)) }) });
}
function Qt({ x: s, y: t, label: i, field: n, icon: a, snapshot: r, store: l }) {
  const c = r.values[n], h = c <= 50 ? c / 50 * 342 : 342 + (c - 50) / 50 * 326;
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-sds-volume", style: k(s, t, 676, 80), children: [
    /* @__PURE__ */ e.jsx("span", { className: "hmi-sds-volume-fill", style: { width: h } }),
    /* @__PURE__ */ e.jsx(z, { name: a, common: !0, className: "hmi-sds-volume-icon" }),
    /* @__PURE__ */ e.jsx("output", { "aria-hidden": "true", children: c }),
    /* @__PURE__ */ e.jsx(
      "input",
      {
        type: "range",
        min: "0",
        max: "100",
        step: "1",
        value: c,
        "aria-label": `${i}音量`,
        "aria-valuetext": `${c}${n === "mediaVolume" && r.session.muted ? "，已静音" : ""}`,
        onChange: (d) => l.set(n, Number(d.target.value))
      }
    )
  ] });
}
function Ot({ snapshot: s, store: t }) {
  const { values: i } = s, n = (a, r, l, c) => /* @__PURE__ */ e.jsx(S, { y: c ? l : l - 8, value: i[a], onChange: (h) => t.set(a, h), description: c, children: r }, a);
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-sds-page hmi-sds-volume-page", children: [
    /* @__PURE__ */ e.jsx(B, { title: "音源", y: 256, height: 388 }),
    [
      [440, 348, "媒体", "mediaVolume", "volume-media"],
      [1148, 348, "通话", "callVolume", "volume-call"],
      [440, 526, "语音", "voiceVolume", "volume-voice"],
      [1148, 526, "导航", "navigationVolume", "volume-navigation"]
    ].map(([a, r, l, c, h]) => /* @__PURE__ */ e.jsxs(Ee.Fragment, { children: [
      /* @__PURE__ */ e.jsx(N, { x: a, y: r, info: !1, children: l }),
      /* @__PURE__ */ e.jsx(Qt, { x: a, y: r + 66, label: l, field: c, icon: h, snapshot: s, store: t })
    ] }, c)),
    /* @__PURE__ */ e.jsx(B, { title: "舱内声音", y: 760, height: 1136 }),
    n("systemPromptSound", "系统提示音", 852, "屏幕按键反馈音、相机拍照提示音、通知提示音"),
    n("rearSeatbeltReminder", "后排安全带未系提醒", 1012, "为保障行车安全请系好安全带"),
    n("speedAdaptiveVolume", "音量随速", 1172, "车内媒体类应用音量，会随车速快慢自动调高或调低"),
    n("autoHoldPromptSound", "自动驻车激活提示音", 1332, "自动驻车功能激活时发出提示音"),
    n("gearPromptSound", "换挡提示音", 1492, "功能关闭后，切换挡位时不会发出提示音"),
    /* @__PURE__ */ e.jsx(L, { y: 1676 }),
    /* @__PURE__ */ e.jsx(N, { y: 1732, info: !1, children: "仪表提示音" }),
    /* @__PURE__ */ e.jsx(W, { y: 1798, width: 1030, label: "仪表提示音", items: Ue(["low", "middle", "high"], ["低", "中", "高"]), value: i.clusterPromptVolume, onChange: (a) => t.set("clusterPromptVolume", a) }),
    /* @__PURE__ */ e.jsx(_, { y: 1894, size: 20, lineHeight: 30, color: Se, children: "可控制转向灯提示音、智驾报警提示音、智驾播报音等" }),
    /* @__PURE__ */ e.jsx(B, { title: "媒体音量压低设置", y: 2012, height: 608 }),
    n("duckMediaForNavigation", "导航播报压低媒体音量", 2104),
    n("duckMediaForAssist", "驾驶辅助播报压低媒体音量", 2248),
    n("duckMediaForDoor", "开门时压低媒体音量", 2392),
    n("duckMediaForReverse", "倒车时压低媒体音量", 2536),
    /* @__PURE__ */ e.jsx(B, { title: "舱外声音", y: 2736, height: 192 }),
    n("pedestrianWarning", "低速行人警示", 2828, "附近无行人时可临时关闭，根据法规，下次上电默认开启"),
    /* @__PURE__ */ e.jsx(B, { title: "其他", y: 3044, height: 370 }),
    /* @__PURE__ */ e.jsx(N, { y: 3136, children: "驾驶辅助播报" }),
    /* @__PURE__ */ e.jsx(W, { y: 3202, width: 1030, label: "驾驶辅助播报", items: Ue(["off", "simple", "detailed"], ["关闭", "简洁", "详细"]), value: i.assistAnnouncement, onChange: (a) => t.set("assistAnnouncement", a) }),
    n("smartKeyReminder", "智能钥匙状态提醒", 3314, "检测钥匙不在车内或电量低时将进行语音播报")
  ] });
}
function je({ y: s, label: t, field: i, items: n, values: a, store: r, disabled: l = !1, onFeedback: c }) {
  return /* @__PURE__ */ e.jsx("div", { role: "group", "aria-label": t, children: n.map(([h, d, m], o) => /* @__PURE__ */ e.jsxs(
    "button",
    {
      type: "button",
      className: "hmi-sds-choice",
      style: k(440 + o % 3 * 236, s + Math.floor(o / 3) * 104, 204, 80),
      "aria-pressed": a[i] === h,
      disabled: l,
      onClick: () => {
        r.set(i, h), m && (c == null || c(`${d}：原稿未提供展开面板，当前仅保留本地选择。`));
      },
      children: [
        d,
        m && /* @__PURE__ */ e.jsx(z, { name: "dropdown-corner", className: "hmi-sds-corner" })
      ]
    },
    h
  )) });
}
function Vt() {
  const s = ie(F("sound-interior"), Ce("sound-interior")), t = `url(${Qe(F("sound-wave"))})`;
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-sds-art-clip", style: k(408, 316, 1448, 1492), children: [
    /* @__PURE__ */ e.jsx("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 536, top: -102, width: 1088, height: 1275 }, children: /* @__PURE__ */ e.jsx(M, { src: s, alt: "", draggable: "false", className: "hmi-sds-interior", fetchPriority: "high" }) }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-sds-sound-wave", style: { position: "absolute", left: 821, top: 317.8619334795338, width: 510, height: 287.056012426901, maskImage: t, WebkitMaskImage: t } }),
    /* @__PURE__ */ e.jsx(M, { src: F("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow-soft)" } }),
    /* @__PURE__ */ e.jsx(M, { src: F("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow)" } })
  ] });
}
function Yt({ snapshot: s, store: t, onFeedback: i }) {
  const { values: n } = s;
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-sds-page hmi-sds-effects-page", children: [
    /* @__PURE__ */ e.jsx(Fe, {}),
    /* @__PURE__ */ e.jsx(B, { title: "音效设置", y: 256, height: 1492 }),
    /* @__PURE__ */ e.jsx(Vt, {}),
    /* @__PURE__ */ e.jsx(N, { y: 348, info: !1, children: "音效模式" }),
    /* @__PURE__ */ e.jsx(je, { y: 414, label: "音效模式", field: "soundEffectMode", items: [
      ["hifi", "HIFI原声"],
      ["hall", "音乐厅"],
      ["cinema", "影院"],
      ["livehouse", "LiveHouse"],
      ["surround", "3D环绕"]
    ], values: n, store: t }),
    /* @__PURE__ */ e.jsx(_, { y: 614, size: 20, lineHeight: 30, color: Se, children: "根据您选择的模式，自动适应音场宽度，营造虚拟氛围" }),
    /* @__PURE__ */ e.jsx(L, { y: 700, width: 676 }),
    /* @__PURE__ */ e.jsx(N, { y: 756, info: !1, children: "声场聚焦" }),
    /* @__PURE__ */ e.jsx(S, { y: 822, value: n.intelligentSoundFocus, onChange: (a) => t.set("intelligentSoundFocus", a), description: "副驾和后排座位无人时，最佳听感区域自动调整为主驾", children: "智能声场" }),
    /* @__PURE__ */ e.jsx(je, { y: 974, label: "声场聚焦", field: "soundFocus", items: [
      ["driver", "主驾"],
      ["passenger", "副驾"],
      ["front", "前排"],
      ["rear", "后排"],
      ["all", "全部"],
      ["custom", "自定义", !0]
    ], values: n, store: t, disabled: n.intelligentSoundFocus, onFeedback: i }),
    /* @__PURE__ */ e.jsx(L, { y: 1214, width: 676 }),
    /* @__PURE__ */ e.jsx(N, { y: 1270, info: !1, children: "声场音色" }),
    /* @__PURE__ */ e.jsx(S, { y: 1336, value: n.aiMusicStyleAdaptation, onChange: (a) => t.set("aiMusicStyleAdaptation", a), description: "开启后，智能识别当前播放歌曲曲风并调整音效均衡器", children: "AI音乐曲风自动适配" }),
    /* @__PURE__ */ e.jsx(je, { y: 1488, label: "声场音色", field: "soundTone", items: [
      ["standard", "标准"],
      ["pop", "流行"],
      ["folk", "民谣"],
      ["electronic", "电子"],
      ["rock", "摇滚"],
      ["classic", "古典"],
      ["jazz", "爵士"],
      ["equalizer", "均衡器", !0]
    ], values: n, store: t, disabled: n.aiMusicStyleAdaptation, onFeedback: i })
  ] });
}
const Kt = [
  ["refrigeratorPower", "车载冰箱", 302, "device-fridge", 90, 5, "fridge"],
  ["fragrancePower", "智能香氛机", 466, "device-fragrance", 90, 5, "device"],
  ["robotVacuumPower", "扫地机器人", 776, "device-vacuum", 82, 9, "device"],
  ["deskLampPower", "智能台灯", 940, "device-lamp", 88, 6, "lamp"],
  ["livingRoomTvPower", "客厅电视", 1104, "device-tv", 92, 4, "device"]
];
function Zt({ snapshot: s, store: t, onFeedback: i }) {
  const n = ie(F("devices-interior"), Ce("devices-interior")), a = ie(F("devices-shadow"), Ce("devices-shadow"));
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-sds-page hmi-sds-devices-page", children: [
    /* @__PURE__ */ e.jsx(Fe, {}),
    /* @__PURE__ */ e.jsx(B, { title: "智能设备", y: 144, height: 1322 }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-sds-art-clip", style: k(408, 204, 1448, 1322), children: /* @__PURE__ */ e.jsxs("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 504, top: -245, width: 1200, height: 1406 }, children: [
      /* @__PURE__ */ e.jsx(M, { src: a, alt: "", draggable: "false", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } }),
      /* @__PURE__ */ e.jsx(M, { src: n, alt: "", draggable: "false", className: "hmi-sds-device-interior", fetchPriority: "high", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } })
    ] }) }),
    /* @__PURE__ */ e.jsx(N, { y: 236, info: !1, children: "车载设备" }),
    /* @__PURE__ */ e.jsx(N, { y: 710, info: !1, children: "智能家居" }),
    Kt.map(([r, l, c, h, d, m, o]) => /* @__PURE__ */ e.jsxs("div", { className: "hmi-sds-device", style: k(440, c, 676, 132), children: [
      /* @__PURE__ */ e.jsx(M, { src: F(h), alt: "", draggable: "false", className: "hmi-sds-device-art", style: { left: 32 + m, top: 16 + m, width: d, height: d, filter: `url(#hmi-sds-${o})` } }),
      /* @__PURE__ */ e.jsx("span", { className: "hmi-sds-device-name", children: l }),
      /* @__PURE__ */ e.jsx("span", { className: "hmi-sds-device-state", children: s.values[r] ? "已开启" : "已关机" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-sds-device-power", role: "switch", "aria-label": l, "aria-checked": s.values[r], onClick: () => {
        t.set(r, !s.values[r]), i("设备开关状态已更新；当前为本地原型。");
      }, children: /* @__PURE__ */ e.jsx(z, { name: "close", common: !0 }) })
    ] }, r)),
    /* @__PURE__ */ e.jsx(L, { y: 654, width: 676 }),
    /* @__PURE__ */ e.jsx(L, { y: 1292, width: 676 }),
    /* @__PURE__ */ e.jsx(N, { y: 1348, info: !1, children: "添加与管理设备" }),
    /* @__PURE__ */ e.jsx(Z, { y: 1414, width: 322, onClick: () => i("原稿未提供「添加设备」展开内容；当前仅保留入口。"), children: "添加设备" }),
    /* @__PURE__ */ e.jsx(Z, { x: 794, y: 1414, width: 322, onClick: () => i("原稿未提供「管理设备」展开内容；当前仅保留入口。"), children: "管理设备" })
  ] });
}
function Jt({ snapshot: s, store: t, onFeedback: i }) {
  const { values: n } = s;
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-sds-page hmi-sds-system-page", children: [
    /* @__PURE__ */ e.jsx(B, { title: "系统", y: 144, height: 604, children: /* @__PURE__ */ e.jsx($e, { name: "system", label: "整车版本信息车模" }) }),
    /* @__PURE__ */ e.jsx(N, { x: 468, y: 260, info: !1, children: "整车版本信息" }),
    /* @__PURE__ */ e.jsx(_, { x: 468, y: 326, size: 48, lineHeight: 62, weight: 600, children: "CAR OS 1.0.0" }),
    /* @__PURE__ */ e.jsx(_, { x: 468, y: 412, color: Se, children: "已是最新版本" }),
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-sds-version-link", style: k(644, 412, 96, 36), onClick: () => i("原稿未提供「查看详情」展开内容；当前仅保留入口。"), children: "查看详情" }),
    /* @__PURE__ */ e.jsx(S, { x: 468, y: 480, width: 1328, value: n.automaticUpdate, onChange: (a) => t.set("automaticUpdate", a), description: "开启后，下次有新版本时，车辆将在02:00进行升级", children: "自动升级" }),
    /* @__PURE__ */ e.jsx(S, { x: 468, y: 632, width: 1328, value: n.downloadUpdateWhenLocked, onChange: (a) => t.set("downloadUpdateWhenLocked", a), children: "锁车下载更新包" }),
    /* @__PURE__ */ e.jsx(B, { title: "安全", y: 864, height: 418 }),
    /* @__PURE__ */ e.jsx(N, { x: 468, y: 956, info: !1, children: "隐私安全" }),
    [1022, 1182].map((a, r) => /* @__PURE__ */ e.jsx(S, { x: 468, y: a, width: 1328, label: `信息隐藏${r ? "（第二处原稿入口）" : ""}`, value: n.hidePersonalInformation, onChange: (l) => t.set("hidePersonalInformation", l), description: "开启后，将隐藏电话、日程、导航行迹等信息", children: "信息隐藏" }, a)),
    /* @__PURE__ */ e.jsx(B, { title: "还原", y: 1398, height: 210 }),
    /* @__PURE__ */ e.jsx(N, { x: 468, y: 1490, info: !1, children: "恢复出厂" }),
    /* @__PURE__ */ e.jsx(Z, { x: 468, y: 1556, width: 322, onClick: () => i("当前仅为原型入口，不会清除设备、车辆或用户数据。"), children: "恢复出厂设置" })
  ] });
}
const Ft = {
  "sound/volume": { Component: Ot, height: 3598, sourceId: "0DC2A89D-51B6-4AC1-90C1-BCE0C4D2137B" },
  "sound/effects": { Component: Yt, height: 1932, sourceId: "218E38E6-43A3-408A-AA1D-B8CD28350117" },
  "devices/main": { Component: Zt, height: 1650, sourceId: "4DA50D53-CA38-4FFC-BA56-D8E18D9DC221" },
  "system/main": { Component: Jt, height: 1792, sourceId: "ECBC48EE-5E72-469A-A61A-809A8540F2F5" }
}, es = (s) => `/hmi-assets/settings/icons/${s}.svg`, ts = { quick: 2698, doors: 3560 }, ss = { ...Et, ...Xt, ...Ft }, Y = (s, t, i, n) => ({ left: s - 408, top: t - 128, width: i, height: n });
function he({ name: s, ...t }) {
  return /* @__PURE__ */ e.jsx("img", { "data-settings-icon": !0, src: es(s), draggable: "false", alt: "", ...t });
}
function se({ title: s, y: t, height: i }) {
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("h2", { className: "hmi-settings-section-title", style: Y(408, t, 1448, 36), children: s }),
    /* @__PURE__ */ e.jsx("div", { className: "hmi-settings-card", style: Y(408, t + 60, 1448, i) })
  ] });
}
function H({ children: s, y: t, info: i = !0 }) {
  return /* @__PURE__ */ e.jsxs("h3", { className: "hmi-setting-title", style: Y(440, t), children: [
    s,
    i && /* @__PURE__ */ e.jsx(he, { name: "info" })
  ] });
}
function X({ y: s, full: t = !1 }) {
  return /* @__PURE__ */ e.jsx("div", { className: "hmi-settings-divider", style: Y(440, s - 0.5, t ? 1416 : 1384, 1) });
}
function ke({ children: s, y: t }) {
  return /* @__PURE__ */ e.jsx("p", { className: "hmi-setting-hint", style: Y(440, t, 1384, 30), children: s });
}
function V({ children: s, label: t, x: i = 440, y: n, width: a = 320, icon: r, corner: l, onClick: c }) {
  return /* @__PURE__ */ e.jsxs("button", { type: "button", className: "hmi-setting-action", style: Y(i, n, a, 80), "aria-label": t || s, onClick: c, children: [
    r && /* @__PURE__ */ e.jsx(he, { name: r }),
    /* @__PURE__ */ e.jsx("span", { children: s }),
    l && /* @__PURE__ */ e.jsx(he, { className: "hmi-setting-corner", name: "dropdown-corner" })
  ] });
}
function et({ children: s, label: t, y: i, value: n, onChange: a, description: r, icon: l = !1 }) {
  return /* @__PURE__ */ e.jsxs("div", { className: `hmi-setting-toggle-row ${r ? "has-description" : ""}`, style: Y(440, i, 1384, 128), children: [
    /* @__PURE__ */ e.jsx("button", { className: "hmi-setting-toggle", type: "button", role: "switch", "aria-checked": n, "aria-label": t || s, onClick: () => a(!n), children: /* @__PURE__ */ e.jsx("span", {}) }),
    /* @__PURE__ */ e.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ e.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        l && /* @__PURE__ */ e.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ e.jsx(he, { name: "wiper-row" }) }),
        s
      ] }),
      r && /* @__PURE__ */ e.jsx("p", { children: r })
    ] })
  ] });
}
function tt({ label: s, items: t, value: i, onChange: n, y: a, width: r = 1384 }) {
  return /* @__PURE__ */ e.jsx("div", { className: "hmi-setting-segments", style: Y(440, a, r, 80), role: "group", "aria-label": s, children: t.map((l, c) => /* @__PURE__ */ e.jsx("button", { type: "button", "aria-pressed": i === c, onClick: () => n(c), children: l }, l)) });
}
function we({ label: s, value: t, onChange: i, y: n, min: a = 0, max: r = 100, width: l = 676 }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "hmi-setting-slider", style: Y(440, n, l, 80), children: [
    /* @__PURE__ */ e.jsx("span", { className: "hmi-slider-min", children: a === 0 ? "关闭" : `${a}%` }),
    /* @__PURE__ */ e.jsx("span", { className: "hmi-slider-max", children: a === 0 ? "开启" : `${r}%` }),
    /* @__PURE__ */ e.jsxs("output", { "aria-hidden": "true", style: { left: (l - 145) / 2 }, children: [
      t,
      "%"
    ] }),
    /* @__PURE__ */ e.jsx("input", { type: "range", "aria-label": s, "aria-valuetext": `${t}%`, min: a, max: r, step: 1, value: t, onChange: (c) => i(Number(c.target.value)) })
  ] });
}
function is({ values: s, store: t, onFeedback: i }) {
  const n = (a, r, l, c = {}) => /* @__PURE__ */ e.jsx(et, { y: l, value: s[a], onChange: (h) => t.set(a, h), ...c, children: r }, a);
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(se, { title: "后视镜与方向盘", y: 144, height: 514 }),
    /* @__PURE__ */ e.jsx(H, { y: 236, children: "后视镜" }),
    /* @__PURE__ */ e.jsx(V, { y: 302, corner: !0, onClick: () => i("后视镜调节：原稿未提供展开面板，待后续接入。"), children: "后视镜调节" }),
    /* @__PURE__ */ e.jsx(X, { y: 438, full: !0 }),
    /* @__PURE__ */ e.jsx(H, { y: 494, children: "方向盘按键自定义" }),
    /* @__PURE__ */ e.jsx(V, { y: 560, corner: !0, label: "方向盘按键自定义：音源切换", onClick: () => i("方向盘自定义按键当前为「音源切换」；原稿未提供其他选项。"), children: "音源切换" }),
    /* @__PURE__ */ e.jsx(ke, { y: 656, children: "您可以自定义方向盘按键功能，并通过方向盘左侧“自定义”按键实现该功能" }),
    /* @__PURE__ */ e.jsx(se, { title: "雨刮", y: 774, height: 496 }),
    /* @__PURE__ */ e.jsx(H, { y: 866, children: "雨刮灵敏度设置" }),
    /* @__PURE__ */ e.jsx(tt, { y: 932, label: "雨刮灵敏度设置", items: ["低", "较低", "标准", "较高"], value: s.wiperSensitivity, onChange: (a) => t.set("wiperSensitivity", a) }),
    /* @__PURE__ */ e.jsx(ke, { y: 1028, children: "灵敏度越高，雨刮响应越快" }),
    /* @__PURE__ */ e.jsx(X, { y: 1114 }),
    n("frontWiperMaintenance", "前雨刮维修模式", 1170, { icon: !0, description: "P挡下将拨杆调至OFF，雨刮移到挡风玻璃中间" }),
    /* @__PURE__ */ e.jsx(se, { title: "其他", y: 1386, height: 1128 }),
    /* @__PURE__ */ e.jsx(H, { y: 1478, children: "座椅迎宾" }),
    n("seatWelcome", "主驾座椅迎宾", 1536),
    /* @__PURE__ */ e.jsx(X, { y: 1712 }),
    /* @__PURE__ */ e.jsx(H, { y: 1768, children: "无线充电" }),
    n("wirelessCharging", "无线充电", 1826),
    /* @__PURE__ */ e.jsx(X, { y: 2002 }),
    /* @__PURE__ */ e.jsx(H, { y: 2058, children: "哨兵模式" }),
    n("sentry", "哨兵模式", 2116),
    /* @__PURE__ */ e.jsx(X, { y: 2292 }),
    /* @__PURE__ */ e.jsx(H, { y: 2348, children: "洗车模式" }),
    n("carWash", "洗车模式", 2414, { icon: !0, description: "可选择常规洗车或传送带洗车" })
  ] });
}
function ns({ values: s, vehicle: t, store: i, onFeedback: n }) {
  const a = (l, c, h, d) => /* @__PURE__ */ e.jsx(et, { y: h, label: d, value: s[l], onChange: (m) => i.set(l, m), children: c }, l), r = (l, c) => {
    i.command(l), n(c);
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(se, { title: "门窗", y: 144, height: 1378 }),
    /* @__PURE__ */ e.jsx(H, { y: 236, children: "车窗" }),
    /* @__PURE__ */ e.jsx(V, { y: 302, width: 322, icon: "windows-open", onClick: () => r("windows.open", "车窗状态：全部打开。"), children: "车窗全开" }),
    /* @__PURE__ */ e.jsx(V, { x: 794, y: 302, width: 322, icon: "windows-close", onClick: () => r("windows.close", "车窗状态：全部关闭。"), children: "车窗全关" }),
    /* @__PURE__ */ e.jsx(V, { x: 1148, y: 302, width: 322, icon: "vent", onClick: () => r("windows.vent", "车窗状态：通风。"), children: "车窗通风" }),
    a("autoCloseWindows", "锁车自动升窗", 398),
    /* @__PURE__ */ e.jsx(X, { y: 574 }),
    /* @__PURE__ */ e.jsx(H, { y: 630, children: "天窗" }),
    /* @__PURE__ */ e.jsx(we, { label: "天窗开度", y: 696, value: s.sunroof, onChange: (l) => i.set("sunroof", l) }),
    /* @__PURE__ */ e.jsx(V, { x: 1148, y: 696, width: 322, icon: "vent", onClick: () => r("sunroof.vent", "天窗状态：通风。"), children: "天窗通风" }),
    /* @__PURE__ */ e.jsx(X, { y: 832 }),
    /* @__PURE__ */ e.jsx(H, { y: 888, children: "遮阳帘" }),
    /* @__PURE__ */ e.jsx(we, { label: "遮阳帘开度", y: 954, value: s.sunshade, onChange: (l) => i.set("sunshade", l) }),
    /* @__PURE__ */ e.jsx(X, { y: 1090 }),
    /* @__PURE__ */ e.jsx(H, { y: 1146, children: "后备箱" }),
    /* @__PURE__ */ e.jsx(V, { y: 1212, width: 322, icon: "trunk-open", onClick: () => r("trunk.open", "后备箱状态：打开。"), children: "后备箱开启" }),
    /* @__PURE__ */ e.jsx(V, { x: 794, y: 1212, width: 322, icon: "trunk-close", onClick: () => r("trunk.close", "后备箱状态：关闭。"), children: "后备箱关闭" }),
    /* @__PURE__ */ e.jsx(X, { y: 1348 }),
    /* @__PURE__ */ e.jsx(H, { y: 1404, children: "后备箱高度预设" }),
    /* @__PURE__ */ e.jsx(we, { label: "后备箱高度预设", y: 1470, min: 40, width: 672, value: s.trunkHeight, onChange: (l) => i.set("trunkHeight", l) }),
    /* @__PURE__ */ e.jsx(se, { title: "车锁", y: 1638, height: 802 }),
    /* @__PURE__ */ e.jsx(H, { y: 1730, children: "中控锁" }),
    /* @__PURE__ */ e.jsx(V, { y: 1796, icon: "lock", label: "上锁", onClick: () => r("lock", "车辆状态：已上锁。"), children: "上锁" }),
    /* @__PURE__ */ e.jsx(X, { y: 1932 }),
    /* @__PURE__ */ e.jsx(H, { y: 1988, children: "解锁设置" }),
    /* @__PURE__ */ e.jsx(tt, { label: "解锁设置", y: 2054, width: 676, items: ["主驾解锁", "四门解锁"], value: s.unlockMode === "driver" ? 0 : 1, onChange: (l) => i.set("unlockMode", l === 0 ? "driver" : "all") }),
    /* @__PURE__ */ e.jsx(ke, { y: 2150, children: "当用户在车外使用有效钥匙解锁时，解锁对应车门" }),
    a("parkUnlock", "P挡解锁", 2204),
    a("unlockHorn", "解锁鸣笛", 2348),
    /* @__PURE__ */ e.jsx(se, { title: "钥匙", y: 2556, height: 820 }),
    /* @__PURE__ */ e.jsx(H, { y: 2648, children: "远程钥匙" }),
    a("remoteApproachUnlock", "近车自动解锁", 2706, "远程钥匙：近车自动解锁"),
    a("remoteLeaveLock", "离车自动上锁", 2850, "远程钥匙：离车自动上锁"),
    /* @__PURE__ */ e.jsx(X, { y: 3026 }),
    /* @__PURE__ */ e.jsx(H, { y: 3082, children: "蓝牙钥匙" }),
    a("bluetoothApproachUnlock", "近车自动解锁", 3140, "蓝牙钥匙：近车自动解锁"),
    a("bluetoothLeaveLock", "离车自动上锁", 3284, "蓝牙钥匙：离车自动上锁")
  ] });
}
function ms({ open: s, page: t, onPageChange: i, store: n, snapshot: a, onFeedback: r }) {
  const l = w.useRef(null), c = w.useRef(null), h = w.useRef(null), d = a.values.systemTheme === "light", m = fe.find((g) => g.key === t) || fe[0], o = a.navigation.subpages[m.key] || m.tabs[0].key, x = a.values.drivingMode, f = m.tabs, y = w.useRef(null), v = f.length > 1, C = t === "quick" || t === "doors", A = rt[`${m.key}/${o}`], u = ss[`${m.key}/${o}`], $ = u == null ? void 0 : u.Component, p = (u == null ? void 0 : u.originY) ?? (v ? 220 : 128);
  w.useEffect(() => () => clearTimeout(h.current), [s]), w.useEffect(() => {
    if (s)
      return lt(
        Re(m.key, o, d, x),
        ot(m.key, o, d, x)
      );
  }, [s, m.key, o, d, x]);
  const G = (g, E, R = !1) => {
    if (clearTimeout(h.current), !s || g === m.key && E === o) return;
    const U = Re(g, E, d, x);
    U.length && (R ? Me(U, "high") : h.current = setTimeout(() => Me(U), 100));
  }, Q = (g, E) => ({
    onPointerEnter: (R) => {
      R.pointerType === "mouse" && G(g, E);
    },
    onPointerLeave: () => clearTimeout(h.current),
    onPointerDown: () => G(g, E, !0),
    onFocus: (R) => {
      R.currentTarget.matches(":focus-visible") && G(g, E);
    }
  });
  w.useLayoutEffect(() => {
    if (!s) {
      y.current = null;
      return;
    }
    const g = l.current;
    g.scrollTop = n.getScroll(m.key, o);
    const E = f.findIndex((R) => R.key === o);
    if (y.current) {
      const R = y.current.category === m.key ? Math.sign(E - y.current.index) : 0;
      g.style.setProperty("--settings-offset", R * 16 + "px"), g.dataset.arrive = "true";
    } else
      delete g.dataset.arrive;
    y.current = { category: m.key, index: E };
  }, [m.key, o, s, n, f]), w.useLayoutEffect(() => {
    if (!s) return;
    const g = c.current, E = g == null ? void 0 : g.querySelector('[aria-current="page"]');
    E && (g.scrollTop = Math.max(0, E.offsetTop + E.offsetHeight - g.clientHeight));
  }, [m.key, s]);
  const P = (g) => {
    var U;
    const E = f.findIndex((b) => b.key === o), R = g.key === "Home" ? 0 : g.key === "End" ? f.length - 1 : g.key === "ArrowRight" ? (E + 1) % f.length : g.key === "ArrowLeft" ? (E + f.length - 1) % f.length : -1;
    R < 0 || (g.preventDefault(), i(m.key, f[R].key), (U = g.currentTarget.querySelectorAll('[role="tab"]')[R]) == null || U.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ e.jsx(Te.Provider, { value: d, children: /* @__PURE__ */ e.jsxs("section", { className: "hmi-settings", "aria-label": "车辆设置", inert: !s, hidden: !s, children: [
    /* @__PURE__ */ e.jsx("h1", { className: "hmi-settings-title", children: "设置" }),
    /* @__PURE__ */ e.jsx("nav", { className: "hmi-settings-nav", "aria-label": "设置分类", ref: c, children: fe.map(({ key: g, title: E, tabs: R }) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        "aria-current": t === g ? "page" : void 0,
        ...Q(g, a.navigation.subpages[g] || R[0].key),
        onClick: () => i(g),
        children: [
          /* @__PURE__ */ e.jsx(he, { name: `nav-${g}` }),
          /* @__PURE__ */ e.jsx("span", { children: E })
        ]
      },
      g
    )) }),
    v && /* @__PURE__ */ e.jsx("div", { className: "hmi-settings-tabs", role: "tablist", "aria-label": `${m.title}分类`, onKeyDown: P, children: f.map((g) => /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        id: `hmi-tab-${m.key}-${g.key}`,
        "aria-selected": o === g.key,
        "aria-controls": "hmi-settings-page",
        tabIndex: o === g.key ? 0 : -1,
        ...Q(m.key, g.key),
        onClick: () => i(m.key, g.key),
        children: g.title
      },
      g.key
    )) }),
    /* @__PURE__ */ e.jsx(
      "div",
      {
        id: "hmi-settings-page",
        className: `hmi-settings-scroll${v ? " has-tabs" : ""}`,
        ref: l,
        style: u != null && u.originY ? { top: p, height: 980 - p } : void 0,
        role: v ? "tabpanel" : "region",
        "aria-label": `${m.title}设置内容`,
        tabIndex: 0,
        onScroll: (g) => {
          s && n.setScroll(m.key, o, g.currentTarget.scrollTop);
        },
        children: C ? /* @__PURE__ */ e.jsx("div", { className: "hmi-settings-long-content", style: { height: ts[t] - 228 }, children: t === "quick" ? /* @__PURE__ */ e.jsx(is, { ...a, store: n, onFeedback: r }) : /* @__PURE__ */ e.jsx(ns, { ...a, store: n, onFeedback: r }) }) : $ ? /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "hmi-detail-content",
            "data-source-page": u.sourceId,
            style: { height: u.height - p - 100, "--hmi-settings-origin-y": `${p}px` },
            children: /* @__PURE__ */ e.jsx($, { snapshot: a, store: n, onFeedback: r })
          }
        ) : /* @__PURE__ */ e.jsx(vt, { page: A, snapshot: a, store: n, onFeedback: r })
      },
      m.key + "/" + o
    )
  ] }) });
}
const Le = "/hmi-assets/apps-20261112/weather/", I = (s, t, i, n) => ({ position: "absolute", left: s, top: t, width: i, height: n }), as = [
  ["20:00", "sunny", 22, 100, 890, 906],
  ["21:00", "sunny", 21, 329, 877, 893],
  ["22:00", "cloudy", 16, 557, 903, 919],
  ["23:00", "fog", 17, 786, 904, 923],
  ["00:00", "snow", 20, 1014, 892, 908],
  ["01:00", "night-heavy-rain", 12, 1243, 948, 964],
  ["02:00", "night-rain", 16, 1471, 918, 934],
  ["03:00", "night-cloudy", 18, 1700, 913, 929]
], rs = [
  ["昨天", "08/19", "cloudy", "多云"],
  ["今天", "08/20", "sunny", "晴"],
  ["明天", "08/21", "rain", "小雨"],
  ["周二", "08/22", "sunny", "晴"],
  ["周三", "08/23", "fog", "雾"],
  ["周四", "08/24", "thunder-hail", "雷阵雨"],
  ["周五", "08/25", "sunny", "晴"],
  ["周六", "08/26", "hurricane", "飓风"]
], ls = [
  ["car-wash", "不宜洗车", "洗车指数"],
  ["cold", "少发感冒", "感冒指数"],
  ["exercise", "建议运动", "运动指数"],
  ["clothing", "宜穿短袖", "穿衣指数"],
  ["traffic", "较为拥堵", "交通指数"]
];
function ze() {
  return /* @__PURE__ */ e.jsx(
    M,
    {
      className: "hmi-weather-background",
      src: Ie[0][0],
      candidates: Ie,
      sizes: ct,
      alt: "",
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function j({ x: s, y: t, width: i, size: n = 28, line: a = 42, weight: r = 400, dim: l = !1, center: c = !1, children: h, style: d }) {
  return /* @__PURE__ */ e.jsx("span", { className: "hmi-weather-text", style: { ...I(s, t, i, a), fontSize: n, lineHeight: `${a}px`, fontWeight: r, color: l ? "rgb(255 255 255 / .6)" : void 0, textAlign: c ? "center" : "left", ...d }, children: h });
}
function q({ name: s, x: t, y: i, size: n = 48, dim: a = !1 }) {
  return /* @__PURE__ */ e.jsx("img", { className: "hmi-weather-image", src: Ae(`${Le}${s}.svg`), alt: "", draggable: "false", style: { ...I(t, i, n, n), opacity: a ? 0.6 : 1 } });
}
function Ge({ name: s, x: t, y: i }) {
  return /* @__PURE__ */ e.jsx(M, { className: "hmi-weather-image", src: `${Le}${s}.png`, alt: "", draggable: "false", style: I(t, i, 74, 74) });
}
function be({ y: s, height: t, icon: i, title: n, divider: a = !0 }) {
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("div", { className: "hmi-weather-panel", style: I(40, s, 1840, t) }),
    /* @__PURE__ */ e.jsx(q, { name: i, x: 72, y: s + 16, dim: !0 }),
    /* @__PURE__ */ e.jsx(j, { x: 128, y: s + 19, width: 240, dim: !0, children: n }),
    a && /* @__PURE__ */ e.jsx("div", { className: "hmi-weather-divider", style: I(41, s + 79, 1838, 1) })
  ] });
}
function us({ onClose: s, onFeedback: t }) {
  const [i, n] = w.useState(!1), a = (r) => t == null ? void 0 : t(r);
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "hmi-weather-app",
      "data-scrolled": i,
      "aria-label": "天气",
      "data-source-frame": "DC0C9F83-D316-4B60-9462-28CC89ABC1BE",
      onKeyDown: (r) => {
        r.key === "Escape" && (r.preventDefault(), r.stopPropagation(), s == null || s());
      },
      children: [
        /* @__PURE__ */ e.jsx(ze, {}),
        /* @__PURE__ */ e.jsx("div", { className: "hmi-weather-scroll", onScroll: (r) => n(r.currentTarget.scrollTop > 0), tabIndex: 0, "aria-label": "天气详情，可上下滚动", children: /* @__PURE__ */ e.jsxs("div", { className: "hmi-weather-canvas", children: [
          /* @__PURE__ */ e.jsx(ze, {}),
          /* @__PURE__ */ e.jsxs("button", { className: "hmi-weather-location", style: I(40, 103, 218, 66), onClick: () => a("当前展示原稿中的浦东新区天气示例，城市切换尚未接入。"), "aria-label": "切换城市，当前浦东新区", children: [
            /* @__PURE__ */ e.jsx(q, { name: "location", x: 16, y: 13, size: 40 }),
            /* @__PURE__ */ e.jsx(j, { x: 64, y: 15, width: 110, size: 24, line: 36, children: "浦东新区" }),
            /* @__PURE__ */ e.jsx(q, { name: "dropdown", x: 178, y: 21, size: 24 })
          ] }),
          /* @__PURE__ */ e.jsxs("button", { className: "hmi-weather-button", style: I(318, 112, 120, 48), onClick: () => a("城市搜索尚未接入；当前保留原稿天气示例。"), children: [
            /* @__PURE__ */ e.jsx(q, { name: "search", x: 0, y: 0 }),
            /* @__PURE__ */ e.jsx(j, { x: 64, y: 3, width: 56, children: "搜索" })
          ] }),
          /* @__PURE__ */ e.jsxs("button", { className: "hmi-weather-button", style: I(1641, 112, 239, 48), onClick: () => a("当前为原稿天气示例，尚未接入实时天气服务。"), "aria-label": "刷新天气，上次更新23点56分", children: [
            /* @__PURE__ */ e.jsx(q, { name: "refresh", x: 0, y: 0 }),
            /* @__PURE__ */ e.jsx(j, { x: 56, y: 6, width: 183, size: 24, line: 36, children: "上次更新：23:56" })
          ] }),
          /* @__PURE__ */ e.jsx(j, { x: 40, y: 236, width: 289, size: 180, line: 200, weight: 600, children: "32°" }),
          /* @__PURE__ */ e.jsx("button", { className: "hmi-weather-alert", style: I(369, 266, 140, 38), onClick: () => a("原稿示例：台风蓝色预警。当前未接入实时预警服务。"), children: /* @__PURE__ */ e.jsx(j, { x: 10, y: 4, width: 120, size: 20, line: 30, children: "台风蓝色预警" }) }),
          /* @__PURE__ */ e.jsx(j, { x: 369, y: 328, width: 112, children: "晴转多云" }),
          /* @__PURE__ */ e.jsx(j, { x: 369, y: 374, width: 120, children: "17°-32°" }),
          /* @__PURE__ */ e.jsx(q, { name: "air", x: 638, y: 268 }),
          /* @__PURE__ */ e.jsx(j, { x: 694, y: 271, width: 112, children: "空气质量" }),
          /* @__PURE__ */ e.jsx("span", { className: "hmi-weather-aqi hmi-weather-aqi-severe", style: I(875, 273, 123, 38), children: /* @__PURE__ */ e.jsx(j, { x: 10, y: 4, width: 103, size: 20, line: 30, children: "＞300 严重" }) }),
          /* @__PURE__ */ e.jsx(q, { name: "pm", x: 638, y: 356 }),
          /* @__PURE__ */ e.jsx(j, { x: 694, y: 359, width: 160, children: "车外PM2.5" }),
          /* @__PURE__ */ e.jsx("span", { className: "hmi-weather-aqi", style: I(938, 361, 60, 38), children: /* @__PURE__ */ e.jsx(j, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) }),
          /* @__PURE__ */ e.jsx(q, { name: "uv", x: 1079, y: 268 }),
          /* @__PURE__ */ e.jsx(j, { x: 1135, y: 271, width: 140, children: "紫外线指数" }),
          /* @__PURE__ */ e.jsx(j, { x: 1383, y: 271, width: 56, children: "中等" }),
          /* @__PURE__ */ e.jsx(q, { name: "visibility", x: 1079, y: 356 }),
          /* @__PURE__ */ e.jsx(j, { x: 1135, y: 359, width: 84, children: "能见度" }),
          /* @__PURE__ */ e.jsx(j, { x: 1371, y: 359, width: 68, children: "10km" }),
          /* @__PURE__ */ e.jsx(q, { name: "uv", x: 1520, y: 268 }),
          /* @__PURE__ */ e.jsx(j, { x: 1576, y: 271, width: 56, children: "风" }),
          /* @__PURE__ */ e.jsx(j, { x: 1740, y: 271, width: 140, children: "西南风13级" }),
          /* @__PURE__ */ e.jsx(q, { name: "visibility", x: 1520, y: 356 }),
          /* @__PURE__ */ e.jsx(j, { x: 1576, y: 359, width: 56, children: "气压" }),
          /* @__PURE__ */ e.jsx(j, { x: 1754, y: 359, width: 126, children: "1,004 hPa" }),
          [1038, 1479].map((r) => /* @__PURE__ */ e.jsx("div", { className: "hmi-weather-divider", style: I(r, 268, 1, 136) }, r)),
          /* @__PURE__ */ e.jsx(be, { y: 476, height: 574, icon: "hourly", title: "24小时天气" }),
          /* @__PURE__ */ e.jsx(q, { name: "sunrise", x: 1546, y: 492, dim: !0 }),
          /* @__PURE__ */ e.jsx(j, { x: 1602, y: 495, width: 80, dim: !0, children: "5:30" }),
          /* @__PURE__ */ e.jsx(q, { name: "sunset", x: 1721, y: 492, dim: !0 }),
          /* @__PURE__ */ e.jsx(j, { x: 1777, y: 495, width: 80, dim: !0, children: "18:30" }),
          /* @__PURE__ */ e.jsx("div", { className: "hmi-weather-chart", style: I(40, 870, 1840, 160), children: /* @__PURE__ */ e.jsx("img", { src: Ae(`${Le}temperature-curve.svg`), alt: "", draggable: "false", style: I(120, 8, 1733, 80) }) }),
          as.map(([r, l, c, h, d, m]) => /* @__PURE__ */ e.jsxs(Ee.Fragment, { children: [
            /* @__PURE__ */ e.jsx(j, { x: h, y: 628, width: 120, size: 32, line: 48, weight: 600, center: !0, children: r }),
            /* @__PURE__ */ e.jsx(Ge, { name: l, x: h + 23, y: 692 }),
            /* @__PURE__ */ e.jsx(j, { x: h, y: 782, width: 120, size: 32, line: 48, center: !0, dim: !0, children: "3级" }),
            /* @__PURE__ */ e.jsx("span", { className: "hmi-weather-chart-point", style: I(h + 54, d, 12, 12) }),
            /* @__PURE__ */ e.jsxs(j, { x: h, y: m, width: 120, size: 32, line: 48, center: !0, children: [
              c,
              "°"
            ] })
          ] }, r)),
          /* @__PURE__ */ e.jsx(be, { y: 1090, height: 740, icon: "daily", title: "15天天气" }),
          rs.map(([r, l, c, h], d) => /* @__PURE__ */ e.jsxs("div", { className: `hmi-weather-day${d === 0 ? " is-past" : ""}`, style: I(100 + d * 1600 / 7, 1202, 120, 628), children: [
            /* @__PURE__ */ e.jsx(j, { x: 0, y: 40, width: 120, size: 32, line: 48, weight: 600, center: !0, children: r }),
            /* @__PURE__ */ e.jsx(j, { x: 0, y: 96, width: 120, size: 32, line: 48, dim: !0, center: !0, children: l }),
            /* @__PURE__ */ e.jsx(Ge, { name: c, x: 23, y: 160 }),
            /* @__PURE__ */ e.jsx(j, { x: 0, y: 238, width: 120, size: 32, line: 48, center: !0, children: h }),
            /* @__PURE__ */ e.jsx(j, { x: 0, y: 310, width: 120, weight: 600, center: !0, children: "32°" }),
            /* @__PURE__ */ e.jsx("span", { className: "hmi-weather-temperature-track", style: I(54, 368, 12, 108), children: /* @__PURE__ */ e.jsx("span", {}) }),
            /* @__PURE__ */ e.jsx(j, { x: 0, y: 492, width: 120, weight: 600, center: !0, children: "12°" }),
            /* @__PURE__ */ e.jsx("span", { className: "hmi-weather-aqi", style: I(30, 550, 60, 38), children: /* @__PURE__ */ e.jsx(j, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) })
          ] }, l)),
          /* @__PURE__ */ e.jsx(be, { y: 1870, height: 284, icon: "lifestyle", title: "生活指数", divider: !1 }),
          ls.map(([r, l, c], h) => /* @__PURE__ */ e.jsxs("button", { className: "hmi-weather-index", style: I(80 + h * 360, 1966, 320, 148), onClick: () => a(`${c}原稿示例：${l}。详细服务尚未接入。`), children: [
            /* @__PURE__ */ e.jsx(q, { name: r, x: 24, y: 34, size: 80, dim: !0 }),
            /* @__PURE__ */ e.jsx(j, { x: 112, y: 33, width: 196, weight: 600, children: l }),
            /* @__PURE__ */ e.jsx(j, { x: 112, y: 79, width: 196, size: 24, line: 36, dim: !0, children: c })
          ] }, r))
        ] }) })
      ]
    }
  );
}
const oe = "/hmi-assets/apps-20261112/surround/", qe = /* @__PURE__ */ new WeakMap();
function te({ name: s, selected: t = !1, className: i = "" }) {
  return /* @__PURE__ */ e.jsx("img", { className: `hmi-surround-icon ${i}`, src: Ae(`${oe}${s}${t ? "-selected" : ""}.svg`), alt: "", draggable: "false" });
}
function Xe({ value: s, onChange: t, kind: i, label: n }) {
  const a = i === "camera" ? ["前视", "后视"] : ["前轮视角", "后轮视角"];
  return /* @__PURE__ */ e.jsx("div", { className: `hmi-surround-choices hmi-surround-choices-${i}`, role: "group", "aria-label": n, children: ["front", "rear"].map((r, l) => /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-surround-choice", "aria-label": a[l], "aria-pressed": s === r, onClick: () => t(r), children: /* @__PURE__ */ e.jsx(te, { name: `${i}-${r}`, selected: s === r }) }, r)) });
}
function gs({ scene: s, vehicleSnapshot: t, onClose: i, onOverhead: n, onFeedback: a }) {
  const [r, l] = w.useState(() => qe.get(s) || { camera: "front", wheel: "rear" }), c = (d, m) => {
    l((o) => {
      const x = { ...o, [d]: m };
      return s && typeof s == "object" && qe.set(s, x), x;
    }), d === "camera" ? a == null || a(m === "front" ? "已选择前视；当前显示原稿停车场静态示意，尚未接入摄像头。" : "已选择后视；原稿未提供后视画面，当前仍保留前视静态示意。") : a == null || a(m === "front" ? "已选择前轮视角；对应画面待补充，当前保留原稿地面静态示意。" : "已选择后轮视角；当前为原稿地面静态示意，正式车辆尚未接入。");
  }, h = (d) => {
    d.key === "Escape" && i && (d.preventDefault(), d.stopPropagation(), i());
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "hmi-surround-app",
      "aria-label": "360全景静态示意",
      "data-static-camera-reference": "true",
      "data-scene-id": (s == null ? void 0 : s.id) || (t == null ? void 0 : t.id),
      onKeyDown: h,
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "hmi-surround-overhead", "aria-label": "俯视地面示意，正式车辆待接入", role: "img", children: /* @__PURE__ */ e.jsx(M, { className: "hmi-surround-ground", src: `${oe}ground.png`, designWidth: 610, alt: "", draggable: "false", fetchPriority: "high" }) }),
        /* @__PURE__ */ e.jsx("div", { className: "hmi-surround-front", role: "img", "aria-label": "原稿前视停车场静态示意", children: /* @__PURE__ */ e.jsx(M, { className: "hmi-surround-front-image", src: `${oe}camera-front.png`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "hmi-surround-wheels", role: "img", "aria-label": "原稿近轮地面静态示意，车辆局部待接入", children: [
          /* @__PURE__ */ e.jsx(M, { className: "hmi-surround-wheel-left-image", src: `${oe}wheel-left-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ e.jsx(M, { className: "hmi-surround-wheel-right-image", src: `${oe}wheel-right-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ e.jsx("div", { className: "hmi-surround-wheel-divider" })
        ] }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-mirror", "aria-label": "后视镜调节", onClick: () => a == null ? void 0 : a("已记录后视镜调节意图；原稿未提供调节面板。"), children: /* @__PURE__ */ e.jsx(te, { name: "mirror" }) }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-settings", "aria-label": "全景设置", onClick: () => a == null ? void 0 : a("已记录全景设置意图；原稿未提供设置面板。"), children: /* @__PURE__ */ e.jsx(te, { name: "settings" }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "hmi-surround-view-tools", children: [
          /* @__PURE__ */ e.jsxs("button", { type: "button", "aria-label": "俯视视角选择", onClick: n, children: [
            /* @__PURE__ */ e.jsx(te, { name: "top-view" }),
            /* @__PURE__ */ e.jsx(te, { name: "corner", className: "hmi-surround-corner" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "hmi-surround-view-divider" }),
          /* @__PURE__ */ e.jsx("button", { type: "button", "aria-label": "智能泊车", onClick: () => a == null ? void 0 : a("已记录智能泊车意图；当前为静态界面原型，未连接车辆控制。"), children: /* @__PURE__ */ e.jsx(te, { name: "auto-park" }) })
        ] }),
        /* @__PURE__ */ e.jsx(Xe, { kind: "camera", label: "摄像头方向", value: r.camera, onChange: (d) => c("camera", d) }),
        /* @__PURE__ */ e.jsx("h1", { className: "hmi-surround-view-title", children: "标准视角丨前视" }),
        /* @__PURE__ */ e.jsx(Xe, { kind: "wheel", label: "近轮视角", value: r.wheel, onChange: (d) => c("wheel", d) })
      ]
    }
  );
}
export {
  ds as AppCenterApp,
  hs as ClimateApp,
  cs as SeatApp,
  ms as Settings,
  gs as SurroundApp,
  us as WeatherApp
};
