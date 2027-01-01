// Hide Notification Header Hook - Hook-based tweak: Hide Notification Header Hook (NCNotificationListSectionHeaderView setHidden:). Lightweight setter hook.
let on = true;
hook("NCNotificationListSectionHeaderView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Notification Header Hook loaded");
