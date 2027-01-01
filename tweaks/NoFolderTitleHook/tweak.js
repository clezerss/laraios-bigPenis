// No Folder Title (Hook) - Forces folder title hidden via hook.
let on = true;
hook("SBFolderTitleTextField", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Folder Title (Hook) loaded");
