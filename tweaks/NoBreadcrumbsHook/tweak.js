// No Breadcrumbs (Hook) - Disables breadcrumb navigation items (best-effort).
// Lightweight hook: returns a constant when enabled. No per-frame work.
let on = true;
hook("UIStatusBarBreadcrumbItemView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) return orig(1);
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Breadcrumbs (Hook) loaded");
