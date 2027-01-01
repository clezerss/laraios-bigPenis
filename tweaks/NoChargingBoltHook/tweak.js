// No Charging Bolt Hook - Hides charging bolt via hook.
let on = true;
hook("_UIBatteryViewBoltImageView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Charging Bolt Hook loaded");
