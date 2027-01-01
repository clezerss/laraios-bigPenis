// Hide Secondary Cellular Item (Extra) - Hides Secondary Cellular Item (_UIStatusBarSecondaryCellularCondensedItem) when present. Safe no-op if absent.
const TARGETS = ["_UIStatusBarSecondaryCellularCondensedItem"];
function apply(on) {
  const hide = on && !!pref("enabled");
  for (const name of TARGETS) {
    for (const v of views(name)) {
      try { whenGone(v, "setHidden:", 0); if (v.isHidden() !== hide) v.setHidden_(hide); } catch (e) {}
    }
  }
}
let on = true; apply(on); every(5, () => apply(on)); onPrefs(() => apply(on)); onSwitch(s => { on = s; apply(on); });
log("Hide Secondary Cellular Item (Extra) loaded");
