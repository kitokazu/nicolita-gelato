import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Flavors from "./components/Flavors";
import Story from "./components/Story";
import Archive from "./components/Archive";
import DogAside from "./components/DogAside";
import Visit from "./components/Visit";
import Press from "./components/Press";
import Footer from "./components/Footer";
import RevealOnScroll from "./components/RevealOnScroll";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Flavors />
        <hr className="rule" />
        <Story />
        <Archive />
        <DogAside />
        <Visit />
        <Press />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
