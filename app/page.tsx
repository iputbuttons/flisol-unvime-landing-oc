import { Metadata } from "next";
import { Navigation } from "./_components/Navigation";
import { CountdownBar } from "./_components/CountdownBar";
import { Hero } from "./_components/Hero";
import { WhatIsFlisol } from "./_components/WhatIsFlisol";
import { Agenda } from "./_components/Agenda";
import { Speakers } from "./_components/Speakers";
import { Sponsors } from "./_components/Sponsors";
import { InstallParty } from "./_components/InstallParty";
import { Location } from "./_components/Location";
import { Streaming } from "./_components/Streaming";
import { Registration } from "./_components/Registration";
import { Footer } from "./_components/Footer";
import { ToastContainer } from "./_components/_ui/Toast";
import { NetworkCanvas } from "./_components/_ui/NetworkCanvas";

export const metadata: Metadata = {
  title: "Software Libre. Para todos.",
};

export default function Home() {
  return (
    <>
      <CountdownBar />
      <Navigation />

      <main id="main-content" className="flex-1">
        <div className="relative">
          <NetworkCanvas />
          <Hero />
        </div>

        <WhatIsFlisol />
        <Agenda />
        <Speakers />
        <Sponsors />
        <InstallParty />
        <Location />
        <Streaming />
        <Registration />
      </main>

      <Footer />
      <ToastContainer />
    </>
  );
}
