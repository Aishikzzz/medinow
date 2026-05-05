import React from "react"

const particles = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  size: index % 3 === 0 ? 14 : index % 2 === 0 ? 10 : 7,
  left: `${8 + (index * 7)}%`,
  top: `${12 + ((index * 9) % 68)}%`,
  delay: `${index * 0.35}s`,
  duration: `${5.5 + (index % 4)}s`
}))

function WelcomeScreen({ isClosing }) {
return (
<div className={`welcome-screen ${isClosing ? "welcome-screen--closing" : ""}`}>
  <div className="welcome-screen__backdrop" />
  <div className="welcome-screen__grid" />

  {particles.map((particle) => (
    <span
      key={particle.id}
      className="welcome-screen__particle"
      style={{
        width: `${particle.size}px`,
        height: `${particle.size}px`,
        left: particle.left,
        top: particle.top,
        animationDelay: particle.delay,
        animationDuration: particle.duration
      }}
    />
  ))}

  <div className="welcome-screen__pulse welcome-screen__pulse--one" />
  <div className="welcome-screen__pulse welcome-screen__pulse--two" />

  <div className="welcome-screen__content">
    <div className="welcome-screen__badge">Trusted Healthcare Experience</div>
    <div className="welcome-screen__icon-wrap">
      <div className="welcome-screen__icon-core" />
      <div className="welcome-screen__icon-ring" />
      <div className="welcome-screen__cross">
        <span />
        <span />
      </div>
    </div>

    <p className="welcome-screen__eyebrow">Modern care begins here</p>
    <h1 className="welcome-screen__title">Welcome to Your Safe &amp; Trusted Care Zone</h1>
    <p className="welcome-screen__subtitle">
      Smart pharmacy support, calmer care journeys, and a premium healthcare experience designed for everyday trust.
    </p>

    <div className="welcome-screen__status">
      <span className="welcome-screen__status-dot" />
      Preparing your care space
    </div>
  </div>
</div>
)
}

export default WelcomeScreen
