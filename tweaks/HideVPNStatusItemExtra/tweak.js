// Hide VPN Status Item (Extra) - Hides VPN Status Item (_UIStatusBarIndicatorVPNItem) when present. Safe no-op if absent.
const TARGETS = ["_UIStatusBarIndicatorVPNItem"];
function apply(on) {
  const hide = on && !!pref("enabled");
  for (const name of TARGETS) {
    for (const v of views(name)) {
      try { whenGone(v, "setHidden:", 0); if (v.isHidden() !== hide) v.setHidden_(hide); } catch (e) {}
    }
  }
}
let on = true; apply(on); every(5, () => apply(on)); onPrefs(() => apply(on)); onSwitch(s => { on = s; apply(on); });
log("Hide VPN Status Item (Extra) loaded");
