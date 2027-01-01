// Hide Keyboard Dock Alpha - Hook-based tweak: Hide Keyboard Dock Alpha (UIKeyboardDockView setAlpha:). Lightweight setter hook.
let on = true;
hook("UIKeyboardDockView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Keyboard Dock Alpha loaded");
