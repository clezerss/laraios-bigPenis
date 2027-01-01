// Hide Long Look Hook - Hook-based tweak: Hide Long Look Hook (NCNotificationLongLookView setHidden:). Lightweight setter hook.
let on = true;
hook("NCNotificationLongLookView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Long Look Hook loaded");
