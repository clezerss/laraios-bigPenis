// MacOSMode Premium - Mac-inspired visual mode for iPhone (best-effort).
log("MacOSMode loading", device.model);

let on = true;
let bar = null;
let barLabel = null;
function num(k,fb){ const v=Number(pref(k)); return isFinite(v)?v:fb; }
function bool(k){ return !!pref(k); }
function sw(){ try{return Number(device.width)||390;}catch(e){return 390;} }

function findWindow(){
  try{ const app=cls("UIApplication").sharedApplication(); if(!app) return null;
    try{ const kw=app.keyWindow(); if(kw) return kw; }catch(e){}
    try{ const wins=app.windows(); if(wins&&wins.count&&wins.count()>0) return wins.objectAtIndex_(0);}catch(e){}
  }catch(e){} return null;
}

function ensureBar(){
  try{
    if(bar) return bar;
    const win=findWindow(); if(!win) return null;
    const pct=Math.max(50,Math.min(100,num("menuWidth",96)))/100;
    const w=sw()*pct;
    const h=num("menuHeight",28);
    const top=num("menuTop",6);
    const x=(sw()-w)/2;
    bar = cls("UIView").alloc().initWithFrame_([x,top,w,h]);
    if(!bar) return null;
    bar.setBackgroundColor_(cls("UIColor").colorWithWhite_alpha_(0.1,0.55));
    try{ const l=bar.layer(); l.setCornerRadius_(10); l.setMasksToBounds_(1); l.setBorderWidth_(0.5); l.setBorderColor_(cls("UIColor").colorWithWhite_alpha_(1,0.12).CGColor()); }catch(e){}
    try{
      barLabel = cls("UILabel").alloc().initWithFrame_([10,0,w-20,h]);
      barLabel.setText_(String(pref("menuText") || "Finder   File   Edit   View   Go"));
      barLabel.setTextAlignment_(0);
      barLabel.setTextColor_(cls("UIColor").whiteColor());
      try{ barLabel.setFont_(cls("UIFont").systemFontOfSize_weight_(12,0.35)); }catch(e){}
      bar.addSubview_(barLabel);
    }catch(e){}
    try{ win.addSubview_(bar);}catch(e){}
    whenGone(bar,"removeFromSuperview",0);
    return bar;
  }catch(e){ return null; }
}

function applyBar(){
  try{
    if(!on || !bool("enabled") || !bool("menuBar")){ if(bar) bar.setHidden_(1); return; }
    ensureBar(); if(!bar) return;
    const pct=Math.max(50,Math.min(100,num("menuWidth",96)))/100;
    const w=sw()*pct; const h=num("menuHeight",28); const top=num("menuTop",6); const x=(sw()-w)/2;
    bar.setHidden_(0);
    bar.setFrame_([x,top,w,h]);
    if(barLabel){ barLabel.setFrame_([10,0,w-20,h]); barLabel.setText_(String(pref("menuText")||"Finder   File   Edit   View   Go")); }
  }catch(e){}
}

function safeHide(view, hide){ try{ if(!view) return; whenGone(view,"setHidden:",0); if(view.isHidden()!==hide) view.setHidden_(hide);}catch(e){} }
function safeAlpha(view, a){ try{ if(!view) return; whenGone(view,"setAlpha:",1); const cur=Number(view.alpha?view.alpha():1); if(Math.abs(cur-a)>0.01) view.setAlpha_(a);}catch(e){} }

function apply(){
  const en = on && bool("enabled");
  for (const dock of views("SBFloatingDockPlatterView")){
    try{
      whenGone(dock,"sbh_applyDockGlass",0);
      const wantClear = en && bool("clearDock");
      const has = !!dock.sbh_hasGlass();
      if (wantClear && has) dock.sbh_removeGlass();
      else if (!wantClear && !has) dock.sbh_applyDockGlass();
      safeAlpha(dock, en ? Math.max(0.2,Math.min(1,num("dockAlpha",95)/100)) : 1);
    }catch(e){}
  }
  for (const dock of views("SBDockView")) safeAlpha(dock, en ? Math.max(0.2,Math.min(1,num("dockAlpha",95)/100)) : 1);
  for (const v of views("MTLumaDodgePillView")) safeHide(v, en && bool("hideHomeBar"));
  for (const v of views("SBIconListPageControl")) safeHide(v, en && bool("hidePageDots"));
  for (const v of views("SBIconBadgeView")) safeHide(v, en && bool("hideBadges"));
  applyBar();
}

after(1, () => apply());
every(5, () => apply());
onPrefs(() => apply());
onSwitch(s => { on=s; if(!on && bar){ try{bar.setHidden_(1);}catch(e){} } apply(); });

hook("SBIconView", "setIconLabelAlpha:", (self, orig, alpha) => {
  try { if (on && bool("enabled") && bool("hideIconLabels")) return orig(0); } catch(e) {}
  return orig(alpha);
});

log("MacOSMode ready");
