// No Lock Screen Date Hook - Hides lock screen date via hook.
let on = true;
hook("SBFLockScreenDateSubtitleView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Lock Screen Date Hook loaded");
