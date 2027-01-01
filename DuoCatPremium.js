// @param: switch | enabled | Enable tweak | true
// @param: switch | duoMode | Duo mode | true
// @param: switch | macMode | MacOS mode | false
// @param: switch | dynamicNotch | DynamicNotch | true
// @param: switch | catPawDemo | Cat paw demo | true
// @param: slider | pawSpeedMs | Paw speed ms | 900 | 400-1600
// @param: slider | opacity | Opacity % | 96 | 30-100
// @param: text | menuText | Mac menu text | Finder   File   Edit   View   Go

(() => {
  const TAG = "[DuoCatPremium]";
  const L = (m) => { try { log(TAG + " " + String(m)); } catch (e) {} };

  // cleanup previous run
  try { if (globalThis.__DuoCatPremium && globalThis.__DuoCatPremium.cleanup) globalThis.__DuoCatPremium.cleanup("reload"); } catch (e) {}

  const S = {
    running: true,
    timers: [],
    windows: [],
    views: [],
    strings: [],
  };
  globalThis.__DuoCatPremium = S;

  function onNum(k, fb) { try { const v = Number(r_pref_num(k)); return isFinite(v) ? v : fb; } catch(e) { return fb; } }
  function onBool(k, fb) { try { return !!r_pref_bool(k); } catch(e) { return fb; } }
  function onStr(k, fb) { try { const v = String(r_pref_str(k) || ""); return v ? v : fb; } catch(e) { return fb; } }

  function ns(s) { try { const p = r_nsstr(String(s)); if (p && p !== "0x0") S.strings.push(p); return p; } catch(e) { return "0x0"; } }
  function rel(p) { try { if (p && p !== "0x0") r_msg2(p, "release"); } catch(e) {} }
  function m(t,s,a1,a2,a3,a4){ try { return r_msg2(t,s,a1||0,a2||0,a3||0,a4||0); } catch(e){ return "0x0"; } }
  function mm(t,s,a1,a2,a3,a4){ try { return r_msg2_main(t,s,a1||0,a2||0,a3||0,a4||0); } catch(e){ return "0x0"; } }
  function C(n){ try { return r_class(n); } catch(e){ return "0x0"; } }
  function ok(p){ return p && p !== "0x0"; }

  function later(fn, ms){ const id=setTimeout(()=>{ S.timers=S.timers.filter(x=>x!==id); if(!S.running) return; try{fn();}catch(e){L("timer err "+e);} }, ms); S.timers.push(id); return id; }
  function every(fn, ms){ const id=setInterval(()=>{ if(!S.running) return; try{fn();}catch(e){L("interval err "+e);} }, ms); S.timers.push(id); return id; }

  function cleanup(reason){
    S.running = false;
    for (const id of S.timers){ try{clearTimeout(id);}catch(e){} try{clearInterval(id);}catch(e){} }
    S.timers = [];
    for (const w of S.windows){ try{ mm(w,"setHidden:",1); }catch(e){} }
    L("cleanup: " + reason);
  }
  S.cleanup = cleanup;

  if (!onBool("enabled", true)) { L("disabled by pref"); return; }

  const duo = onBool("duoMode", true);
  const mac = onBool("macMode", false);
  const notch = onBool("dynamicNotch", true);
  const paw = onBool("catPawDemo", true);
  const speed = onNum("pawSpeedMs", 900);
  const opacity = Math.max(0.3, Math.min(1, onNum("opacity", 96)/100));
  const menuText = onStr("menuText", "Finder   File   Edit   View   Go");

  L("start duo=" + duo + " mac=" + mac + " notch=" + notch + " paw=" + paw + " speed=" + speed + " opacity=" + opacity);

  // Safe capability check
  const app = m(C("UIApplication"), "sharedApplication");
  L("UIApplication.sharedApplication=" + app);
  if (!ok(app)) { L("No UIApplication access; stop"); return; }

  const keyWindow = m(app, "keyWindow");
  L("keyWindow=" + keyWindow);

  // We can safely create a UILabel as a minimal visible marker (no frame CGRect needed; use sizeToFit)
  // This proves script is running in SpringBoard.
  function makeStatusLabel(text) {
    try {
      const UILabel = C("UILabel");
      if (!ok(UILabel)) return "0x0";
      const lbl = mm(m(UILabel,"alloc"), "init");
      if (!ok(lbl)) return "0x0";
      const s = ns(text);
      mm(lbl, "setText:", s);
      const white = m(C("UIColor"), "whiteColor");
      const black = m(C("UIColor"), "blackColor");
      mm(lbl, "setTextColor:", white);
      mm(lbl, "setBackgroundColor:", black);
      mm(lbl, "setNumberOfLines:", 1);
      mm(lbl, "sizeToFit");
      // Add to keyWindow if possible
      if (ok(keyWindow) && responds(keyWindow, "addSubview:")) {
        mm(keyWindow, "addSubview:", lbl);
        S.views.push(lbl);
        L("status label added");
        return lbl;
      } else {
        L("no keyWindow addSubview");
      }
      return lbl;
    } catch(e) { L("makeStatusLabel err " + e); return "0x0"; }
  }

  const status = makeStatusLabel("DuoCatPremium: ON");
  later(() => {
    try { if (ok(status)) mm(status, "setHidden:", 1); } catch(e) {}
  }, 3000);

  // Cat paw demo: textual/sequence log demo (safe) because frame animation needs CGRect args unavailable in bridge.
  // Also toggles the label to simulate phases.
  function pawDemo() {
    if (!S.running || !paw) return;
    L("paw demo: paw appears from notch...");
    try { if (ok(status)) { mm(status, "setHidden:", 0); const s=ns("🐾 paw searching..."); mm(status, "setText:", s); mm(status, "sizeToFit"); } } catch(e) {}
    later(() => {
      if (!S.running) return;
      L("paw demo: grab!");
      try { if (ok(status)) { const s=ns("🐾 grab! pulling up..."); mm(status, "setText:", s); mm(status, "sizeToFit"); } } catch(e) {}
      later(() => {
        if (!S.running) return;
        L("paw demo: pulled into island, opening app");
        try { if (ok(status)) { const s=ns("🐾 into island ✨"); mm(status, "setText:", s); mm(status, "sizeToFit"); } } catch(e) {}
        later(() => { try { if (ok(status)) mm(status, "setHidden:", 1); } catch(e) {} }, 1200);
      }, Math.max(150, speed*0.35));
    }, Math.max(150, speed*0.35));
  }

  if (paw) {
    later(pawDemo, 1500);
  }

  // Heartbeat log (slow, low cost) so user can confirm running
  every(() => {
    L("alive duo=" + duo + " mac=" + mac + " notch=" + notch + " paw=" + paw);
  }, 15000);

  L("loaded ok (safe mode). UI is limited by current Lara RemoteCall bridge (no CGRect/float args). ");
})();
