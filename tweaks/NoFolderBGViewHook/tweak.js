// No Folder BG View Hook - Hides folder background view via hook.
let on = true;
hook("SBFolderBackgroundView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Folder BG View Hook loaded");
