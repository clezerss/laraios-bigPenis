// Show Labels Only When Editing - Hides labels normally but shows them in jiggle/edit mode (best-effort).
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBIconView", "setIconLabelAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(self.isEditing && self.isEditing() ? alpha : 0);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("Show Labels Only When Editing loaded");
