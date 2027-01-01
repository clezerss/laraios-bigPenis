// CatPaw Island - stylized cat paw animation on app launch.
// Paw comes from top (island area), drops down, grabs, pulls up, disappears, then app opens.
log("CatPawIsland loading on", device.model);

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
    if (!app) return null;
    try { const kw = app.keyWindow(); if (kw) return kw; } catch (e) {}
    try { const wins = app.windows(); if (wins && wins.count && wins.count() > 0) return wins.objectAtIndex_(0); } catch (e) {}
  } catch (e) {}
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
    return v;
  } catch (e) { return null; }
}

function cleanupPaw() {
  for (const v of pawParts) {
    try { if (v) v.removeFromSuperview(); } catch(e) {}
  }
  pawParts = [];
  if (island) {
    try { island.removeFromSuperview(); } catch(e) {}
    island = null;
  }
}

function animatePaw(then) {
  try {
    if (busy) { if (then) then(); return; }
    busy = true;
    const win = findWindow();
    if (!win) { busy = false; if (then) then(); return; }

    const size = num("pawSize", 64);
    const total = Math.max(300, num("speed", 650));
    const sw = screenW();
    const sh = screenH();
    const topY = 10;
    const islandW = 126;
    const islandH = 36;
    const centerX = sw / 2;
    const grabY = Math.min(sh * 0.45, 360);
    const pawX = centerX - size / 2;

    const black = cls("UIColor").blackColor();
    const pink = cls("UIColor").colorWithRed_green_blue_alpha_(1.0, 0.75, 0.82, 1.0);
    const darkPink = cls("UIColor").colorWithRed_green_blue_alpha_(0.95, 0.55, 0.65, 1.0);
    const white = cls("UIColor").whiteColor();

    // island pill
    if (bool("showIsland")) {
      island = makeView([centerX - islandW/2, topY, islandW, islandH], black, islandH/2);
      if (island) {
        try { island.setAlpha_(0.98); } catch(e) {}
        try { const l = island.layer(); l.setBorderWidth_(0.5); l.setBorderColor_(cls("UIColor").colorWithWhite_alpha_(1,0.15).CGColor()); } catch(e) {}
        try { win.addSubview_(island); } catch(e) {}
      }
    }

    // Paw parts: arm + pad + 4 toes + tiny claws
    const arm = makeView([centerX - size*0.22, -size, size*0.44, size*1.1], pink, size*0.18);
    const pad = makeView([pawX, -size, size, size*0.85], pink, size*0.28);
    const toeW = size*0.22;
    const toeH = size*0.26;
    const toeYoff = -size - toeH*0.45;
    const toe1 = makeView([pawX + size*0.05, toeYoff, toeW, toeH], pink, toeW/2);
    const toe2 = makeView([pawX + size*0.28, toeYoff - size*0.06, toeW, toeH], pink, toeW/2);
    const toe3 = makeView([pawX + size*0.52, toeYoff - size*0.06, toeW, toeH], pink, toeW/2);
    const toe4 = makeView([pawX + size*0.74, toeYoff, toeW, toeH], pink, toeW/2);
    // inner pad
    const inner = makeView([pawX + size*0.25, -size + size*0.35, size*0.5, size*0.35], darkPink, size*0.14);
    // small toe beans
    const b1 = makeView([pawX + size*0.10, toeYoff + size*0.06, size*0.12, size*0.10], darkPink, size*0.05);
    const b2 = makeView([pawX + size*0.33, toeYoff - size*0.01, size*0.12, size*0.10], darkPink, size*0.05);
    const b3 = makeView([pawX + size*0.57, toeYoff - size*0.01, size*0.12, size*0.10], darkPink, size*0.05);
    const b4 = makeView([pawX + size*0.79, toeYoff + size*0.06, size*0.12, size*0.10], darkPink, size*0.05);

    const parts = [arm, pad, toe1, toe2, toe3, toe4, inner, b1,b2,b3,b4].filter(Boolean);
    pawParts = parts;
    for (const p of parts) { try { win.addSubview_(p); } catch(e) {} }

    // helper to move whole paw by top-left of pad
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

    // small "grabbed app" square
    const appSquare = makeView([centerX - 22, grabY + size*0.4, 44, 44], white, 10);
    if (appSquare) {
      try { appSquare.setAlpha_(0); } catch(e) {}
      try { const l = appSquare.layer(); l.setBorderWidth_(1); l.setBorderColor_(cls("UIColor").colorWithWhite_alpha_(0.9,0.5).CGColor()); } catch(e) {}
      try { win.addSubview_(appSquare); pawParts.push(appSquare); } catch(e) {}
    }

    // Animation phases
    const tDown = total * 0.35;
    const tGrab = total * 0.15;
    const tUp = total * 0.35;
    const tFade = total * 0.15;
    const stepsDown = 10;
    const stepsUp = 10;

    // phase 1: come down from top
    for (let i = 0; i <= stepsDown; i++) {
      ((step) => after((tDown/1000) * (step/stepsDown), () => {
        const p = step/stepsDown;
        // ease out
        const e = 1 - Math.pow(1-p, 3);
        const y = (-size) + (grabY - (-size)) * e;
        placePaw(pawX, y, false);
      }))(i);
    }

    // phase 2: grab (squeeze + show app square)
    after((tDown/1000) + 0.02, () => {
      placePaw(pawX, grabY, true);
      try { if (appSquare) { appSquare.setFrame_([centerX-22, grabY + size*0.45, 44, 44]); appSquare.setAlpha_(0.95); } } catch(e) {}
      try { if (island) { island.setFrame_([centerX - (islandW+20)/2, topY, islandW+20, islandH+4]); } } catch(e) {}
    });
    after((tDown/1000) + (tGrab/1000) * 0.6, () => {
      placePaw(pawX, grabY, false);
    });

    // phase 3: pull up into island
    for (let i = 0; i <= stepsUp; i++) {
      ((step) => after((tDown/1000) + (tGrab/1000) + (tUp/1000) * (step/stepsUp), () => {
        const p = step/stepsUp;
        const e = p*p*p; // ease in
        const y = grabY + ((-size*1.2) - grabY) * e;
        placePaw(pawX, y, false);
        try {
          if (appSquare) {
            const ay = (grabY + size*0.45) + ((topY + 6) - (grabY + size*0.45)) * e;
            const as = 44 + (16 - 44) * e;
            appSquare.setFrame_([centerX - as/2, ay, as, as]);
            appSquare.setAlpha_(0.95 * (1 - p*0.8));
          }
        } catch(e) {}
        try {
          if (island) {
            const iw = (islandW+20) - 20 * e;
            const ih = (islandH+4) - 4 * e;
            island.setFrame_([centerX - iw/2, topY, iw, ih]);
          }
        } catch(e) {}
      }))(i);
    }

    // phase 4: fade/cleanup
    after((total/1000), () => {
      try { if (appSquare) appSquare.setAlpha_(0); } catch(e) {}
      cleanupPaw();
      busy = false;
      if (then) then();
    });

    // safety cleanup
    after((total/1000) + 0.5, () => { if (busy) { cleanupPaw(); busy=false; if (then) then(); } });
  } catch (e) {
    log("CatPaw anim error", e);
    cleanupPaw();
    busy = false;
    if (then) then();
  }
}

function shouldAnimate() {
  return on && bool("enabled");
}

onSwitch(s => { on = s; if (!on) { cleanupPaw(); busy=false; } });
onPrefs(() => {});

// Hook icon launch
try {
  hook("SBUIController", "activateApplication:fromIcon:location:activationSettings:actions:", (self, orig, app, icon, loc, settings, actions) => {
    try {
      if (!shouldAnimate() || busy || !bool("delayLaunch")) {
        if (shouldAnimate() && !busy) animatePaw(null); // visual only
        return orig(app, icon, loc, settings, actions);
      }
      animatePaw(() => {
        try { orig(app, icon, loc, settings, actions); } catch(e) { log("CatPaw launch err", e); }
      });
      return; // delay original
    } catch (e) {
      return orig(app, icon, loc, settings, actions);
    }
  });
} catch (e) { log("CatPaw hook1 unavailable", e); }

try {
  hook("SBMainWorkspace", "systemService:handleOpenApplicationRequest:withCompletion:", (self, orig, svc, req, completion) => {
    try {
      if (shouldAnimate() && !busy) animatePaw(null);
    } catch(e) {}
    return orig(svc, req, completion);
  });
} catch (e) { /* optional */ }

log("CatPawIsland ready");
