// Hide Screen Time Blocked Dot (Extra) - Hides Screen Time Blocked Dot (SBIconBlockedForScreenTimeExpirationLabelAccessoryView) when present. Safe no-op if absent.
const TARGETS = ["SBIconBlockedForScreenTimeExpirationLabelAccessoryView"];
function apply(on) {
  const hide = on && !!pref("enabled");
  for (const name of TARGETS) {
    for (const v of views(name)) {
      try { whenGone(v, "setHidden:", 0); if (v.isHidden() !== hide) v.setHidden_(hide); } catch (e) {}
    }
  }
}
let on = true; apply(on); every(5, () => apply(on)); onPrefs(() => apply(on)); onSwitch(s => { on = s; apply(on); });
log("Hide Screen Time Blocked Dot (Extra) loaded");
