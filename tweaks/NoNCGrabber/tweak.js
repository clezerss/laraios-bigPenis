// No NC Grabber - Hides notification center grabber.
let on = true;
hook("NCNotificationListSectionRevealHintView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No NC Grabber loaded");
