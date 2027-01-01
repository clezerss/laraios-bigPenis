// No Quick Action Button Hook - Hides quick action buttons via hook.
let on = true;
hook("CSQuickActionsButton", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Quick Action Button Hook loaded");
