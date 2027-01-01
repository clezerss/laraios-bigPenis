// No CC Grabber Hook - Hides CC grabber via hook.
let on = true;
hook("CCUIHeaderPocketView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No CC Grabber Hook loaded");
