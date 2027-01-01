// No Today View Gesture - Disables the Today view / widgets page gesture on home screen (best-effort).
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBRootFolderView", "_shouldIgnoreOverscrollOnFirstPageForOrientation:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return 1;
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Today View Gesture loaded");
