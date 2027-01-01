// Hide Toolbar Hook - Hook-based tweak: Hide Toolbar Hook (UIToolbar setHidden:). Lightweight setter hook.
let on = true;
hook("UIToolbar", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Toolbar Hook loaded");
