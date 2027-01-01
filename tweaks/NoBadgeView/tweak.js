// No Badge View - Forces badge views hidden when created (best-effort).
let on = true;
hook("SBIconBadgeView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Badge View loaded");
