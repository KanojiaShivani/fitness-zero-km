function Contact() {
  return (
    <section className="contact">

      <div className="contact-container">

        <div className="contact-header">
          <h1 className="contact-title">Apply for Coaching</h1>
          <p className="contact-subtitle">Take the first step towards your fitness transformation. Fill out the application below and let's discuss how we can work together.</p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📧</div>
              <h3>Get Started Today</h3>
              <p>Ready to transform your body and mind? Our coaching programs are designed to fit your lifestyle and help you achieve sustainable results.</p>
            </div>

            <div className="info-card">
              <div className="info-icon">🎯</div>
              <h3>Personalized Approach</h3>
              <p>Every program is customized based on your goals, current fitness level, and schedule. No cookie-cutter solutions here.</p>
            </div>

            <div className="info-card">
              <div className="info-icon">⚡</div>
              <h3>Results You Can See</h3>
              <p>Join hundreds of clients who have transformed their bodies and confidence through our proven training methods.</p>
            </div>
          </div>

          <form className="contact-form">

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="Enter your full name" required />
            </div>

            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input type="number" id="age" name="age" placeholder="Your age" required />
            </div>

            <div className="form-group">
              <label htmlFor="occupation">Occupation</label>
              <input type="text" id="occupation" name="occupation" placeholder="Your profession" required />
            </div>

            <div className="form-group">
              <label htmlFor="goal">Fitness Goal</label>
              <select id="goal" name="goal" required>
                <option value="">Select your primary goal</option>
                <option value="weight-loss">Weight Loss</option>
                <option value="muscle-gain">Muscle Gain</option>
                <option value="strength">Build Strength</option>
                <option value="endurance">Improve Endurance</option>
                <option value="flexibility">Increase Flexibility</option>
                <option value="general">General Fitness</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="challenges">Current Challenges</label>
              <textarea id="challenges" name="challenges" placeholder="Describe any current fitness challenges or limitations" rows="3"></textarea>
            </div>

            <div className="form-group">
              <label htmlFor="commitment">Commitment Level (1-10)</label>
              <input type="range" id="commitment" name="commitment" min="1" max="10" defaultValue="7" />
              <div className="range-labels">
                <span>1</span>
                <span>10</span>
              </div>
            </div>

            <button type="submit" className="submit-btn">Submit Application</button>

          </form>

        </div>

      </div>

    </section>
  )
}

export default Contact