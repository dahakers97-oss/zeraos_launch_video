import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
} from "remotion";

const DotGridBackground: React.FC<{ opacity?: number }> = ({ opacity = 0.45 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage: "radial-gradient(#CBD5E1 1.5px, transparent 1.5px)",
      backgroundSize: "32px 32px",
      opacity,
      pointerEvents: "none",
    }}
  />
);

const CursorBadge: React.FC<{ label: string; color: string; x: number; y: number }> = ({
  label,
  color,
  x,
  y,
}) => (
  <div
    style={{
      position: "absolute",
      left: `${x}%`,
      top: `${y}%`,
      transform: "translate(-50%, -50%)",
      display: "flex",
      alignItems: "center",
      gap: 6,
      zIndex: 50,
    }}
  >
    <svg width="22" height="22" viewBox="0 0 24 24" fill={color}>
      <path d="M4 2L20 10L12 13L9 21L4 2Z" />
    </svg>
    <span
      style={{
        backgroundColor: color,
        color: "#FFFFFF",
        padding: "5px 12px",
        borderRadius: 999,
        fontSize: 13,
        fontWeight: 700,
        boxShadow: "0 8px 20px rgba(37, 99, 235, 0.25)",
      }}
    >
      {label}
    </span>
  </div>
);

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = interpolate(frame, [0, 150], [0.96, 1.04]);
  const text = "Write code & answer tickets";
  const chars = Math.floor(interpolate(frame, [10, 85], [0, text.length], { extrapolateRight: "clamp" }));
  const badge1 = spring({ frame: frame - 85, fps, config: { damping: 12 } });
  const badge2 = spring({ frame: frame - 102, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        transform: `scale(${scale})`,
      }}
    >
      <DotGridBackground opacity={0.5} />
      <div style={{ letterSpacing: 4, fontSize: 14, fontWeight: 800, color: "#64748B", marginBottom: 28, zIndex: 2 }}>
        FROM INTENT TO OUTCOME
      </div>
      <div
        style={{
          backgroundColor: "#FFFFFF",
          padding: "24px 36px",
          borderRadius: 20,
          boxShadow: "0 20px 55px rgba(37, 99, 235, 0.10)",
          border: "1.5px solid #DBEAFE",
          display: "flex",
          alignItems: "center",
          gap: 16,
          minWidth: 680,
          zIndex: 2,
        }}
      >
        <span style={{ fontSize: 22, color: "#2563EB", fontWeight: 800 }}>⌘</span>
        <span style={{ fontSize: 32, fontWeight: 700, color: "#0F172A" }}>
          {text.slice(0, chars)}
          <span style={{ color: "#2563EB" }}>|</span>
        </span>
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: 24, zIndex: 2 }}>
        <div
          style={{
            opacity: badge1,
            transform: `translateY(${(1 - badge1) * 12}px)`,
            backgroundColor: "#ECFDF5",
            color: "#059669",
            padding: "8px 18px",
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 15,
            border: "1px solid #A7F3D0",
          }}
        >
          ✓ PR #482 Merged
        </div>
        <div
          style={{
            opacity: badge2,
            transform: `translateY(${(1 - badge2) * 12}px)`,
            backgroundColor: "#EFF6FF",
            color: "#2563EB",
            padding: "8px 18px",
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 15,
            border: "1px solid #BFDBFE",
          }}
        >
          ✓ 1,204 Tickets Resolved
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 360], [1, 1.07]);
  const prompt = "Execute $2.5M Vendor Payout";
  const chars = Math.floor(interpolate(frame, [15, 110], [0, prompt.length], { extrapolateRight: "clamp" }));
  const alertPop = spring({ frame: frame - 125, fps, config: { damping: 11 } });
  const shakeX = frame >= 125 && frame <= 142 ? Math.sin(frame * 2.5) * 8 : 0;
  const tiles = Array.from({ length: 24 });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F8FAFC",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -60,
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 16,
          opacity: 0.55,
          transform: `translateY(${interpolate(frame, [0, 360], [0, -80])}px) scale(${zoom})`,
        }}
      >
        {tiles.map((_, i) => (
          <div key={i} style={{ backgroundColor: "#FFFFFF", borderRadius: 14, padding: 16, border: "1px solid #E2E8F0" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B" }}>
              {i % 2 === 0 ? "ERP LEDGER #TX-90" + i : "WIRE SETTLEMENT"}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", marginTop: 6 }}>
              ${(240 + i * 37).toLocaleString()},000
            </div>
          </div>
        ))}
      </div>

      <div style={{ zIndex: 10, textAlign: "center", transform: `scale(${zoom}) translateX(${shakeX}px)` }}>
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: 3, color: "#DC2626", marginBottom: 10 }}>
          THE ENTERPRISE AI WALL
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, color: "#0F172A", marginBottom: 30 }}>
          Fluent isn't the same as safe.
        </div>
        <div
          style={{
            backgroundColor: "#FFFFFF",
            padding: "28px 42px",
            borderRadius: 24,
            boxShadow: "0 25px 60px rgba(15, 23, 42, 0.12)",
            border: "2px solid #E2E8F0",
            minWidth: 720,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B", letterSpacing: 2, marginBottom: 10 }}>
            LIVE AUTONOMOUS TRANSACTION
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#0F172A" }}>
            {prompt.slice(0, chars)}
            <span style={{ color: "#2563EB" }}>|</span>
          </div>
          <div
            style={{
              marginTop: 20,
              opacity: alertPop,
              transform: `scale(${0.9 + alertPop * 0.1})`,
              backgroundColor: "#FEF2F2",
              border: "1.5px solid #EF4444",
              color: "#B91C1C",
              padding: "12px 20px",
              borderRadius: 12,
              fontWeight: 700,
              fontSize: 17,
            }}
          >
            ⚠ CRITICAL: LLM Hallucinated Routing Number — $2.5M At Risk
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3RevealVortex: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const orbScale = spring({ frame, fps, config: { damping: 14 } });
  const logoReveal = spring({ frame: frame - 110, fps, config: { damping: 12 } });
  const swirlAngle = interpolate(frame, [0, 240], [0, Math.PI * 2.5]);
  const vortexRadius = interpolate(frame, [0, 130], [420, 0], { extrapolateRight: "clamp" });
  const tags = ["ERP", "SQL", "FINTECH", "BANKING", "SAP", "ORACLE", "LEDGER", "Z3-PROOF", "AUDIT", "SWIFT", "ZERO-TRUST", "API"];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      <DotGridBackground opacity={0.35} />
      {tags.map((tag, i) => {
        const angle = swirlAngle + (i / tags.length) * Math.PI * 2;
        const x = Math.cos(angle) * vortexRadius;
        const y = Math.sin(angle) * (vortexRadius * 0.65);
        const cardOpacity = interpolate(frame, [95, 130], [1, 0], { extrapolateRight: "clamp" });
        return (
          <div
            key={tag}
            style={{
              position: "absolute",
              transform: `translate(${x}px, ${y}px)`,
              opacity: cardOpacity,
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #DBEAFE",
              padding: "10px 18px",
              borderRadius: 12,
              fontWeight: 800,
              fontSize: 14,
              color: "#2563EB",
              boxShadow: "0 10px 25px rgba(37, 99, 235, 0.12)",
            }}
          >
            {tag}
          </div>
        );
      })}
      <div
        style={{
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: "radial-gradient(circle at 30% 30%, #DBEAFE, #3B82F6 55%, #4F46E5)",
          boxShadow: "0 0 120px rgba(59, 130, 246, 0.35)",
          transform: `scale(${orbScale * (1 - logoReveal * 0.15)})`,
          opacity: 1 - logoReveal * 0.85,
          position: "absolute",
        }}
      />
      <div style={{ opacity: logoReveal, transform: `scale(${0.85 + logoReveal * 0.15})`, textAlign: "center", zIndex: 10 }}>
        <Img src={staticFile("zeraos-logo.png")} style={{ width: 150, height: 150, objectFit: "contain", margin: "0 auto 16px" }} />
        <div style={{ fontSize: 64, fontWeight: 900, color: "#0F172A", letterSpacing: -2 }}>ZeraOS</div>
        <div style={{ fontSize: 22, fontWeight: 600, color: "#475569", marginTop: 8 }}>
          Real-Time Neuro-Symbolic Autonomous Agentic AI Operating System
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene4Architecture: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 300], [0.98, 1.05]);
  const pulseX = interpolate(frame % 60, [0, 60], [-140, 140]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#0F172A",
        transform: `scale(${zoom})`,
      }}
    >
      <DotGridBackground opacity={0.45} />
      <div style={{ fontSize: 14, letterSpacing: 4, color: "#2563EB", fontWeight: 800, marginBottom: 12, zIndex: 2 }}>
        NEURO-SYMBOLIC ENGINE
      </div>
      <div style={{ fontSize: 52, fontWeight: 900, marginBottom: 50, zIndex: 2 }}>Reason. Prove. Execute.</div>
      <div style={{ display: "flex", alignItems: "center", gap: 40, zIndex: 2 }}>
        <div style={{ width: 440, padding: 36, borderRadius: 24, backgroundColor: "#FFFFFF", border: "1.5px solid #E2E8F0", boxShadow: "0 20px 50px rgba(15, 23, 42, 0.06)" }}>
          <div style={{ fontSize: 13, color: "#4F46E5", fontWeight: 800, marginBottom: 8 }}>01 / NEURAL LAYER</div>
          <div style={{ fontSize: 30, fontWeight: 800, color: "#0F172A" }}>Neural Reasoning</div>
          <div style={{ fontSize: 17, color: "#475569", marginTop: 10 }}>
            Intent decomposition & multi-step agent planning
          </div>
        </div>
        <div style={{ width: 240, height: 5, backgroundColor: "#DBEAFE", position: "relative", borderRadius: 4 }}>
          <div style={{ position: "absolute", top: -28, left: "50%", transform: "translateX(-50%)", fontSize: 11, fontWeight: 800, color: "#2563EB", whiteSpace: "nowrap" }}>
            ⚡ FORMAL PROOF BEAM
          </div>
          <div style={{ width: 44, height: 12, borderRadius: 999, backgroundColor: "#2563EB", boxShadow: "0 0 22px rgba(37, 99, 235, 0.8)", position: "absolute", top: -3.5, left: "50%", transform: `translateX(${pulseX}px)` }} />
        </div>
        <div style={{ width: 440, padding: 36, borderRadius: 24, backgroundColor: "#F8FAFC", border: "2px solid #2563EB", boxShadow: "0 20px 55px rgba(37, 99, 235, 0.14)" }}>
          <div style={{ fontSize: 13, color: "#2563EB", fontWeight: 800, marginBottom: 8 }}>02 / SYMBOLIC KERNEL</div>
          <div style={{ fontSize: 30, fontWeight: 800, color: "#0F172A" }}>Z3 5.4.1 WASM</div>
          <div style={{ fontSize: 17, color: "#475569", marginTop: 10 }}>
            Embedded theorem prover • Mathematical constraint validation
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene5Verification: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 330], [0.98, 1.04]);
  const c1 = frame > 45;
  const c2 = frame > 95;
  const c3 = frame > 145;
  const badgePop = spring({ frame: frame - 175, fps, config: { damping: 12 } });
  const scanY = interpolate(frame % 90, [0, 90], [0, 100]);

  const rows = [
    { label: "Policy & AML Compliance Rules", done: c1 },
    { label: "Treasury Budget & Velocity Limit", done: c2 },
    { label: "Zero-Trust Cryptographic Auth", done: c3 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#0F172A",
        transform: `scale(${zoom})`,
      }}
    >
      <DotGridBackground opacity={0.45} />
      <div style={{ fontSize: 14, letterSpacing: 4, color: "#059669", fontWeight: 800, marginBottom: 12, zIndex: 2 }}>
        MILLISECOND VERIFICATION
      </div>
      <div style={{ fontSize: 50, fontWeight: 900, marginBottom: 42, zIndex: 2 }}>No action without proof.</div>
      <div style={{ width: 840, backgroundColor: "#FFFFFF", borderRadius: 24, padding: 36, border: "1.5px solid #E2E8F0", boxShadow: "0 25px 60px rgba(15, 23, 42, 0.08)", position: "relative", overflow: "hidden", zIndex: 2 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: `${scanY}%`, height: 3, background: "linear-gradient(90deg, transparent, #10B981, transparent)", opacity: 0.6 }} />
        {rows.map((r, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", borderBottom: i < 2 ? "1px solid #F1F5F9" : "none", fontSize: 22, fontWeight: 700, color: "#0F172A" }}>
            <span>{r.label}</span>
            <span style={{ padding: "6px 16px", borderRadius: 8, fontSize: 15, fontWeight: 800, backgroundColor: r.done ? "#ECFDF5" : "#F1F5F9", color: r.done ? "#059669" : "#64748B", border: r.done ? "1px solid #A7F3D0" : "1px solid #E2E8F0" }}>
              {r.done ? "✓ MATHEMATICALLY PROVEN" : "VERIFYING..."}
            </span>
          </div>
        ))}
        <div style={{ marginTop: 28, opacity: badgePop, transform: `scale(${0.92 + badgePop * 0.08})`, backgroundColor: "#ECFDF5", border: "1.5px solid #10B981", color: "#047857", padding: "16px 24px", borderRadius: 14, textAlign: "center", fontSize: 22, fontWeight: 800 }}>
          0% Hallucination Guarantee • Verified in 3.8ms
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene6Capabilities: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIdx = Math.min(3, Math.floor(frame / 80));
  const cursorPositions = [
    { x: 32, y: 42 },
    { x: 68, y: 42 },
    { x: 32, y: 74 },
    { x: 68, y: 74 },
  ];
  const cur = cursorPositions[activeIdx];

  const cards = [
    { num: "01", title: "Zero-Trust Multi-Tenancy", desc: "Isolated execution boundaries for every tenant." },
    { num: "02", title: "Bi-Directional ERP & CRM", desc: "SAP, NetSuite & Salesforce kept in real-time sync." },
    { num: "03", title: "Real-Time Financial Telemetry", desc: "Every dollar and token metered and auditable." },
    { num: "04", title: "Automated Saga Rollbacks", desc: frame > 260 ? "✓ State cleanly restored in 12ms" : "Instant rollback if any downstream step fails." },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAFAFC", justifyContent: "center", alignItems: "center", fontFamily: "Inter, system-ui, sans-serif", color: "#0F172A" }}>
      <DotGridBackground opacity={0.45} />
      <CursorBadge label="ZeraOS Kernel" color="#2563EB" x={cur.x} y={cur.y} />
      <div style={{ fontSize: 14, letterSpacing: 4, color: "#2563EB", fontWeight: 800, marginBottom: 10, zIndex: 2 }}>BUILT FOR ENTERPRISE SCALE</div>
      <div style={{ fontSize: 48, fontWeight: 900, marginBottom: 42, zIndex: 2 }}>Control at every layer.</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, width: 1060, zIndex: 2 }}>
        {cards.map((c, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div key={idx} style={{ backgroundColor: isActive ? "#EFF6FF" : "#FFFFFF", border: isActive ? "2px solid #2563EB" : "1.5px solid #E2E8F0", transform: `scale(${isActive ? 1.03 : 0.99})`, padding: 32, borderRadius: 22, boxShadow: isActive ? "0 20px 50px rgba(37, 99, 235, 0.14)" : "0 10px 25px rgba(15, 23, 42, 0.04)" }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#2563EB", marginBottom: 8 }}>{c.num} / CAPABILITY</div>
              <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 8, color: "#0F172A" }}>{c.title}</div>
              <div style={{ fontSize: 17, color: idx === 3 && frame > 260 ? "#059669" : "#475569", fontWeight: 600 }}>{c.desc}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Scene7SectorsAndKinetic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame >= 210) {
    const step = Math.floor((frame - 210) / 40);
    const localF = (frame - 210) % 40;
    const popScale = interpolate(localF, [0, 40], [0.94, 1.04]);
    const slides = [
      { bg: "#FFFFFF", fg: "#2563EB", top: "CONNECT", main: "Enterprise ERP & Core Banking" },
      { bg: "#F8FAFC", fg: "#4F46E5", top: "VERIFY WITH", main: "Z3 Formal Theorem Prover" },
      { bg: "#FFFFFF", fg: "#059669", top: "GUARANTEE", main: "Zero Hallucinations in Production" },
    ];
    const s = slides[Math.min(2, step)];
    return (
      <AbsoluteFill style={{ backgroundColor: s.bg, justifyContent: "center", alignItems: "center", fontFamily: "Inter, system-ui, sans-serif", color: "#0F172A", transform: `scale(${popScale})` }}>
        <DotGridBackground opacity={0.4} />
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 5, color: s.fg, marginBottom: 14, zIndex: 2 }}>{s.top}</div>
        <div style={{ fontSize: 64, fontWeight: 900, textAlign: "center", maxWidth: 1200, color: "#0F172A", zIndex: 2 }}>{s.main}</div>
      </AbsoluteFill>
    );
  }

  const sectors = [
    { num: "01", title: "FinTech & Banking", desc: "Governed autonomous financial workflows" },
    { num: "02", title: "Enterprise ERP", desc: "Reliable cross-system transaction execution" },
    { num: "03", title: "Autonomous Operations", desc: "From intent to mathematically verified outcome" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF", justifyContent: "center", alignItems: "center", fontFamily: "Inter, system-ui, sans-serif" }}>
      <DotGridBackground opacity={0.4} />
      <div style={{ fontSize: 14, letterSpacing: 4, color: "#2563EB", fontWeight: 800, marginBottom: 10, zIndex: 2 }}>WHERE ZERAOS WORKS</div>
      <div style={{ fontSize: 50, fontWeight: 900, color: "#0F172A", marginBottom: 46, zIndex: 2 }}>Mission-critical by design.</div>
      <div style={{ display: "flex", gap: 28, zIndex: 2 }}>
        {sectors.map((sec, i) => {
          const pop = spring({ frame: frame - i * 18, fps, config: { damping: 12 } });
          return (
            <div key={i} style={{ width: 360, backgroundColor: "#FFFFFF", padding: 36, borderRadius: 24, border: "1.5px solid #E2E8F0", boxShadow: "0 20px 45px rgba(15, 23, 42, 0.06)", opacity: pop, transform: `translateY(${(1 - pop) * 24}px)` }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#2563EB", marginBottom: 12 }}>{sec.num} / SECTOR</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", marginBottom: 10 }}>{sec.title}</div>
              <div style={{ fontSize: 17, color: "#475569", lineHeight: 1.5 }}>{sec.desc}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF", justifyContent: "center", alignItems: "center", fontFamily: "Inter, system-ui, sans-serif" }}>
      <DotGridBackground opacity={0.45} />
      <div style={{ position: "absolute", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(37,99,235,0.12), transparent 70%)" }} />
      <div style={{ opacity: pop, transform: `scale(${0.9 + pop * 0.1})`, textAlign: "center", zIndex: 2 }}>
        <Img src={staticFile("zeraos-logo.png")} style={{ width: 140, height: 140, objectFit: "contain", margin: "0 auto 18px" }} />
        <div style={{ fontSize: 64, fontWeight: 900, color: "#0F172A", letterSpacing: -2 }}>ZeraOS</div>
        <div style={{ fontSize: 26, fontWeight: 600, color: "#475569", marginTop: 10 }}>Deploy with mathematical certainty.</div>
        <div style={{ marginTop: 26, display: "inline-block", backgroundColor: "#2563EB", color: "#FFFFFF", padding: "14px 34px", borderRadius: 999, fontSize: 24, fontWeight: 800, boxShadow: "0 14px 35px rgba(37, 99, 235, 0.30)" }}>
          zeraos.ai
        </div>
        <div style={{ marginTop: 48, fontSize: 13, fontWeight: 700, letterSpacing: 3, color: "#94A3B8" }}>
          ZERAOS PRIVATE LIMITED
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ZeraOSLaunch: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      <Sequence from={0} durationInFrames={150}><Scene1Hook /></Sequence>
      <Sequence from={150} durationInFrames={360}><Scene2Problem /></Sequence>
      <Sequence from={510} durationInFrames={240}><Scene3RevealVortex /></Sequence>
      <Sequence from={750} durationInFrames={300}><Scene4Architecture /></Sequence>
      <Sequence from={1050} durationInFrames={330}><Scene5Verification /></Sequence>
      <Sequence from={1380} durationInFrames={330}><Scene6Capabilities /></Sequence>
      <Sequence from={1710} durationInFrames={330}><Scene7SectorsAndKinetic /></Sequence>
      <Sequence from={2040} durationInFrames={240}><Scene8Outro /></Sequence>
      <Audio src={staticFile("voiceover.mp3")} volume={1} />
    </AbsoluteFill>
  );
};
