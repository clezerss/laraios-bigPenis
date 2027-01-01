// Solid Folder Icon Grid - Forces folder icon grid to be fully opaque.
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBFolderIconImageView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(1);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("Solid Folder Icon Grid loaded");
