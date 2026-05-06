import { useEffect } from "react"

function Problem() {

useEffect(() => {

const cards = document.querySelectorAll(".card")

const observer = new IntersectionObserver((entries) => {
entries.forEach((entry) => {

if(entry.isIntersecting){
entry.target.classList.add("show")
}

})
},
{
threshold:0.2
}
)

cards.forEach((card) => {
observer.observe(card)
})

},[])


return (
<section id="why" className="problem-section">

      <h2 className="section-title">Why Train With Me</h2>

      <div className="cards">

        <div className="card">
          <h2>The Problem</h2>

          <p>
            You sit for long hours and your body starts feeling stiff,
            tight, or weak. You tried working out… but something still
            feels missing.
          </p>

          <ul>
            <li>No real strength control</li>
            <li>Inconsistent routine</li>
            <li>Lack of mobility</li>
          </ul>
        </div>

        <div className="card">
          <h2>The Solution</h2>

          <p>At Fitness Zero KM, we focus on what actually matters:</p>

          <ul>
            <li>Improve joint mobility & flexibility</li>
            <li>Build real bodyweight strength</li>
            <li>Train efficiently (no wasted time)</li>
          </ul>

          <p>
            This is not just exercise. This is learning how to move
            better, feel better, and perform better.
          </p>
        </div>


        <div className="card">
          <h2>Who This Is For</h2>

          <ul>
            <li>Busy professionals & entrepreneurs</li>
            <li>People who feel stiff or low on energy</li>
            <li>Those who want strength + flexibility</li>
          </ul>

          <h2>Results You Can Expect</h2>

          <ul>
            <li>Pain-free movement</li>
            <li>Increased strength & control</li>
            <li>Better posture & energy</li>
            <li>Confidence in your body</li>
          </ul>

        </div>

      </div>

    </section>
)

}

export default Problem