export default function CodeReview() {
  return (
    <section>
      <h2>Informal Code Review</h2>
      <p className="muted">
        Pre-enhancement walkthrough covering existing functionality, code analysis, and planned
        improvements across software design, algorithms, and databases.
      </p>

      <div className="card" style={{ marginTop: '24px' }}>
        <span className="badge">Video Walkthrough</span>
        <h3>Capstone Enhancement Plan</h3>
        <div className="video-frame">
          <iframe
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="Capstone Informal Code Review"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="meta">
          <span>1. Existing Functionality</span>
          <span>2. Code Analysis</span>
          <span>3. Planned Enhancements</span>
        </div>
      </div>
    </section>
  );
}
