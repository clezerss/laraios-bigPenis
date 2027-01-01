// Hide Folder BG Hook Extra - Hook-based tweak: Hide Folder BG Hook Extra (SBFolderBackgroundView setHidden:). Lightweight setter hook.
let on = true;
hook("SBFolderBackgroundView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Folder BG Hook Extra loaded");
