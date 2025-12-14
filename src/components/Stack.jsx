export default function Stack() {
  const techs = ['React', 'Next.js', 'TypeScript', 'Three.js', 'GSAP', 'WebGL', 'Node.js', 'Figma']

  return (
    <section className="stack" id="stack">
      <div className="section-header">
        <span className="section-number">05</span>
        <h2 className="section-title">Tech Stack</h2>
        <p className="section-subtitle">Tools I work with</p>
      </div>

      <div className="stack-marquee">
        <div className="marquee-track">
          {[...techs, ...techs].map((tech, index) => (
            <span key={index}>
              <span className="marquee-item">{tech}</span>
              <span className="marquee-divider">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
