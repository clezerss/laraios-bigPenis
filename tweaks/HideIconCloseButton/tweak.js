// Hide Icon Close Button - Hides icon delete/close buttons in jiggle mode.
// Safe: uses views() only, no heavy hooks, re-applies every 5s for newly created views.
const TARGETS = ["SBIconCloseButton", "SBHIconCloseButtonView"];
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
log("Hide Icon Close Button loaded");
