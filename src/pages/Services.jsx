function Services() {
  return (
    <section className="services">

      <div className="services-container">

        <h1 className="services-title">Our Services</h1>

        <div className="services-grid">

          <div className="service-card">
            <div className="service-icon">🏋️‍♂️</div>
            <h3>Personal Coaching (1:1)</h3>
            <p>Fully customized program tailored to your specific goals, fitness level, and lifestyle. Get dedicated attention with personalized workouts and nutrition guidance.</p>
            <div className="service-features">
              <span>Custom workout plans</span>
              <span>Nutrition guidance</span>
              <span>Progress tracking</span>
              <span>Weekly check-ins</span>
            </div>
            <div className="coming-soon-badge">Offline</div>
            <button className="join-btn">Join Now</button>
          </div>

          <div className="service-card">
            <div className="service-icon">👥</div>
            <h3>Semi-Personal Training</h3>
            <p>Train in a small, motivated group of 3-5 people. Enjoy the benefits of group motivation while still receiving personalized attention and corrections.</p>
            <div className="service-features">
              <span>Small group setting</span>
              <span>Personalized corrections</span>
              <span>Group motivation</span>
              <span>Cost-effective</span>
            </div>
            <div className="coming-soon-badge">Offline</div>
            <button className="join-btn">Join Now</button>
          </div>

          <div className="service-card coming-soon">
            <div className="service-icon">🌐</div>
            <h3>Online Coaching</h3>
            <p>Comprehensive virtual training programs with video workouts, nutrition plans, and regular check-ins. Train from anywhere with professional guidance.</p>
            <div className="service-features">
              <span>Video workout library</span>
              <span>Virtual consultations</span>
              <span>Flexible scheduling</span>
              <span>Progress monitoring</span>
            </div>
            <div className="coming-soon-badge">Coming Soon</div>
          </div>

        </div>

        <div className="investment-section">
          <h2>Investment in Your Health</h2>
          <div className="pricing-card">
            <div className="price"><span>Starting with</span>₹20,000<span>/month only</span></div>
            <p>Investment starts here, with 3, 6, and 12-month programs designed to support your long-term progress</p>
            <div className="pricing-features">
              <div>✓ Personalized training programs</div>
              <div>✓ Nutrition guidance</div>
              <div>✓ Progress tracking</div>
              <div>✓ Unlimited support</div>
            </div>
          </div>
        </div>

      </div>

    </section>
  )
}

export default Services