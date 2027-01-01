// Hide Icon Recently Updated Dot - Hides recently updated blue dot.
// Safe: uses views() only, no heavy hooks, re-applies every 5s for newly created views.
const TARGETS = ["SBIconRecentlyUpdatedLabelAccessoryView"];
function apply(on) {
  const hide = on && !!pref("enabled");
  for (const name of TARGETS) {
    for (const v of views(name)) {
      try {
        whenGone(v, "setHidden:", 0);
        if (v.isHidden() !== hide) v.setHidden_(hide);
      } catch (e) {}
    }
  }
}
let on = true;
apply(on);
every(5, () => apply(on));
onPrefs(() => apply(on));
onSwitch(s => { on = s; apply(on); });
log("Hide Icon Recently Updated Dot loaded");
