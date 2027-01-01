// No Lock Quick Actions Hook - Hides quick actions view via hook.
let on = true;
hook("CSQuickActionsView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Lock Quick Actions Hook loaded");
