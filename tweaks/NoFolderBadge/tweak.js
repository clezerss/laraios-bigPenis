// No Folder Badge - Hides badge count on folder icons by returning zero.
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("SBFolderIcon", "badgeValue", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return 0;
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Folder Badge loaded");
