// Hide Tab Bar Hook - Hook-based tweak: Hide Tab Bar Hook (UITabBar setHidden:). Lightweight setter hook.
let on = true;
hook("UITabBar", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Tab Bar Hook loaded");
