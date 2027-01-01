// Hide Notification Coalescing Header (Extra2)
const TARGETS=["NCNotificationListCoalescingHeaderCell"];
function apply(on){ const hide=on&&!!pref("enabled"); for(const n of TARGETS){ for(const v of views(n)){ try{ whenGone(v,"setHidden:",0); if(v.isHidden()!==hide) v.setHidden_(hide); }catch(e){} } } }
let on=true; apply(on); every(5,()=>apply(on)); onPrefs(()=>apply(on)); onSwitch(s=>{on=s;apply(on);});
log("Hide Notification Coalescing Header (Extra2) loaded");
