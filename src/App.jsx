import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import "./style.css"

import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Result from "./pages/Result"
import Contact from "./pages/Contact"

function App() {
    return (
        <Router basename="/fitness-zero-km">

            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/results" element={<Result />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>

            <Footer />

        </Router>
    )
}

export default App
