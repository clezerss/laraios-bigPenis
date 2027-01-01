// Hide Pill Background Activity Item (Extra) - Hides Pill Background Activity Item (_UIStatusBarPillBackgroundActivityItem) when present. Safe no-op if absent.
const TARGETS = ["_UIStatusBarPillBackgroundActivityItem"];
function apply(on) {
  const hide = on && !!pref("enabled");
  for (const name of TARGETS) {
    for (const v of views(name)) {
      try { whenGone(v, "setHidden:", 0); if (v.isHidden() !== hide) v.setHidden_(hide); } catch (e) {}
    }
  }
}
let on = true; apply(on); every(5, () => apply(on)); onPrefs(() => apply(on)); onSwitch(s => { on = s; apply(on); });
log("Hide Pill Background Activity Item (Extra) loaded");
