// CatPaw Island v1.1 - Home Screen app launch paw animation.
// Robust: test-on-load, multiple hook attempts, detailed logs, safe cleanup.
log("[CatPaw] loading on " + device.model + " iOS " + device.system);

let on = true;
let busy = false;
let pawParts = [];
let island = null;

function num(key, fb) { const v = Number(pref(key)); return isFinite(v) ? v : fb; }
function bool(key) { return !!pref(key); }
function screenW() { try { return Number(device.width) || 390; } catch(e) { return 390; } }
function screenH() { try { return Number(device.height) || 844; } catch(e) { return 844; } }

function findWindow() {
  try {
    const app = cls("UIApplication").sharedApplication();
    if (!app) { log("[CatPaw] no UIApplication"); return null; }
    try { const kw = app.keyWindow(); if (kw) return kw; } catch (e) {}
    try {
      const wins = app.windows();
      if (wins && wins.count) {
        const c = Number(wins.count());
        for (let i = c - 1; i >= 0; i--) {
          try {
            const w = wins.objectAtIndex_(i);
            if (w && !w.isHidden()) return w;
          } catch(e) {}
        }
        if (c > 0) return wins.objectAtIndex_(0);
      }
    } catch (e) {}
  } catch (e) { log("[CatPaw] findWindow err " + e); }
  return null;
}

function makeView(frame, color, radius) {
  try {
    const v = cls("UIView").alloc().initWithFrame_(frame);
    if (!v) return null;
    if (color) v.setBackgroundColor_(color);
    if (radius) {
      try { const l = v.layer(); l.setCornerRadius_(radius); l.setMasksToBounds_(1); } catch(e) {}
    }
    try { v.setUserInteractionEnabled_(0); } catch(e) {}
    return v;
  } catch (e) { return null; }
}

function cleanupPaw() {
  for (const v of pawParts) { try { if (v) v.removeFromSuperview(); } catch(e) {} }
  pawParts = [];
  if (island) { try { island.removeFromSuperview(); } catch(e) {} island = null; }
}

