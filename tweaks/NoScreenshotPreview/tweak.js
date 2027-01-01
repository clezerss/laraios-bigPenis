// No Screenshot Preview - Dismisses screenshot preview by hiding its container via hook (best-effort).
let on = true;
hook("SSScreenshotWindow", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Screenshot Preview loaded");
