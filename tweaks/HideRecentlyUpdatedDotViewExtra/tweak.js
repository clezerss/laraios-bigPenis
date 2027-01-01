// Hide Recently Updated Dot View (Extra) - Hides Recently Updated Dot View (SBIconRecentlyUpdatedLabelAccessoryView) when present. Safe no-op if absent.
const TARGETS = ["SBIconRecentlyUpdatedLabelAccessoryView"];
function apply(on) {
  const hide = on && !!pref("enabled");
  for (const name of TARGETS) {
    for (const v of views(name)) {
      try { whenGone(v, "setHidden:", 0); if (v.isHidden() !== hide) v.setHidden_(hide); } catch (e) {}
    }
  }
}
let on = true; apply(on); every(5, () => apply(on)); onPrefs(() => apply(on)); onSwitch(s => { on = s; apply(on); });
log("Hide Recently Updated Dot View (Extra) loaded");
