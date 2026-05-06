function Result() {
  return (
    <section className="testimonials">
      <div className="section-title">
        <h3>In Their Words</h3>
        <h6>See what people say about our company</h6>
      </div>
      
      <div className="testimonial-container">

        {/* CARD 1 */}
        <div className="testimonial-card">
          <div className="testimonial-inner">

            <div className="testimonial-img">
              {/* <img src="/img/client1.jpeg" alt="client" /> */}
              <i className="fas fa-user"></i>
            </div>

            <div className="testimonial-content">
              <p>
                For the past years, I have been diagnosed with osteoporosis and have had four hip surgeries over the past 20 years. 
                After coming to Artemis twice/week for a year, my muscle mass went up 18%! I can see a notable difference in my muscle definition and strength.
              </p>

              <p>
                Beyond the physical changes, I feel more confident in my everyday movements. Tasks that once felt difficult now feel effortless.
              </p>

              <h4>— Arvind Pal</h4>
              <h5>— Bodyweight Strength & mobility Coach</h5>
            </div>

          </div>
        </div>

        {/* CARD 2 */}
        <div className="testimonial-card">
          <div className="testimonial-inner">

            <div className="testimonial-img">
              {/* <img src="/img/client1.jpeg" alt="client" /> */}
              <i className="fas fa-user"></i>
            </div>

            <div className="testimonial-content">
              <p>
                For the past years, I have been diagnosed with osteoporosis and have had four hip surgeries over the past 20 years. 
                After coming to Artemis twice/week for a year, my muscle mass went up 18%.
              </p>

              <p>
                I now feel more confident, stable, and stronger in daily life. This training has completely changed how I move.
              </p>

              <h4>— Shivani Kanojia</h4>
              <h5>— Web Developer</h5>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Result