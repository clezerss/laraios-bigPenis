// No Lock Screen Time Hook - Hides lock screen time via hook.
let on = true;
hook("SBFLockScreenTimeView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Lock Screen Time Hook loaded");
