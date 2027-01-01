// DynamicNotch - Dynamic Island style pill overlay for all iPhones (best-effort).
// Safe: UIView overlay, lightweight hooks, no blocks, no per-frame heavy work.
log("DynamicNotch loading on", device.model, "iOS", device.system);

let on = true;
let pill = null;
let label = null;
let containerWindow = null;
let hideTimer = null;
let currentW = 126;
let currentH = 36;
let expanded = false;

function num(key, fb) { const v = Number(pref(key)); return isFinite(v) ? v : fb; }
function bool(key) { return !!pref(key); }

function screenW() {
  try { return Number(device.width) || 390; } catch (e) { return 390; }
}

function presetDims() {
  const p = String(pref("preset") || "Auto");
  const w = screenW();
  if (p === "Notch (iPhone X-14)") return {w: 150, h: 34, top: 6};
  if (p === "Dynamic Island (15+ Pro)") return {w: 126, h: 37, top: 11};
  if (p === "Small iPhone") return {w: 118, h: 34, top: 6};
  if (p === "Large iPhone") return {w: 132, h: 38, top: 12};
  // Auto: guess by width
  if (w <= 375) return {w: 118, h: 34, top: 6};
  if (w >= 430) return {w: 132, h: 38, top: 12};
  return {w: 126, h: 36, top: 10};
}
function cfgW(){ const d=presetDims(); return num("width", d.w); }
function cfgH(){ const d=presetDims(); return num("height", d.h); }
function cfgTop(){ const d=presetDims(); return num("top", d.top); }

function findWindow() {
  try {
    const app = cls("UIApplication").sharedApplication();
    if (!app) return null;
    // Prefer keyWindow / windows[0]
    try { const kw = app.keyWindow(); if (kw) return kw; } catch (e) {}
    try {
      const wins = app.windows();
      if (wins && wins.count && wins.count() > 0) return wins.objectAtIndex_(0);
    } catch (e) {}
  } catch (e) {}
  return null;
}

function ensurePill() {
  try {
    if (pill) return pill;
    containerWindow = findWindow();
    if (!containerWindow) return null;

    const w = cfgW();
    const h = cfgH();
    const top = cfgTop();
    const x = (screenW() - w) / 2;

    pill = cls("UIView").alloc().initWithFrame_([x, top, w, h]);
    if (!pill) return null;

    const black = cls("UIColor").blackColor();
    pill.setBackgroundColor_(black);
    pill.setAlpha_(Math.max(0.4, Math.min(1, num("opacity", 96) / 100)));
    try {
      const layer = pill.layer();
      layer.setCornerRadius_(num("corner", 18));
      layer.setMasksToBounds_(1);
      try { layer.setBorderWidth_(0.5); } catch (e) {}
      try {
        const bc = cls("UIColor").colorWithWhite_alpha_(1, 0.12);
        layer.setBorderColor_(bc.CGColor());
      } catch (e) {}
    } catch (e) {}

    // label
    try {
      label = cls("UILabel").alloc().initWithFrame_([8, 0, w - 16, h]);
      label.setText_("");
      label.setTextAlignment_(1);
      const white = cls("UIColor").whiteColor();
      label.setTextColor_(white);
      try {
        const font = cls("UIFont").systemFontOfSize_weight_(12, 0.3);
        if (font) label.setFont_(font);
      } catch (e) {}
      pill.addSubview_(label);
    } catch (e) {}

    try { containerWindow.addSubview_(pill); } catch (e) {
      try { containerWindow.insertSubview_atIndex_(pill, 999); } catch (e2) {}
    }
    whenGone(pill, "removeFromSuperview", 0);
    currentW = w; currentH = h; expanded = false;
    return pill;
  } catch (e) {
    log("DynamicNotch ensurePill error", e);
    return null;
  }
}

