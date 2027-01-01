// Hide Structured List Controller View (Extra) - Hides Structured List Controller View (NCNotificationStructuredListViewController) when present. Safe no-op if absent.
const TARGETS = ["NCNotificationStructuredListViewController"];
function apply(on) {
  const hide = on && !!pref("enabled");
  for (const name of TARGETS) {
    for (const v of views(name)) {
      try { whenGone(v, "setHidden:", 0); if (v.isHidden() !== hide) v.setHidden_(hide); } catch (e) {}
    }
  }
}
let on = true; apply(on); every(5, () => apply(on)); onPrefs(() => apply(on)); onSwitch(s => { on = s; apply(on); });
log("Hide Structured List Controller View (Extra) loaded");
