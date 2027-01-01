// DuoMode Premium - iPhone Duo inspired look for all iPhones (best-effort).
log("DuoMode loading", device.model);

let on = true;
let pill = null;
let label = null;
function num(k,fb){ const v=Number(pref(k)); return isFinite(v)?v:fb; }
function bool(k){ return !!pref(k); }
function sw(){ try{return Number(device.width)||390;}catch(e){return 390;} }

function findWindow(){
  try{ const app=cls("UIApplication").sharedApplication(); if(!app) return null;
    try{ const kw=app.keyWindow(); if(kw) return kw; }catch(e){}
    try{ const wins=app.windows(); if(wins&&wins.count&&wins.count()>0) return wins.objectAtIndex_(0);}catch(e){}
  }catch(e){} return null;
}

function ensurePill(){
  try{
    if(pill) return pill;
    const win=findWindow(); if(!win) return null;
    const w=num("pillWidth",120), h=num("pillHeight",34), top=num("pillTop",10);
    const x=(sw()-w)/2;
    pill = cls("UIView").alloc().initWithFrame_([x,top,w,h]);
    if(!pill) return null;
    pill.setBackgroundColor_(cls("UIColor").blackColor());
    try{ const l=pill.layer(); l.setCornerRadius_(h/2); l.setMasksToBounds_(1); l.setBorderWidth_(0.5); l.setBorderColor_(cls("UIColor").colorWithWhite_alpha_(1,0.12).CGColor()); }catch(e){}
    try{
      label = cls("UILabel").alloc().initWithFrame_([8,0,w-16,h]);
      label.setText_("Duo");
      label.setTextAlignment_(1);
      label.setTextColor_(cls("UIColor").colorWithWhite_alpha_(1,0.85));
      try{ label.setFont_(cls("UIFont").systemFontOfSize_weight_(11,0.4)); }catch(e){}
      pill.addSubview_(label);
    }catch(e){}
    try{ win.addSubview_(pill); }catch(e){}
    whenGone(pill,"removeFromSuperview",0);
    return pill;
  }catch(e){ return null; }
}

function applyPill(){
  try{
    if(!on || !bool("enabled") || !bool("showIslandPill")){ if(pill) pill.setHidden_(1); return; }
    ensurePill(); if(!pill) return;
    const w=num("pillWidth",120), h=num("pillHeight",34), top=num("pillTop",10), x=(sw()-w)/2;
    pill.setHidden_(0);
    pill.setFrame_([x,top,w,h]);
    try{ pill.layer().setCornerRadius_(h/2);}catch(e){}
    if(label){ label.setFrame_([8,0,w-16,h]); label.setText_("Duo"); }
  }catch(e){}
}

function safeHide(view, hide){ try{ if(!view) return; whenGone(view,"setHidden:",0); if(view.isHidden()!==hide) view.setHidden_(hide);}catch(e){} }
function safeAlpha(view, a){ try{ if(!view) return; whenGone(view,"setAlpha:",1); const cur=Number(view.alpha?view.alpha():1); if(Math.abs(cur-a)>0.01) view.setAlpha_(a);}catch(e){} }

function apply(){
  const en = on && bool("enabled");
  // dock
  for (const dock of views("SBFloatingDockPlatterView")){
    try{
      whenGone(dock,"sbh_applyDockGlass",0);
      const wantClear = en && bool("clearDock");
      const has = !!dock.sbh_hasGlass();
      if (wantClear && has) dock.sbh_removeGlass();
      else if (!wantClear && !has) dock.sbh_applyDockGlass();
      safeAlpha(dock, en ? Math.max(0,Math.min(1,num("dockAlpha",100)/100)) : 1);
      for (const part of dock.subviews()) { if (String(part.class())==="UIImageView") safeHide(part, en && bool("hideDockShadow")); }
    }catch(e){}
  }
  for (const dock of views("SBDockView")){
    try{ safeAlpha(dock, en ? Math.max(0,Math.min(1,num("dockAlpha",100)/100)) : 1); }catch(e){}
  }
  // home bar
  for (const v of views("MTLumaDodgePillView")) safeHide(v, en && bool("hideHomeBar"));
  // page dots
  for (const v of views("SBIconListPageControl")) safeHide(v, en && bool("hidePageDots"));
  // badges
  for (const v of views("SBIconBadgeView")) safeHide(v, en && bool("hideBadges"));
  // folder bg
  for (const v of views("SBFolderBackgroundView")) safeAlpha(v, (en && bool("hideFolderBg")) ? 0 : 1);
  // status bar
  for (const v of views("_UIStatusBarForegroundView")) safeAlpha(v, en ? Math.max(0,Math.min(1,num("statusBarAlpha",100)/100)) : 1);

  applyPill();
}

after(1, () => apply());
every(5, () => apply());
onPrefs(() => apply());
onSwitch(s => { on=s; if(!on && pill) { try{pill.setHidden_(1);}catch(e){} } apply(); });

hook("SBIconView", "setIconLabelAlpha:", (self, orig, alpha) => {
  try {
    if (on && bool("enabled") && bool("hideIconLabels")) return orig(0);
  } catch(e) {}
  return orig(alpha);
});

log("DuoMode ready");
