// No Home Bar Hook - Forces home bar alpha to 0 via hook.
let on = true;
hook("MTLumaDodgePillView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Home Bar Hook loaded");
