
import Header from "./components/Header";
import Programme from "./components/Programme";
import Projet from "./components/Projet";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0A0C09]">
      <Header />
      <Programme />
      <Projet />
      <Contact />
      <Footer />
    </main>
  );
}
