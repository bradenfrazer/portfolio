import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Links } from "./components/Links";
import { Nav } from "./components/Nav";
import { Work } from "./components/Work";

function App() {
  return (
    <>
      <a
        className="sr-only z-50 rounded bg-white px-4 py-2 font-bold text-gray-950 focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
        href="#main-content"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main-content">
        <Hero />
        <Links />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
