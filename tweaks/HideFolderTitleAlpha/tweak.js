// Hide Folder Title Alpha - Hook-based tweak: Hide Folder Title Alpha (SBFolderTitleTextField setAlpha:). Lightweight setter hook.
let on = true;
hook("SBFolderTitleTextField", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Folder Title Alpha loaded");