function layoutPill(w, h, animateLike) {
  try {
    if (!pill) return;
    const top = num("top", 10);
    const x = (screenW() - w) / 2;
    // No animation blocks available; step with a few after() frames for smoothness.
    const steps = animateLike ? 6 : 1;
    const start = pill.frame ? pill.frame() : [x, top, currentW, currentH];
    const sx = Number(start[0]) || x;
    const sy = Number(start[1]) || top;
    const sw = Number(start[2]) || currentW;
    const sh = Number(start[3]) || currentH;
    for (let i = 1; i <= steps; i++) {
      ((step) => {
        after(step * 0.02, () => {
          try {
            if (!pill) return;
            const t = step / steps;
            const nx = sx + (x - sx) * t;
            const ny = sy + (top - sy) * t;
            const nw = sw + (w - sw) * t;
            const nh = sh + (h - sh) * t;
            pill.setFrame_([nx, ny, nw, nh]);
            if (label) label.setFrame_([8, 0, nw - 16, nh]);
            try { pill.layer().setCornerRadius_(Math.min(nw, nh) / 2); } catch (e) {}
          } catch (e) {}
        });
      })(i);
    }
    currentW = w; currentH = h;
  } catch (e) {}
}

function setLabelText(text) {
  try {
    if (!label) return;
    if (!bool("showName")) { label.setText_(""); return; }
    label.setText_(String(text || ""));
  } catch (e) {}
}

function showPulse(name) {
  try {
    if (!on || !bool("enabled")) return;
    ensurePill();
    if (!pill) return;
    pill.setHidden_(0);
    pill.setAlpha_(Math.max(0.4, Math.min(1, num("opacity", 96) / 100)));
    setLabelText(name || "");
    if (bool("expandOnLaunch")) {
      expanded = true;
      layoutPill(Math.min(cfgW() + 70, screenW() - 40), Math.max(cfgH(), 40), true);
      after(1.4, () => {
        try {
          if (!pill) return;
          setLabelText("");
          layoutPill(cfgW(), cfgH(), true);
          expanded = false;
          if (bool("autoHide")) after(0.3, () => { try { if (pill && bool("autoHide")) pill.setHidden_(1); } catch(e){} });
        } catch (e) {}
      });
    } else {
      after(1.2, () => { try { if (pill && bool("autoHide")) pill.setHidden_(1); } catch(e){} });
    }
  } catch (e) {}
}

function applyAll() {
  try {
    if (!on || !bool("enabled")) {
      if (pill) { try { pill.setHidden_(1); } catch(e){} }
      return;
    }
    ensurePill();
    if (!pill) return;
    pill.setHidden_(0);
    pill.setAlpha_(Math.max(0.4, Math.min(1, num("opacity", 96) / 100)));
    if (!expanded) layoutPill(cfgW(), cfgH(), false);
  } catch (e) {}
}

// Initial create after SpringBoard UI is ready
after(1.0, () => { applyAll(); showPulse("DynamicNotch"); });
every(8, () => { if (on && bool("enabled")) ensurePill(); applyAll(); });
onPrefs(() => applyAll());
onSwitch(s => {
  on = s;
  if (!on) {
    if (pill) { try { pill.setHidden_(1); setLabelText(""); } catch(e){} }
  } else {
    applyAll();
  }
});

// Hook app launch to pulse island (best-effort; different iOS versions use different selectors)
try {
  hook("SBUIController", "activateApplication:fromIcon:location:activationSettings:actions:", (self, orig, app, icon, loc, settings, actions) => {
    try {
      let name = "App";
      try { if (app && app.displayName) name = String(app.displayName()); } catch(e) {}
      showPulse(name);
    } catch(e) {}
    return orig(app, icon, loc, settings, actions);
  });
} catch (e) { log("DynamicNotch hook1 unavailable", e); }

try {
  hook("SBMainWorkspace", "systemService:handleOpenApplicationRequest:withCompletion:", (self, orig, svc, req, completion) => {
    try { showPulse("Opening..."); } catch(e) {}
    return orig(svc, req, completion);
  });
} catch (e) { /* optional */ }
