import PageTitle from "../components/PageTitle";

export default function Downloads({ title }) {
  return (
    <main className="page page-wide">
      
      <PageTitle title={title} />
      
      {/* Main Heading */}
      <h1>Downloads &amp; Resources</h1>
      <p className="page-lede">
        Access our corporate portfolio, service catalogs, and technical documents.
      </p>

      {/* Download Card */}
      <div className="card download-card">
        <div className="download-text">
          <h2>Sri Nav Tech Services Portfolio</h2>
          <p>A comprehensive PDF outlining our core service offerings and capabilities.</p>
        </div>
        <div className="download-actions">
          <a href="/downloads/services.pdf" download className="btn btn-primary">
            Download PDF
          </a>
        </div>
      </div>

      {/* BrailleBridge download card */}
      <div className="card">
        <div className="download-card">
          <div className="download-text">
            <h2>BrailleBridge</h2>
            <p>Our Android app for blind and low-vision users, built for the Orbit Reader 20.</p>
            <p className="download-meta">Version 0.15.6 &middot; 17.2 MB (17,195,871 bytes)</p>
          </div>
          <div className="download-actions">
            <a
              href="https://github.com/Sachin-patel-4/BrailleBridge/releases/download/v0.15.6/BrailleBridge-0.15.6.apk"
              className="btn btn-primary"
            >
              Download BrailleBridge 0.15.6 (APK)
            </a>
          </div>
        </div>

        <div className="install-steps">
          <h3>How to install it</h3>
          <ol>
            <li>Tap the download button. The file is saved to your phone's Downloads folder.</li>
            <li>Open the downloaded file.</li>
            <li>Android will say it cannot install apps from this source. Tap Settings on that message, turn on Allow from this source, then go back.</li>
            <li>Tap Install. When it finishes, BrailleBridge is in your list of apps.</li>
          </ol>
        </div>
      </div>

    </main>
  );
}
