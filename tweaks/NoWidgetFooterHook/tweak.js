// No Widget Footer Hook - Hides widget footer via hook.
let on = true;
hook("SBHWidgetStackFooterView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Widget Footer Hook loaded");
