// Hide Notification Short Look Hook - Hook-based tweak: Hide Notification Short Look Hook (NCNotificationShortLookView setHidden:). Lightweight setter hook.
let on = true;
hook("NCNotificationShortLookView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Notification Short Look Hook loaded");
