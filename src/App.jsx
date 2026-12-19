import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Ai from "./components/Ai.jsx";
import About from "./components/About.jsx";
import Work from "./components/Work.jsx";
import Process from "./components/Process.jsx";
import Clients from "./components/Clients.jsx";
import Simulator from "./components/Simulator.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Chat from "./components/Chat.jsx";

export default function App() {
  // Demande préparée par le simulateur, le diagnostic ou l'assistant : elle remplit le formulaire.
  const [request, setRequest] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Ai onTryChat={() => setChatOpen(true)} onRequest={setRequest} />
        <About />
        <Work />
        <Process />
        <Clients />
        <Simulator onRequest={setRequest} />
        <Contact request={request} />
      </main>
      <Footer />
      <Chat open={chatOpen} setOpen={setChatOpen} onRequest={setRequest} />
    </>
  );
}
