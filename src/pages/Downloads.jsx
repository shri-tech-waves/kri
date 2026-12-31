import PageTitle from "../components/PageTitle";

export default function Downloads({ title }) {
  return (
    <main style={{ maxWidth: "800px", margin: "4rem auto", padding: "2rem", fontFamily: "'Segoe UI', sans-serif" }}>
      
      <PageTitle title={title} />
      
      {/* Main Heading */}
      <h1 style={{ fontSize: "2.5rem", color: "#1e293b", marginBottom: "1rem", textAlign: "center" }}>
        Downloads & Resources
      </h1>
      <p style={{ textAlign: "center", color: "#64748b", marginBottom: "3rem" }}>
        Access our corporate portfolio, service catalogs, and technical documents.
      </p>

      {/* Download Card */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        padding: "1.5rem 2rem", 
        background: "#f8fafc", 
        border: "1px solid #e2e8f0", 
        borderRadius: "12px",
        marginBottom: "1.5rem"
      }}>
        <div>
          <h2 style={{ fontSize: "1.2rem", color: "#1e3a8a", margin: "0 0 0.5rem 0", fontWeight: "700" }}>Sri Nav Tech Services Portfolio</h2>
          <p style={{ margin: 0, color: "#475569", fontSize: "0.9rem" }}>A comprehensive PDF outlining our core service offerings and capabilities.</p>
        </div>
        <a 
          href="/downloads/services.pdf" 
          download
          style={{ 
            padding: "0.75rem 1.5rem", 
            background: "#2563eb", 
            color: "white", 
            textDecoration: "none", 
            borderRadius: "8px", 
            fontWeight: "600",
            display: "inline-block"
          }}
        >
          Download PDF
        </a>
      </div>

      {/* BrailleBridge download card */}
      <div style={{
        padding: "1.5rem 2rem",
        background: "#f8fafc",
        border: "1px solid #e2e8f0",
        borderRadius: "12px"
      }}>
        <h2 style={{ fontSize: "1.2rem", color: "#1e3a8a", margin: "0 0 0.5rem 0", fontWeight: "700" }}>
          BrailleBridge
        </h2>
        <p style={{ margin: "0 0 0.25rem", color: "#475569", fontSize: "0.9rem" }}>
          Our Android app for blind and low-vision users, built for the Orbit Reader 20.
        </p>
        <p style={{ margin: "0 0 1rem", color: "#64748b", fontSize: "0.9rem" }}>
          Version 0.15 &middot; 27.6 MB (28,978,962 bytes)
        </p>

        <a
          href="https://github.com/shri-tech-waves/kri/releases/download/v0.15/BrailleBridge-0.15.apk"
          style={{
            padding: "0.75rem 1.5rem",
            background: "#2563eb",
            color: "white",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "600",
            display: "inline-block",
            marginBottom: "1.25rem"
          }}
        >
          Download BrailleBridge 0.15 (APK)
        </a>

        <h3 style={{ fontSize: "1rem", color: "#1e293b", margin: "0 0 0.5rem 0" }}>How to install it</h3>
        <ol style={{ margin: 0, paddingLeft: "1.25rem", color: "#475569", fontSize: "0.95rem", lineHeight: 1.7 }}>
          <li>Tap the download button. The file is saved to your phone's Downloads folder.</li>
          <li>Open the downloaded file.</li>
          <li>Android will say it cannot install apps from this source. Tap Settings on that message, turn on Allow from this source, then go back.</li>
          <li>Tap Install. When it finishes, BrailleBridge is in your list of apps.</li>
        </ol>
      </div>

    </main>
  );
}