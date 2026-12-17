export function GreetingIllustration() {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: "20px",
        padding: "1.75rem",
        background: "var(--bg-surface)",
        border: "1px solid var(--border-subtle)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
        <div style={{ display: "flex", gap: "0.45rem" }}>
          <span style={{ width: 11, height: 11, borderRadius: "9999px", background: "#ef4444" }} />
          <span style={{ width: 11, height: 11, borderRadius: "9999px", background: "#ff9500" }} />
          <span style={{ width: 11, height: 11, borderRadius: "9999px", background: "#257ea1" }} />
        </div>
        <span
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.75rem",
            color: "var(--accent)",
          }}
        >
          zain.config.ts
        </span>
      </div>

      <pre
        style={{
          margin: 0,
          padding: "1.1rem",
          borderRadius: "12px",
          background: "var(--bg-page)",
          border: "1px solid var(--border-subtle)",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.84rem",
          lineHeight: 1.7,
          overflowX: "auto",
          color: "var(--text-primary)",
        }}
      >
        <code>
          <span style={{ color: "var(--accent)" }}>const</span> developer = &#123;
          {"\n"}  name: <span style={{ color: "var(--accent-warm)" }}>&quot;Zain ul Abideen&quot;</span>,
          {"\n"}  role: <span style={{ color: "var(--accent-warm)" }}>&quot;Full Stack Web Developer&quot;</span>,
          {"\n"}  university: <span style={{ color: "var(--accent-warm)" }}>&quot;Superior University&quot;</span>,
          {"\n"}  graduation: <span style={{ color: "var(--accent-warm)" }}>&quot;Expected 2027 (Final Year)&quot;</span>,
          {"\n"}  focus: [<span style={{ color: "var(--accent-warm)" }}>&quot;Next.js&quot;</span>,{" "}
          <span style={{ color: "var(--accent-warm)" }}>&quot;React.js&quot;</span>,{" "}
          <span style={{ color: "var(--accent-warm)" }}>&quot;AI Integration&quot;</span>],
          {"\n"}&#125;;
        </code>
      </pre>

      <div
        style={{
          marginTop: "1rem",
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "0.65rem",
        }}
      >
        {[
          { label: "Status", value: "Final Year" },
          { label: "Primary", value: "Next.js" },
          { label: "Goal", value: "AI Integration" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              padding: "0.65rem 0.75rem",
              borderRadius: "10px",
              background: "var(--bg-page)",
              border: "1px solid var(--border-subtle)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{item.label}</div>
            <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--accent)" }}>{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsIllustration() {
  return (
    <svg viewBox="0 0 420 320" width="100%" height="auto" aria-hidden="true">
      <defs>
        <linearGradient id="dfTealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect x="24" y="28" width="372" height="248" rx="18" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="2" />
      <rect x="44" y="48" width="332" height="32" rx="8" fill="var(--bg-page)" stroke="var(--border-subtle)" />
      <circle cx="64" cy="64" r="5" fill="#ef4444" />
      <circle cx="82" cy="64" r="5" fill="#f59e0b" />
      <circle cx="100" cy="64" r="5" fill="#14b8a6" />
      <rect x="44" y="96" width="154" height="156" rx="12" fill="var(--bg-page)" stroke="var(--border-subtle)" />
      <rect x="60" y="114" width="90" height="10" rx="5" fill="#14b8a6" opacity="0.85" />
      <rect x="60" y="136" width="120" height="8" rx="4" fill="var(--text-muted)" opacity="0.45" />
      <rect x="60" y="154" width="104" height="8" rx="4" fill="var(--text-muted)" opacity="0.45" />
      <rect x="60" y="172" width="116" height="8" rx="4" fill="#f59e0b" opacity="0.7" />
      <rect x="60" y="196" width="76" height="26" rx="7" fill="url(#dfTealGrad)" />
      <rect x="214" y="96" width="162" height="72" rx="12" fill="var(--bg-page)" stroke="var(--border-subtle)" />
      <circle cx="244" cy="132" r="16" fill="#14b8a6" opacity="0.2" stroke="#14b8a6" strokeWidth="2" />
      <rect x="272" y="120" width="84" height="9" rx="4.5" fill="var(--text-primary)" opacity="0.8" />
      <rect x="272" y="136" width="62" height="8" rx="4" fill="var(--text-muted)" opacity="0.5" />
      <rect x="214" y="180" width="162" height="72" rx="12" fill="var(--bg-page)" stroke="var(--border-subtle)" />
      <circle cx="244" cy="216" r="16" fill="#f59e0b" opacity="0.2" stroke="#f59e0b" strokeWidth="2" />
      <rect x="272" y="204" width="84" height="9" rx="4.5" fill="var(--text-primary)" opacity="0.8" />
      <rect x="272" y="220" width="70" height="8" rx="4" fill="var(--text-muted)" opacity="0.5" />
      <rect x="130" y="284" width="160" height="10" rx="5" fill="var(--border-subtle)" />
    </svg>
  );
}

export function ProficiencyIllustration() {
  return (
    <svg viewBox="0 0 400 280" width="100%" height="auto" aria-hidden="true">
      <rect x="20" y="20" width="360" height="240" rx="18" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="2" />
      <path d="M56 208 L128 156 L196 174 L268 104 L344 74" fill="none" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="128" cy="156" r="7" fill="#14b8a6" />
      <circle cx="196" cy="174" r="7" fill="#f59e0b" />
      <circle cx="268" cy="104" r="7" fill="#14b8a6" />
      <circle cx="344" cy="74" r="8" fill="#f59e0b" />
      <rect x="56" y="48" width="120" height="12" rx="6" fill="var(--text-primary)" opacity="0.8" />
      <rect x="56" y="68" width="80" height="8" rx="4" fill="var(--text-muted)" opacity="0.5" />
      <rect x="56" y="224" width="288" height="4" rx="2" fill="var(--border-subtle)" />
    </svg>
  );
}
