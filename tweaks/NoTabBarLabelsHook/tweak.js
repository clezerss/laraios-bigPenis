// No Tab Bar Labels Hook - Hides tab bar button labels via hook.
let on = true;
hook("UITabBarButtonLabel", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Tab Bar Labels Hook loaded");