function animatePaw(then) {
  try {
    if (busy) { log("[CatPaw] busy, skip"); if (then) then(); return; }
    if (!on || !bool("enabled")) { if (then) then(); return; }
    busy = true;
    const win = findWindow();
    if (!win) { log("[CatPaw] no window found"); busy = false; if (then) then(); return; }

    const size = num("pawSize", 72);
    const total = Math.max(400, num("speed", 900));
    const sw = screenW();
    const sh = screenH();
    const topY = 10;
    const islandW = 126;
    const islandH = 36;
    const centerX = sw / 2;
    const grabY = Math.min(sh * 0.42, 340);
    const pawX = centerX - size / 2;

    const pink = cls("UIColor").colorWithRed_green_blue_alpha_(1.0, 0.78, 0.84, 1.0);
    const darkPink = cls("UIColor").colorWithRed_green_blue_alpha_(0.93, 0.56, 0.66, 1.0);
    const white = cls("UIColor").whiteColor();
    const black = cls("UIColor").blackColor();

    if (bool("showIsland")) {
      island = makeView([centerX - islandW/2, topY, islandW, islandH], black, islandH/2);
      if (island) {
        try { island.setAlpha_(0.96); } catch(e) {}
        try { win.addSubview_(island); } catch(e) {}
      }
    }

    const arm = makeView([centerX - size*0.22, -size, size*0.44, size*1.1], pink, size*0.18);
    const pad = makeView([pawX, -size, size, size*0.85], pink, size*0.28);
    const toeW = size*0.22, toeH = size*0.26, toeYoff = -size - toeH*0.45;
    const toe1 = makeView([pawX + size*0.05, toeYoff, toeW, toeH], pink, toeW/2);
    const toe2 = makeView([pawX + size*0.28, toeYoff - size*0.06, toeW, toeH], pink, toeW/2);
    const toe3 = makeView([pawX + size*0.52, toeYoff - size*0.06, toeW, toeH], pink, toeW/2);
    const toe4 = makeView([pawX + size*0.74, toeYoff, toeW, toeH], pink, toeW/2);
    const inner = makeView([pawX + size*0.25, -size + size*0.35, size*0.5, size*0.35], darkPink, size*0.14);
    const b1 = makeView([pawX + size*0.10, toeYoff + size*0.06, size*0.12, size*0.10], darkPink, size*0.05);
    const b2 = makeView([pawX + size*0.33, toeYoff - size*0.01, size*0.12, size*0.10], darkPink, size*0.05);
    const b3 = makeView([pawX + size*0.57, toeYoff - size*0.01, size*0.12, size*0.10], darkPink, size*0.05);
    const b4 = makeView([pawX + size*0.79, toeYoff + size*0.06, size*0.12, size*0.10], darkPink, size*0.05);

    const parts = [arm,pad,toe1,toe2,toe3,toe4,inner,b1,b2,b3,b4].filter(Boolean);
    pawParts = parts;
    for (const p of parts) { try { win.addSubview_(p); } catch(e) {} }
    log("[CatPaw] paw created, parts=" + parts.length);

    function placePaw(px, py, squeeze) {
      const s = squeeze ? 0.88 : 1.0;
      const wPad = size * s;
      const hPad = size * 0.85 * s;
      const dx = (size - wPad) / 2;
      const dy = (size*0.85 - hPad) / 2;
      const baseX = px + dx;
      const baseY = py + dy;
      try { if (arm) arm.setFrame_([baseX + wPad*0.28, baseY - hPad*0.95, wPad*0.44, hPad*1.1]); } catch(e) {}
      try { if (pad) pad.setFrame_([baseX, baseY, wPad, hPad]); } catch(e) {}
      try { if (toe1) toe1.setFrame_([baseX + wPad*0.05, baseY - hPad*0.28, wPad*0.22, hPad*0.30]); } catch(e) {}
      try { if (toe2) toe2.setFrame_([baseX + wPad*0.28, baseY - hPad*0.36, wPad*0.22, hPad*0.30]); } catch(e) {}
      try { if (toe3) toe3.setFrame_([baseX + wPad*0.52, baseY - hPad*0.36, wPad*0.22, hPad*0.30]); } catch(e) {}
      try { if (toe4) toe4.setFrame_([baseX + wPad*0.74, baseY - hPad*0.28, wPad*0.22, hPad*0.30]); } catch(e) {}
      try { if (inner) inner.setFrame_([baseX + wPad*0.25, baseY + hPad*0.38, wPad*0.50, hPad*0.38]); } catch(e) {}
      try { if (b1) b1.setFrame_([baseX + wPad*0.10, baseY - hPad*0.16, wPad*0.12, hPad*0.12]); } catch(e) {}
      try { if (b2) b2.setFrame_([baseX + wPad*0.33, baseY - hPad*0.24, wPad*0.12, hPad*0.12]); } catch(e) {}
      try { if (b3) b3.setFrame_([baseX + wPad*0.57, baseY - hPad*0.24, wPad*0.12, hPad*0.12]); } catch(e) {}
      try { if (b4) b4.setFrame_([baseX + wPad*0.79, baseY - hPad*0.16, wPad*0.12, hPad*0.12]); } catch(e) {}
    }

    const appSquare = makeView([centerX - 24, grabY + size*0.4, 48, 48], white, 12);
    if (appSquare) { try { appSquare.setAlpha_(0); win.addSubview_(appSquare); pawParts.push(appSquare); } catch(e) {} }

    const tDown = total * 0.35;
    const tGrab = total * 0.15;
    const tUp = total * 0.35;
    const stepsDown = 12;
    const stepsUp = 12;

    for (let i = 0; i <= stepsDown; i++) {
      ((step) => after((tDown/1000) * (step/stepsDown), () => {
        const p = step/stepsDown; const e = 1 - Math.pow(1-p, 3);
        const y = (-size) + (grabY - (-size)) * e;
        placePaw(pawX, y, false);
      }))(i);
    }

    after((tDown/1000) + 0.02, () => {
      placePaw(pawX, grabY, true);
      try { if (appSquare) { appSquare.setFrame_([centerX-24, grabY + size*0.45, 48, 48]); appSquare.setAlpha_(0.95); } } catch(e) {}
      log("[CatPaw] grab");
    });
    after((tDown/1000) + (tGrab/1000) * 0.6, () => { placePaw(pawX, grabY, false); });

    for (let i = 0; i <= stepsUp; i++) {
      ((step) => after((tDown/1000) + (tGrab/1000) + (tUp/1000) * (step/stepsUp), () => {
        const p = step/stepsUp; const e2 = p*p*p;
        const y = grabY + ((-size*1.2) - grabY) * e2;
        placePaw(pawX, y, false);
        try {
          if (appSquare) {
            const ay = (grabY + size*0.45) + ((topY + 6) - (grabY + size*0.45)) * e2;
            const as = 48 + (16 - 48) * e2;
            appSquare.setFrame_([centerX - as/2, ay, as, as]);
            appSquare.setAlpha_(0.95 * (1 - p*0.8));
          }
        } catch(e) {}
      }))(i);
    }

    after((total/1000), () => {
      try { if (appSquare) appSquare.setAlpha_(0); } catch(e) {}
      cleanupPaw();
      busy = false;
      log("[CatPaw] done");
      if (then) then();
    });

    after((total/1000) + 0.8, () => { if (busy) { cleanupPaw(); busy=false; log("[CatPaw] safety cleanup"); if (then) then(); } });
  } catch (e) {
    log("[CatPaw] anim error " + e);
    cleanupPaw(); busy = false; if (then) then();
  }
}

function trigger(reason) {
  log("[CatPaw] trigger: " + reason);
  if (!on || !bool("enabled")) return;
  if (busy) return;
  animatePaw(null);
}

onSwitch(s => { on = s; if (!on) { cleanupPaw(); busy=false; } log("[CatPaw] switch " + s); });
onPrefs(() => { log("[CatPaw] prefs updated"); });

// Test animation on load
after(2.0, () => {
  if (bool("testOnLoad")) {
    log("[CatPaw] testOnLoad fired");
    trigger("testOnLoad");
  }
});

// Hook attempts (multiple selectors for different iOS versions)
function tryHook(clsName, sel, label) {
  try {
    hook(clsName, sel, (self, orig, ...args) => {
      try { trigger(label); } catch(e) { log("[CatPaw] hook trigger err " + e); }
      return orig(...args);
    });
    log("[CatPaw] hooked " + clsName + " " + sel);
    return true;
  } catch (e) {
    log("[CatPaw] hook fail " + clsName + " " + sel + " :: " + e);
    return false;
  }
}

// Common SpringBoard app-launch selectors
tryHook("SBIconView", "activateWithEvent:", "iconView.activate");
tryHook("SBIconView", "didTapIconView:", "iconView.didTap");
tryHook("SBIconManager", "iconTapped:", "iconManager.iconTapped");
tryHook("SBUIController", "activateApplication:fromIcon:location:activationSettings:actions:", "uiController.activate");
tryHook("SBUIController", "activateApplication:fromIcon:location:activationSettings:animating:completion:", "uiController.activate+completion");

log("[CatPaw] ready (hooks installed, waiting)");
