import { Audio } from "remotion";
import React from "react";
import {
  AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, useVideoConfig,
  interpolate, spring, Easing
} from "remotion";

const WHITE = "#FFFFFF";
const DARK = "#09090B";
const GREEN = "#32D69A";
const RED = "#FF4D5E";
const ease = Easing.bezier(0.22, 1, 0.36, 1);

const Logo: React.FC<{size?: number; corner?: boolean}> = ({size = 230, corner = false}) => (
  <Img src={staticFile("zeraos-logo.png")} style={{
    width: size, height: size, objectFit: "contain",
    position: corner ? "absolute" : "relative",
    top: corner ? 34 : undefined, right: corner ? 42 : undefined,
    filter: "drop-shadow(0 12px 28px rgba(20,80,180,.13))"
  }}/>
);

const BrandCorner: React.FC<{dark?: boolean}> = ({dark = false}) => (
  <div style={{position:"absolute", top:28, right:34, display:"flex", alignItems:"center", gap:10, zIndex:20}}>
    <span style={{fontSize:17, fontWeight:700, letterSpacing:".04em", color:dark?"#fff":"#18181B"}}>ZeraOS</span>
    <Logo size={58}/>
  </div>
);

const Fade: React.FC<{children: React.ReactNode; from?: number; to?: number; style?: React.CSSProperties}> = ({children,from=0,to=1,style}) => {
  const f=useCurrentFrame();
  const {fps}=useVideoConfig();
  const p=spring({frame:f, fps, config:{damping:20, stiffness:90, mass:.8}});
  return <div style={{opacity:interpolate(p,[0,1],[from,to]), ...style}}>{children}</div>;
};

const Pill: React.FC<{children: React.ReactNode; color?: string; bg?: string}> = ({children,color=GREEN,bg="rgba(50,214,154,.12)"}) => (
  <div style={{padding:"13px 20px", borderRadius:999, background:bg, color, border:`1px solid ${color}44`, fontSize:18, fontWeight:650, letterSpacing:"-.02em", whiteSpace:"nowrap"}}>{children}</div>
);

const SceneTitle: React.FC<{eyebrow:string; title:string; dark?:boolean}> = ({eyebrow,title,dark=false}) => (
  <div style={{textAlign:"center", marginBottom:54}}>
    <div style={{fontSize:16, textTransform:"uppercase", letterSpacing:".2em", color:dark?"#8D8D99":"#777780", fontWeight:700, marginBottom:18}}>{eyebrow}</div>
    <div style={{fontSize:54, letterSpacing:"-.055em", fontWeight:700, color:dark?"#FAFAFA":"#111113"}}>{title}</div>
  </div>
);

const Hook: React.FC = () => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const text="Write code & answer tickets";
  const count=Math.min(text.length, Math.max(0, Math.floor((f-42)/3)));
  const box= spring({frame:f-10,fps,config:{damping:18,stiffness:100}});
  const badges= spring({frame:f-125,fps,config:{damping:12,stiffness:150}});
  return <AbsoluteFill style={{background:WHITE, color:"#111113", justifyContent:"center", alignItems:"center"}}>
      
      
    <BrandCorner/>
    <div style={{position:"absolute", top:155, textAlign:"center"}}>
      <div style={{fontSize:17, color:"#777780", letterSpacing:".18em", fontWeight:700, textTransform:"uppercase"}}>FROM INTENT TO OUTCOME</div>
    </div>
    <div style={{width:900, padding:"30px 34px", borderRadius:24, background:"#fff", border:"1px solid #E7E7EB", boxShadow:"0 28px 90px rgba(20,20,40,.11)", transform:`translateY(${interpolate(box,[0,1],[50,0])}px) scale(${interpolate(box,[0,1],[.96,1])})`}}>
      <div style={{display:"flex", alignItems:"center", gap:16}}>
        <div style={{width:38,height:38,borderRadius:12,background:"#F2F2F5",display:"grid",placeItems:"center",fontSize:20}}>⌘</div>
        <div style={{fontSize:35, letterSpacing:"-.04em", fontWeight:550, minHeight:48}}>{text.slice(0,count)}<span style={{opacity:f%30<15?1:0,color:"#2563EB"}}>|</span></div>
        <div style={{marginLeft:"auto",color:"#9A9AA3",fontSize:16}}>↵</div>
      </div>
    </div>
    <div style={{display:"flex",gap:18,marginTop:34}}>
      {f>124 && <div style={{transform:`scale(${badges})`}}><Pill>✓ &nbsp; PR Merged</Pill></div>}
      {f>151 && <div style={{transform:`scale(${badges})`}}><Pill>✓ &nbsp; Ticket Resolved</Pill></div>}
    </div>
    <div style={{position:"absolute",bottom:85,fontSize:20,color:"#777780",letterSpacing:"-.01em"}}>One system. Real work. Verified outcomes.</div>
  </AbsoluteFill>;
};

