import mh
E0=['eyes_high-poly','teeth_teeth_base','tongue_tongue01']
def P(id,sex,age,skin,h,outfit,hair,shoes,brow,tint={},**k):
    lash='eyelashes_eyelashes0'+('1' if sex=='male' else '3')
    return dict(id=id,sex=sex,age=age,skin=skin,h=h,wear=E0+['eyebrows_eyebrow%03d'%brow,lash]+outfit+([hair] if hair else [])+([shoes] if shoes else []),tint=tint,**k)
D=dict
BK=lambda v:D(val=v,sat=.5)
Y=dict(skval=.93,sksat=1.12)
CAST=[
P('kacho','male',.5,'middleage_asian_male',1.70,['outfit_toigo_male_double-breasted_suit'],'hair_short02','shoes_shoes02',1,{'hair_short02':BK(.3)},weight=.62,t={'head/head-round':.4},**Y),
P('ol','female',.15,'young_asian_female',1.60,['outfit_toigo_female_suit'],'hair_toigo_curled_under_bob','shoes_shoes03',5,{'hair_toigo_curled_under_bob':D(dye=1,c=(.10,.065,.05))},t={'eyes/*-eye-scale-incr':.5,'chin/chin-width-decr':.5},**Y),
P('gakusei','male',.0,'young_asian_male',1.74,['outfit_male_casualsuit05'],'hair_short04','shoes_shoes04',3,{'hair_short04':BK(.5)},weight=.35,t={'head/head-oval':.5},**Y),
P('furo','male',.8,'old_asian_male',1.60,['outfit_mindfront_kimono'],'hair_culturalibre_hair_02','shoes_shoes03',8,{'hair_culturalibre_hair_02':D(dye=1,c=(.55,.55,.55)),'outfit_mindfront_kimono':D(solid=1,c=(.9,.9,.88))},weight=.6,skval=1,sksat=.95),
P('sagyo','male',.3,'middleage_asian_male',1.76,['outfit_male_worksuit01'],'hair_short01','shoes_shoes01',7,{'hair_short01':BK(.3)},weight=.7,t={'head/head-square':.5},skval=.88,sksat=1.15),
P('obasan','female',.7,'old_asian_female',1.54,['outfit_toigo_female_double-breasted_suit'],'hair_rehmanpolanski_hair_bun_brown','shoes_shoes03',6,{'hair_bob01':D(dye=1,c=(.16,.11,.09)),'outfit_toigo_female_double-breasted_suit':D(dye=1,c=(.45,.1,.16))},weight=.66,t={'head/head-round':.4},skval=1,sksat=1),
P('pony','female',.05,'young_asian_female',1.63,['outfit_female_casualsuit02'],'hair_long01','shoes_shoes04',4,{'hair_long01':D(dye=1,c=(.11,.075,.055)),'outfit_female_casualsuit02':D(dye=1,c=(.85,.62,.25))},weight=.45,t={'eyes/*-eye-scale-incr':.5,'head/head-round':.4},**Y),
P('ojii','male',.95,'old_asian_male_bare',1.62,['outfit_male_elegantsuit01'],None,'shoes_shoes02',8,{},weight=.45,skval=1.08,sksat=.85),
P('dress','female',.45,'middleage_asian_female',1.60,['outfit_toigo_dress_with_tiered_skirt'],'hair_toigo_blunt_bob_with_bangs','shoes_shoes03',9,{'hair_toigo_blunt_bob_with_bangs':D(dye=1,c=(.05,.04,.04))},weight=.62,t={'head/head-round':.5,'eyes/*-eye-scale-incr':.3},**Y),
P('afro','male',.2,'young_asian_male',1.72,['outfit_male_casualsuit03'],'hair_afro01','shoes_shoes06',3,{'hair_afro01':D(dye=1,c=(.05,.04,.035))},weight=.4,**Y),
]
def aim(u,l,**k):return{'upperarm01.L':u,'lowerarm01.L':l,'upperarm01.R':(-u[0],*u[1:]),'lowerarm01.R':(-l[0],*l[1:]),'upperleg01.L':(-.045,-1,.02),'lowerleg01.L':(-.03,-1,-.02),'upperleg01.R':(.045,-1,.02),'lowerleg01.R':(.03,-1,-.02)}
def curl(a,sides='LR',th=0):
    """指を曲げる。a=度"""
    import numpy as np
    r={}
    for s in sides:
        k=1 if s=='L' else -1
        for f in(2,3,4,5):
            for j in(1,2,3):r[f'finger{f}-{j}.{s}']=('curl',a)
        for j in(2,3):r[f'finger1-{j}.{s}']=('curl',th)
    return r
