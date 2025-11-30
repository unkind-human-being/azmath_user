"use client";

export default function OfflinePage() {
  const handleRetry = () => {
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #334155 0, #020617 55%, #000 100%)",
        color: "white",
        padding: "1.5rem",
      }}
    >
          <div
            style={{
              maxWidth: 420,
              width: "100%",
              padding: "2rem 2.5rem",
              borderRadius: "1.5rem",
              background: "rgba(15,23,42,0.95)",
              boxShadow: "0 18px 45px rgba(0,0,0,0.5)",
              border: "1px solid rgba(148,163,184,0.35)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>📴</div>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "0.5rem" }}>
              You&apos;re Offline
            </h1>
            <p style={{ fontSize: "0.95rem", color: "#cbd5f5", marginBottom: "1.25rem" }}>
              AZMATH still works after installation. Open it once while online,
              then you can come back even without wifi.
            </p>
            <button
              onClick={handleRetry}
              style={{
                padding: "0.75rem 1.5rem",
                borderRadius: 999,
                border: "none",
                background: "linear-gradient(135deg,#22c55e,#16a34a)",
                color: "white",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              🔁 Retry Connection
            </button>
          </div>
    </main>
  );
}
