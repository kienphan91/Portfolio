import About from "./components/About";
import Banner from "./components/Banner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import { useState } from "react";

const App = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleDark = () => setIsDark((prev) => !prev);

  return (
    <div id="body" className={`${isDark ? "dark" : ""} font-nunito`}>
      <header className="relative min-h-[85vh] lg:min-h-screen hero-gradient overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-400/20 dark:bg-brand-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-32 w-80 h-80 bg-violet-400/15 dark:bg-violet-600/10 rounded-full blur-3xl" />
        </div>
        <Navbar darkHandler={toggleDark} isDark={isDark} />
        <Banner />
      </header>

      <main>
        <About />
        <Services />
        <Portfolio />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
