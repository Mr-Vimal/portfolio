import About from "./components/About";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Project from "./components/Project";
import Testimonials from "./components/Testimonials";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Project />
        <Testimonials />
        <Contact/>
      </main>
    </>
  );
};

export default App;
