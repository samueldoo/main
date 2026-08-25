import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Project from "./components/Project";
import About from "./components/About";
import Skills from "./components/Skills";
import Works from "./components/Works";
import HireMe from "./components/HireMe";
import Footer from "./components/Footer";
import "./index.css";

const sectionMotion = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } } };

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar darkMode={darkMode} isOpen={isOpen} toggleMenu={() => setIsOpen((value) => !value)} toggleTheme={() => setDarkMode((value) => !value)} />
      <main>
        <Header />
        <AnimatePresence mode="wait">
          <motion.section id="featured" className="section-shell" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}><Project /></motion.section>
        </AnimatePresence>
        <motion.section id="about" className="section-shell" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}><About /></motion.section>
        <motion.section id="skills" className="section-shell" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}><Skills /></motion.section>
        <motion.section id="projects" className="section-shell" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}><Works /></motion.section>
        <motion.section className="section-shell" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}><HireMe /></motion.section>
      </main>
      <Footer />
    </div>
  );
}
export default App;
