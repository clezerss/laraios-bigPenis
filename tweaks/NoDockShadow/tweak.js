// No Dock Shadow - Hides dock shadow image views via hook.
let on = true;
hook("SBFloatingDockShadowView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Dock Shadow loaded");