const Problem: React.FC = () => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const text="Execute $2.5M Vendor Payout";
  const count=Math.min(text.length,Math.max(0,Math.floor((f-65)/2.5)));
  const shake=f>160&&f<205?Math.sin(f*2.7)*5:0;
  const cards=[
    ["ACCOUNTS PAYABLE","Invoice #INV-2048","$248,900"],
    ["TREASURY","Liquidity forecast","$8.42M"],
    ["VENDOR MASTER","Northstar Components","Verified"],
    ["GENERAL LEDGER","Month-end close","In review"],
    ["PAYMENT QUEUE","Batch #PX-901","Pending"],
    ["RISK & COMPLIANCE","Counterparty scan","Passed"]
  ];
  return <AbsoluteFill style={{background:"#F6F6F8",justifyContent:"center",alignItems:"center",overflow:"hidden"}}>
    <BrandCorner/>
    <div style={{position:"absolute",top:80}}><SceneTitle eyebrow="THE ENTERPRISE AI PROBLEM" title="Fluent isn't the same as safe."/></div>
    <div style={{width:1320,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:18,opacity:.78}}>
      {cards.map((c,i)=><div key={c[0]} style={{background:"#fff",border:"1px solid #E6E6EA",borderRadius:18,padding:22,boxShadow:"0 15px 40px #1717250C",transform:`translateY(${Math.sin(f*.08+i)*8}px) rotate(${(i%2?1:-1)*.6}deg)`}}>
        <div style={{fontSize:12,letterSpacing:".12em",color:"#92929B",fontWeight:700}}>{c[0]}</div>
        <div style={{fontSize:19,fontWeight:650,marginTop:17}}>{c[1]}</div>
        <div style={{fontSize:23,fontWeight:700,marginTop:8,color:"#33333A"}}>{c[2]}</div>
      </div>)}
    </div>
    <div style={{position:"absolute",width:780,top:390,padding:34,borderRadius:24,background:"#fff",border:"1px solid #DADAE0",boxShadow:"0 35px 100px #16162225",transform:`translateX(${shake}px)`,zIndex:5}}>
      <div style={{fontSize:14,letterSpacing:".15em",color:"#85858E",fontWeight:700}}>AUTONOMOUS ACTION REQUEST</div>
      <div style={{fontSize:35,fontWeight:700,letterSpacing:"-.04em",marginTop:22,minHeight:48}}>{text.slice(0,count)}<span style={{color:"#2563EB"}}>▍</span></div>
      {f>158&&<div style={{marginTop:24,display:"inline-flex",padding:"12px 18px",borderRadius:12,background:"#FFF0F1",border:"1px solid #FFC5CB",color:"#D92D42",fontSize:17,fontWeight:750,transform:`scale(${interpolate(f,[158,165],[.8,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"})})`}}>⚠ &nbsp; CRITICAL: LLM Hallucinated Routing Number</div>}
    </div>
  </AbsoluteFill>;
};

