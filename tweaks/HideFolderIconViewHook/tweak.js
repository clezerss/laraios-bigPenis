// Hide Folder Icon View Hook - Forces folder icon view hidden via hook.
let on = true;
hook("SBFolderIconView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("Hide Folder Icon View Hook loaded");
