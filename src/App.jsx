import React from "react";
import "./App.css";
import Header from "./Header.jsx";
import About from "./about.jsx";
import Experience from "./Experience.jsx";
import Education from "./Education.jsx";
import Skills from "./Skills.jsx";
import Contact from "./Contact.jsx";

export default function App() {
    return (
        <div className="app">
            <Header />
            <main className="main-content">
                <section className="section">
                    <About />
                </section>
                <section className="section">
                    <Experience />
                </section>
                <section className="section">
                    <Education />
                </section>
                <section className="section">
                    <Skills />
                </section>
                <section className="section">
                    <Contact />
                </section>
            </main>
            <footer className="footer">© {new Date().getFullYear()} Your Name — CV</footer>
        </div>
    );
}