POSE=dict(stand=dict(aim=aim((.17,-1,-.02),(.0,-1,.16)),curl=(18,18)),
 up=dict(loc={'clavicle.L':mh.ax(0,0,22),'clavicle.R':mh.ax(0,0,-22)},aim=aim((.10,1,.08),(-.14,1,.12)),curl=(62,62)))
_d=POSE['stand']
POSE['up']['ik']={'L':((.075,.37,.06),(1,0,.2)),'R':((-.075,.37,.06),(-1,0,.2))}
POSE['mid']=dict(_d,loc=POSE['up']['loc'],curl=(25,25),ik={'L':((.20,.16,.12),(1,-.3,.3)),'R':((-.20,.16,.12),(-1,-.3,.3))})
POSE['k1']=dict(_d,twist={'lowerarm02.R':-45,'wrist.R':-45},curl=(18,26),ik={'R':((-.17,.03,.17),(-1,-.8,.2))},aim=dict(_d['aim'],**{'wrist.R':(.55,.75,-.25)}))
POSE['k2']=dict(POSE['k1'],twist={'lowerarm02.R':-65,'wrist.R':-65},curl=(18,34),ik={'R':((-.11,.08,.19),(-1,-.8,.2))},aim=dict(_d['aim'],**{'wrist.R':(.75,.6,-.25)}))
POSE['up']['aim'].update({'wrist.L':(-.1,1,.1),'wrist.R':(.1,1,.1)})

FACE=dict(
 naka=dict(LeftBrowDown=.15,RightInnerBrowUp=.5,LeftInnerBrowUp=.6,LipsKiss=.15,MouthLeftPullSide=.4,MouthRightPullSide=.4,LeftLowerLidUp=.3,RightLowerLidUp=.3),
 yada=dict(LeftInnerBrowUp=.7,RightInnerBrowUp=.5,MouthLeftPullDown=.4,MouthRightPullDown=.3,lowerLipUp=.3,LeftUpperLidClosed=.15,RightUpperLidClosed=.15))

FACE['hanasu']=dict(FACE['yada'],JawDrop=.42,LipsKiss=.1,LeftInnerBrowUp=.9,RightInnerBrowUp=.7)
FACE['gaman']=dict(FACE['naka'],LeftUpperLidClosed=.85,RightUpperLidClosed=.85,lowerLipUp=.5)
FACE['kushi']=dict(LeftInnerBrowUp=.3,RightInnerBrowUp=.3,RightEyeUp=.5,LeftEyeUp=.5,MouthLeftPullSide=.25,MouthRightPullSide=.25)
FACE['warau']=dict(mh.preset('laugh01'),LeftInnerBrowUp=.5,RightInnerBrowUp=.5,LeftOuterBrowUp=.5,RightOuterBrowUp=.5,LeftLowerLidUp=.7,RightLowerLidUp=.7,LeftUpperLidClosed=.15,RightUpperLidClosed=.15,LeftBrowDown=0,RightBrowDown=0)
FACE['mabataki']=dict(FACE['yada'],LeftUpperLidClosed=.8,RightUpperLidClosed=.4,MouthLeftPullSide=.8,JawDrop=.15)