const BrandReveal: React.FC = () => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const p=spring({frame:f-12,fps,config:{damping:14,stiffness:75}});
  const orb=interpolate(f,[0,80,170,260,360],[.1,1,1,1,.1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const logo=interpolate(f,[170,245,310],[0,1,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <AbsoluteFill style={{background:WHITE,justifyContent:"center",alignItems:"center",overflow:"hidden"}}>
    <BrandCorner/>
    <div style={{position:"absolute",width:500,height:500,borderRadius:"50%",background:"conic-gradient(from 20deg,#4F8CFF,#8B5CF6,#22D3EE,#C4F56A,#F7A8D8,#4F8CFF)",filter:"blur(42px)",opacity:.28*orb,transform:`scale(${interpolate(p,[0,1],[.3,1.1])})`}}/>
    <div style={{position:"absolute",width:270,height:270,borderRadius:"50%",background:"radial-gradient(circle at 30% 25%,#fff 0%,#B8F3FF 20%,#6B83FF 48%,#A45AFF 70%,#fff 100%)",boxShadow:"0 0 100px #7C75FF66",opacity:orb,transform:`scale(${interpolate(p,[0,1],[.1,1])})`}}/>
    <div style={{opacity:logo,transform:`translateY(${interpolate(logo,[0,1],[35,0])}px)`,display:"flex",alignItems:"center",flexDirection:"column",zIndex:2}}>
      <Logo size={285}/>
      <div style={{fontSize:72,fontWeight:750,letterSpacing:"-.07em",marginTop:4}}>ZeraOS</div>
      <div style={{fontSize:25,color:"#666671",marginTop:18,letterSpacing:"-.02em"}}>Real-Time Neuro-Symbolic Agentic AI Operating System</div>
    </div>
  </AbsoluteFill>;
};

const Node: React.FC<{title:string;sub:string;left?:boolean}> = ({title,sub,left=false}) => (
  <div style={{width:490,height:220,borderRadius:28,background:"linear-gradient(145deg,#1B1B24DD,#101016EE)",border:"1px solid #FFFFFF24",boxShadow:"0 20px 80px #0008,inset 0 1px #FFFFFF12",display:"flex",flexDirection:"column",justifyContent:"center",padding:"0 40px",position:"relative"}}>
    <div style={{width:12,height:12,borderRadius:20,background:left?"#8B7CFF":"#35D6C1",boxShadow:`0 0 24px ${left?"#8B7CFF":"#35D6C1"}`,marginBottom:22}}/>
    <div style={{fontSize:31,fontWeight:700,letterSpacing:"-.04em",color:"#FAFAFC"}}>{title}</div>
    <div style={{fontSize:17,color:"#9C9CA9",marginTop:10}}>{sub}</div>
  </div>
);

const Architecture: React.FC = () => {
  const f=useCurrentFrame();
  const x=interpolate((f%100)/100,[0,1],[-200,200]);
  return <AbsoluteFill style={{background:DARK,color:"#fff",justifyContent:"center",alignItems:"center",overflow:"hidden"}}>
    <BrandCorner dark/>
    <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(#FFFFFF10 1px,transparent 1px)",backgroundSize:"34px 34px",opacity:.55}}/>
    <div style={{position:"absolute",top:112}}><SceneTitle eyebrow="THE ZERAOS ARCHITECTURE" title="Reason. Prove. Execute." dark/></div>
    <div style={{display:"flex",alignItems:"center",gap:90,zIndex:2,marginTop:100}}>
      <Node title="Neural Reasoning" sub="Intent decomposition · Agent planning" left/>
      <div style={{width:170,height:3,background:"linear-gradient(90deg,#8B7CFF,#35D6C1)",position:"relative",boxShadow:"0 0 22px #6B74FF88"}}>
        <div style={{position:"absolute",top:-5,left:x,width:13,height:13,borderRadius:20,background:"#fff",boxShadow:"0 0 24px #8DDBFF"}}/>
        <div style={{position:"absolute",top:-27,left:"45%",fontSize:12,color:"#8D8D9B",letterSpacing:".12em"}}>VERIFIABLE PLAN</div>
      </div>
      <Node title="Z3 5.4.1 WASM" sub="Theorem Prover · Constraint validation"/>
    </div>
    <div style={{position:"absolute",bottom:100,color:"#777783",fontSize:19,letterSpacing:".02em"}}>Every action passes through a proof boundary.</div>
  </AbsoluteFill>;
};

const Verification: React.FC = () => {
  const f=useCurrentFrame();
  const items=["Policy Compliance: PROVEN","Budget Limit: PROVEN","Zero-Trust Auth: PROVEN"];
  return <AbsoluteFill style={{background:DARK,color:"#fff",justifyContent:"center",alignItems:"center"}}>
    <BrandCorner dark/>
    <div style={{position:"absolute",top:80}}><SceneTitle eyebrow="FORMAL VERIFICATION" title="No action without proof." dark/></div>
    <div style={{width:950,padding:38,borderRadius:26,background:"#111116",border:"1px solid #34343F",boxShadow:"0 35px 100px #0009",marginTop:85}}>
      <div style={{display:"flex",gap:9,alignItems:"center",borderBottom:"1px solid #30303A",paddingBottom:22,marginBottom:18}}>
        {["#FF5F57","#FEBC2E","#28C840"].map(c=><div key={c} style={{width:11,height:11,borderRadius:20,background:c}}/>)}
        <span style={{marginLeft:12,color:"#777783",fontSize:14,letterSpacing:".12em"}}>ZERAOS / VERIFICATION KERNEL</span>
      </div>
      {items.map((item,i)=>{
        const active=f>38+i*22;
        return <div key={item} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"20px 12px",borderBottom:i===2?"none":"1px solid #282831",opacity:active?1:.28,transform:`translateX(${active?0:12}px)`}}>
          <span style={{fontSize:25,color:active?"#F4F4F6":"#8C8C96"}}>{item.split(":")[0]}</span>
          <span style={{fontSize:18,fontWeight:800,color:active?GREEN:"#666",letterSpacing:".08em"}}>{active?"✓  PROVEN":"PENDING"}</span>
        </div>;
      })}
    </div>
    {f>112&&<div style={{marginTop:30,padding:"17px 28px",borderRadius:15,background:"linear-gradient(90deg,#123D30,#12302C)",border:"1px solid #35D69A66",color:"#8EF0C7",fontSize:23,fontWeight:800,letterSpacing:"-.02em",boxShadow:"0 0 55px #35D69A22"}}>0% Hallucination • Verified in 3.8ms</div>}
  </AbsoluteFill>;
};

const Bento: React.FC = () => {
  const f=useCurrentFrame();
  const tiles=[
    ["01","Zero-Trust Multi-Tenancy","Isolated execution boundaries for every tenant.","◈"],
    ["02","Bi-Directional ERP & CRM","Secure systems of record, kept in sync.","⇄"],
    ["03","Real-Time Financial Telemetry","Every operation measured and auditable.","⌁"],
    ["04","Automated Saga Rollbacks","Recover cleanly when a step fails.","↶"]
  ];
  return <AbsoluteFill style={{background:DARK,color:"#fff",justifyContent:"center",alignItems:"center"}}>
    <BrandCorner dark/>
    <div style={{position:"absolute",top:55}}><SceneTitle eyebrow="BUILT FOR THE ENTERPRISE" title="Control at every layer." dark/></div>
    <div style={{width:1240,display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginTop:95}}>
      {tiles.map((t,i)=><div key={t[0]} style={{height:245,padding:30,borderRadius:23,background:"linear-gradient(145deg,#191920,#111116)",border:"1px solid #FFFFFF1A",boxShadow:"0 20px 60px #0006",transform:`translateY(${interpolate(spring({frame:f-i*7,fps:60,config:{damping:18}}),[0,1],[35,0])}px)`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontSize:13,color:"#7E7E8A",letterSpacing:".14em",fontWeight:800}}>{t[0]} / CAPABILITY</span>
          <span style={{fontSize:29,color:"#71DCC8"}}>{t[3]}</span>
        </div>
        <div style={{fontSize:30,fontWeight:700,letterSpacing:"-.04em",marginTop:35}}>{t[1]}</div>
        <div style={{fontSize:17,color:"#9B9BA6",marginTop:12}}>{t[2]}</div>
        {i===3&&<div style={{position:"absolute",right:30,bottom:25,display:"flex",gap:10,alignItems:"center"}}>
          {f<135?<span style={{padding:"7px 12px",borderRadius:9,background:"#4B1B24",color:"#FF9AA5",fontSize:14}}>ERROR · STEP FAILED</span>:<span style={{padding:"7px 12px",borderRadius:9,background:"#10392D",color:"#76E6B8",fontSize:14}}>✓ State Restored</span>}
        </div>}
      </div>)}
    </div>
  </AbsoluteFill>;
};

const UseCases: React.FC = () => {
  const f=useCurrentFrame();
  const cases=[["01","FinTech & Banking","Governed financial workflows"],["02","Enterprise ERP","Reliable cross-system execution"],["03","Autonomous Operations","From intent to verified outcome"]];
  return <AbsoluteFill style={{background:WHITE,color:"#111113",justifyContent:"center",alignItems:"center",overflow:"hidden"}}>
    <BrandCorner/>
    <div style={{position:"absolute",top:100}}><SceneTitle eyebrow="WHERE ZERAOS WORKS" title="Mission-critical by design."/></div>
    <div style={{width:1370,display:"flex",gap:22,marginTop:100}}>
      {cases.map((c,i)=>{
        const p=spring({frame:f-i*12,fps:60,config:{damping:18,stiffness:85}});
        return <div key={c[0]} style={{flex:1,height:340,borderRadius:25,border:"1px solid #E6E6EB",background:"#fff",boxShadow:"0 24px 65px #16162512",padding:30,transform:`translateX(${interpolate(p,[0,1],[150,0])}px)`,opacity:p}}>
          <div style={{fontSize:14,color:"#A0A0A9",fontWeight:800,letterSpacing:".14em"}}>{c[0]} / SECTOR</div>
          <div style={{fontSize:31,fontWeight:750,letterSpacing:"-.05em",marginTop:150}}>{c[1]}</div>
          <div style={{fontSize:17,color:"#777780",marginTop:13}}>{c[2]}</div>
        </div>;
      })}
    </div>
  </AbsoluteFill>;
};

const Outro: React.FC = () => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const p=spring({frame:f-12,fps,config:{damping:18,stiffness:80}});
  return <AbsoluteFill style={{background:WHITE,justifyContent:"center",alignItems:"center"}}>
    <div style={{opacity:p,transform:`translateY(${interpolate(p,[0,1],[25,0])}px)`,display:"flex",flexDirection:"column",alignItems:"center"}}>
      <Logo size={260}/>
      <div style={{fontSize:76,fontWeight:800,letterSpacing:"-.075em",color:"#101014",marginTop:8}}>ZeraOS</div>
      <div style={{fontSize:29,color:"#62626D",marginTop:22,letterSpacing:"-.035em"}}>Deploy with mathematical certainty.</div>
      <div style={{fontSize:21,color:"#2563EB",fontWeight:700,marginTop:32,letterSpacing:".04em"}}>zeraos.ai</div>
    </div>
    <div style={{position:"absolute",bottom:48,fontSize:13,color:"#A0A0A8",letterSpacing:".18em"}}>ZERAOS PRIVATE LIMITED</div>
  </AbsoluteFill>;
};

export const ZeraOSLaunch: React.FC = () => (
  <AbsoluteFill style={{fontFamily:"Inter, ui-sans-serif, system-ui, sans-serif"}}>
    <Sequence from={0} durationInFrames={150}><Hook/></Sequence>
    <Sequence from={150} durationInFrames={360}><Problem/></Sequence>
    <Sequence from={510} durationInFrames={240}><BrandReveal/></Sequence>
    <Sequence from={750} durationInFrames={300}><Architecture/></Sequence>
    <Sequence from={1050} durationInFrames={330}><Verification/></Sequence>
    <Sequence from={1380} durationInFrames={330}><Bento/></Sequence>
    <Sequence from={1710} durationInFrames={330}><UseCases/></Sequence>
    <Sequence from={2040} durationInFrames={240}><Outro/></Sequence>
        <Audio src={staticFile("voiceover.mp3")} volume={1} />
    </AbsoluteFill>
);