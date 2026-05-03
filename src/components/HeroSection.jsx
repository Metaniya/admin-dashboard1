export default function HeroSection() {
  return (
    <div className="relative rounded-xl bg-[#0d1424] p-8 min-h-[200px]" style={{ overflow: "hidden" }}>
      <style>{`
        @keyframes aurora1 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          33% { transform: translate(8%, -10%) scale(1.1); }
          66% { transform: translate(-8%, 8%) scale(0.92); }
        }
        @keyframes aurora2 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          33% { transform: translate(-10%, 8%) scale(1.08); }
          66% { transform: translate(10%, -5%) scale(1.12); }
        }
        @keyframes aurora3 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          50% { transform: translate(6%, 10%) scale(0.9); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .blob1 { animation: aurora1 6s ease-in-out infinite; }
        .blob2 { animation: aurora2 8s ease-in-out infinite; }
        .blob3 { animation: aurora3 10s ease-in-out infinite; }
        .live-dot { animation: blink 2s ease-in-out infinite; }
      `}</style>

      {/* Blobs */}
      <div
        className="blob1"
        style={{
          position: "absolute", width: 500, height: 400,
          borderRadius: "50%", background: "rgba(99,102,241,0.4)",
          filter: "blur(80px)", top: -100, left: -100,
        }}
      />
      <div
        className="blob2"
        style={{
          position: "absolute", width: 450, height: 350,
          borderRadius: "50%", background: "rgba(6,182,212,0.3)",
          filter: "blur(80px)", top: -80, right: 0,
        }}
      />
      <div
        className="blob3"
        style={{
          position: "absolute", width: 400, height: 300,
          borderRadius: "50%", background: "rgba(139,92,246,0.25)",
          filter: "blur(80px)", bottom: -80, right: 100,
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10 }}>
        <div className="flex items-center gap-2 mb-3">
          <div className="live-dot w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs text-emerald-400 font-semibold uppercase tracking-widest">
            Live Dashboard
          </span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Good morning, Metaniya ✦
        </h1>
        <p className="text-slate-400 text-sm">
          Here's what's happening across your platform today.
        </p>
      </div>
    </div>
  )
}