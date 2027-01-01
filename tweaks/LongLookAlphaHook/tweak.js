// Long Look Alpha Hook - Hook-based tweak: Long Look Alpha Hook (NCNotificationLongLookView setAlpha:). Lightweight setter hook.
let on = true;
hook("NCNotificationLongLookView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Long Look Alpha Hook loaded");
