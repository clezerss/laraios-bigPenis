// Screen Time Blocked Dot Opacity (Extra) - Adjusts opacity of Screen Time Blocked Dot (SBIconBlockedForScreenTimeExpirationLabelAccessoryView) when present.
const TARGETS = ["SBIconBlockedForScreenTimeExpirationLabelAccessoryView"];
function clamp(n,a,b){ n=Number(n); if(!isFinite(n)) n=b; return Math.max(a,Math.min(b,n)); }
function apply(on) {
  const en = on && !!pref("enabled");
  const a = clamp(pref("alpha"),0,100)/100;
  for (const name of TARGETS) {
    for (const v of views(name)) {
      try { whenGone(v, "setAlpha:", 1); const t = en ? a : 1; const cur = Number(v.alpha ? v.alpha() : 1); if (Math.abs(cur-t)>0.01) v.setAlpha_(t); } catch(e) {}
    }
  }
}
let on = true; apply(on); every(5, () => apply(on)); onPrefs(() => apply(on)); onSwitch(s => { on = s; apply(on); });
log("Screen Time Blocked Dot Opacity (Extra) loaded");
