// Hide Status Bar String - Hides Status Bar String (_UIStatusBarStringView) when present. Safe no-op if class is absent.
const TARGETS = ["_UIStatusBarStringView"];
function apply(on) {
  const hide = on && !!pref("enabled");
  for (const name of TARGETS) {
    for (const v of views(name)) {
      try { whenGone(v, "setHidden:", 0); if (v.isHidden() !== hide) v.setHidden_(hide); } catch (e) {}
    }
  }
}
let on = true; apply(on); every(5, () => apply(on)); onPrefs(() => apply(on)); onSwitch(s => { on = s; apply(on); });
log("Hide Status Bar String loaded");
