// No Passcode Dots Hook - Hides passcode dots via hook.
let on = true;
hook("SBUIPasscodePillDotView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Passcode Dots Hook loaded");
