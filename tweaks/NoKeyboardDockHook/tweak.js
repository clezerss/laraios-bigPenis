// No Keyboard Dock Hook - Hides keyboard dock view.
let on = true;
hook("UIKeyboardDockView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Keyboard Dock Hook loaded");
