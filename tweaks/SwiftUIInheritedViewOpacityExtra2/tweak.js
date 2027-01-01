// SwiftUI Inherited View Opacity (Extra2)
const TARGETS=["_TtC7SwiftUIP33_A34643117F00277B93DEBAB70EC0697116_UIInheritedView"];
function clamp(n,a,b){n=Number(n); if(!isFinite(n)) n=b; return Math.max(a,Math.min(b,n));}
function apply(on){ const en=on&&!!pref("enabled"); const a=clamp(pref("alpha"),0,100)/100; for(const n of TARGETS){ for(const v of views(n)){ try{ whenGone(v,"setAlpha:",1); const t=en?a:1; const cur=Number(v.alpha?v.alpha():1); if(Math.abs(cur-t)>0.01) v.setAlpha_(t); }catch(e){} } } }
let on=true; apply(on); every(5,()=>apply(on)); onPrefs(()=>apply(on)); onSwitch(s=>{on=s;apply(on);});
log("SwiftUI Inherited View Opacity (Extra2) loaded");
