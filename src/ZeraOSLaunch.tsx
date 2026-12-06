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
    <svg width="20" height="20" viewBox="0 0 24 24" fill={color}>
      <path d="M4 2L20 10L12 13L9 21L4 2Z" />
    </svg>
    <span
      style={{
        backgroundColor: color,
        color: "#fff",
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: 13,
        fontWeight: 700,
        boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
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
        backgroundColor: "#FAFAFC",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        transform: `scale(${scale})`,
      }}
    >
      <div style={{ letterSpacing: 4, fontSize: 14, fontWeight: 700, color: "#64748B", marginBottom: 28 }}>
        FROM INTENT TO OUTCOME
      </div>
      <div
        style={{
          backgroundColor: "#FFFFFF",
          padding: "24px 36px",
          borderRadius: 20,
          boxShadow: "0 20px 50px rgba(15, 23, 42, 0.08)",
          border: "1px solid #E2E8F0",
          display: "flex",
          alignItems: "center",
          gap: 16,
          minWidth: 680,
        }}
      >
        <span style={{ fontSize: 22, color: "#2563EB", fontWeight: 800 }}>⌘</span>
        <span style={{ fontSize: 32, fontWeight: 600, color: "#0F172A" }}>
          {text.slice(0, chars)}
          <span style={{ color: "#2563EB" }}>|</span>
        </span>
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: 24 }}>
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
  const tiles = Array.from({ length: 24 });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F1F5F9",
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
          opacity: 0.45,
          transform: `translateY(${interpolate(frame, [0, 360], [0, -80])}px) scale(${zoom})`,
        }}
      >
        {tiles.map((_, i) => (
          <div
            key={i}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 14,
              padding: 16,
              border: "1px solid #CBD5E1",
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B" }}>
              {i % 2 === 0 ? "ERP LEDGER #TX-90" + i : "WIRE SETTLEMENT"}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", marginTop: 6 }}>
              ${(240 + i * 37).toLocaleString()},000
            </div>
          </div>
        ))}
      </div>

      <div style={{ zIndex: 10, textAlign: "center", transform: `scale(${zoom})` }}>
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
            boxShadow: "0 25px 60px rgba(15, 23, 42, 0.16)",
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
              backgroundColor: "#F8FAFC",
              border: "1px solid #CBD5E1",
              padding: "10px 18px",
              borderRadius: 12,
              fontWeight: 800,
              fontSize: 14,
              color: "#E2E8F0",
            }}
          >
            {tag}
          </div>
        );
      })}
      <div
        style={{
          width: 240,
          height: 240,
          borderRadius: "50%",
          background: "radial-gradient(circle at 30% 30%, #93C5FD, #4F46E5 60%, #1E1B4B)",
          boxShadow: "0 0 110px rgba(79, 70, 229, 0.45)",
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
  const pulseX = interpolate(frame % 75, [0, 75], [-160, 160]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FAFAFC",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#0F172A",
        transform: `scale(${zoom})`,
      }}
    >
      <div style={{ fontSize: 14, letterSpacing: 4, color: "#2563EB", fontWeight: 700, marginBottom: 12 }}>
        NEURO-SYMBOLIC ENGINE
      </div>
      <div style={{ fontSize: 52, fontWeight: 800, marginBottom: 50 }}>Reason. Prove. Execute.</div>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ width: 440, padding: 36, borderRadius: 24, backgroundColor: "#FFFFFF", border: "1.5px solid #E2E8F0" }}>
          <div style={{ fontSize: 13, color: "#4F46E5", fontWeight: 800, marginBottom: 8 }}>01 / NEURAL LAYER</div>
          <div style={{ fontSize: 30, fontWeight: 800 }}>Neural Reasoning</div>
          <div style={{ fontSize: 17, color: "#475569", marginTop: 10 }}>
            Intent decomposition & multi-step agent planning
          </div>
        </div>
        <div style={{ width: 220, height: 4, backgroundColor: "#E2E8F0", position: "relative", borderRadius: 4 }}>
          <div style={{ position: "absolute", top: -28, left: "50%", transform: "translateX(-50%)", fontSize: 11, fontWeight: 800, color: "#2563EB", whiteSpace: "nowrap" }}>
            FORMAL PROOF GATE
          </div>
          <div style={{ width: 18, height: 18, borderRadius: "50%", backgroundColor: "#2563EB", boxShadow: "0 0 20px #2563EB", position: "absolute", top: -7, left: "50%", transform: `translateX(${pulseX}px)` }} />
        </div>
        <div style={{ width: 440, padding: 36, borderRadius: 24, backgroundColor: "#FFFFFF", border: "1.5px solid #0EA5E9", boxShadow: "0 0 45px rgba(14, 165, 233, 0.2)" }}>
          <div style={{ fontSize: 13, color: "#2563EB", fontWeight: 800, marginBottom: 8 }}>02 / SYMBOLIC KERNEL</div>
          <div style={{ fontSize: 30, fontWeight: 800 }}>Z3 5.4.1 WASM</div>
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

  const rows = [
    { label: "Policy & AML Compliance Rules", done: c1 },
    { label: "Treasury Budget & Velocity Limit", done: c2 },
    { label: "Zero-Trust Cryptographic Auth", done: c3 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FAFAFC",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#0F172A",
        transform: `scale(${zoom})`,
      }}
    >
      <div style={{ fontSize: 14, letterSpacing: 4, color: "#059669", fontWeight: 700, marginBottom: 12 }}>
        MILLISECOND VERIFICATION
      </div>
      <div style={{ fontSize: 50, fontWeight: 800, marginBottom: 42 }}>No action without proof.</div>
      <div style={{ width: 840, backgroundColor: "#FFFFFF", borderRadius: 24, padding: 36, border: "1.5px solid #E2E8F0" }}>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", borderBottom: i < 2 ? "1px solid #E2E8F0" : "none", fontSize: 22, fontWeight: 600 }}>
            <span>{r.label}</span>
            <span style={{ padding: "6px 16px", borderRadius: 8, fontSize: 15, fontWeight: 800, backgroundColor: r.done ? "rgba(16, 185, 129, 0.15)" : "rgba(148, 163, 184, 0.1)", color: r.done ? "#059669" : "#64748B" }}>
              {r.done ? "✓ MATHEMATICALLY PROVEN" : "VERIFYING..."}
            </span>
          </div>
        ))}
        <div style={{ marginTop: 28, opacity: badgePop, transform: `scale(${0.92 + badgePop * 0.08})`, backgroundColor: "rgba(16, 185, 129, 0.16)", border: "1.5px solid #059669", color: "#059669", padding: "16px 24px", borderRadius: 14, textAlign: "center", fontSize: 22, fontWeight: 800 }}>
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
      <CursorBadge label="ZeraOS Kernel" color="#2563EB" x={cur.x} y={cur.y} />
      <div style={{ fontSize: 14, letterSpacing: 4, color: "#2563EB", fontWeight: 700, marginBottom: 10 }}>BUILT FOR ENTERPRISE SCALE</div>
      <div style={{ fontSize: 48, fontWeight: 800, marginBottom: 42 }}>Control at every layer.</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, width: 1060 }}>
        {cards.map((c, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div key={idx} style={{ backgroundColor: isActive ? "#EFF6FF" : "#FFFFFF", border: isActive ? "2px solid #3B82F6" : "1.5px solid #E2E8F0", transform: `scale(${isActive ? 1.03 : 0.99})`, padding: 32, borderRadius: 22 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#2563EB", marginBottom: 8 }}>{c.num} / CAPABILITY</div>
              <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>{c.title}</div>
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
    const slides = [
      { bg: "#0F172A", fg: "#2563EB", top: "CONNECT", main: "Enterprise ERP & Core Banking" },
      { bg: "#F8FAFC", fg: "#4F46E5", top: "VERIFY WITH", main: "Z3 Formal Theorem Prover" },
      { bg: "#064E3B", fg: "#059669", top: "GUARANTEE", main: "Zero Hallucinations in Production" },
    ];
    const s = slides[Math.min(2, step)];
    return (
      <AbsoluteFill style={{ backgroundColor: s.bg, justifyContent: "center", alignItems: "center", fontFamily: "Inter, system-ui, sans-serif", color: "#0F172A" }}>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 5, color: s.fg, marginBottom: 14 }}>{s.top}</div>
        <div style={{ fontSize: 64, fontWeight: 900, textAlign: "center", maxWidth: 1200 }}>{s.main}</div>
      </AbsoluteFill>
    );
  }

  const sectors = [
    { num: "01", title: "FinTech & Banking", desc: "Governed autonomous financial workflows" },
    { num: "02", title: "Enterprise ERP", desc: "Reliable cross-system transaction execution" },
    { num: "03", title: "Autonomous Operations", desc: "From intent to mathematically verified outcome" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAFAFC", justifyContent: "center", alignItems: "center", fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ fontSize: 14, letterSpacing: 4, color: "#2563EB", fontWeight: 800, marginBottom: 10 }}>WHERE ZERAOS WORKS</div>
      <div style={{ fontSize: 50, fontWeight: 900, color: "#0F172A", marginBottom: 46 }}>Mission-critical by design.</div>
      <div style={{ display: "flex", gap: 28 }}>
        {sectors.map((sec, i) => {
          const pop = spring({ frame: frame - i * 18, fps, config: { damping: 12 } });
          return (
            <div key={i} style={{ width: 360, backgroundColor: "#FFFFFF", padding: 36, borderRadius: 24, border: "1.5px solid #E2E8F0", opacity: pop, transform: `translateY(${(1 - pop) * 24}px)` }}>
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
      <div style={{ opacity: pop, transform: `scale(${0.9 + pop * 0.1})`, textAlign: "center" }}>
        <Img src={staticFile("zeraos-logo.png")} style={{ width: 140, height: 140, objectFit: "contain", margin: "0 auto 18px" }} />
        <div style={{ fontSize: 64, fontWeight: 900, color: "#0F172A", letterSpacing: -2 }}>ZeraOS</div>
        <div style={{ fontSize: 26, fontWeight: 600, color: "#475569", marginTop: 10 }}>Deploy with mathematical certainty.</div>
        <div style={{ marginTop: 26, display: "inline-block", backgroundColor: "#2563EB", color: "#0F172A", padding: "14px 34px", borderRadius: 999, fontSize: 24, fontWeight: 800 }}>
          zeraos.ai
        </div>
        <div style={{ marginTop: 48, fontSize: 13, fontWeight: 700, letterSpacing: 3, color: "#475569" }}>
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
      <Audio
        src={staticFile("bg-music.mp3")}
        volume={(f) => (f > 2190 ? Math.max(0, 0.18 * (1 - (f - 2190) / 90)) : 0.18)}
      />
    </AbsoluteFill>
  );
};
