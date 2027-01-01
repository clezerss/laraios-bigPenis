// Transparent Folder Hook - Forces folder background alpha to 0 via hook.
let on = true;
hook("SBFolderBackgroundView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("Transparent Folder Hook loaded");
