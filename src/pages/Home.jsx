import { useCallback, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BrandMarquee from "../components/BrandMarquee";
import Fleet from "../components/Fleet";
import Features from "../components/Features";
import Steps from "../components/Steps";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import BookingModal from "../components/BookingModale";
import useCars from "../hooks/useCars";
import useReveal from "../hooks/useReveal";

export default function Home() {
  const { cars, loading, offline } = useCars();
  const [search, setSearch] = useState({ city: "", start: "", end: "" });
  const [modal, setModal] = useState({ open: false, car: null });

  useReveal();

  const openBooking = useCallback((car = null) => setModal({ open: true, car }), []);
  const closeBooking = useCallback(() => setModal({ open: false, car: null }), []);

  return (
    <>
      <Navbar onReserve={openBooking} />
      <main>
        <Hero
          search={search}
          setSearch={setSearch}
          onSearch={() => document.getElementById("flotte")?.scrollIntoView({ behavior: "smooth" })}
          onReserve={openBooking}
        />
        <BrandMarquee />
        <Fleet cars={cars} loading={loading} offline={offline} onReserve={openBooking} />
        <Features />
        <Steps />
        <Cta />
      </main>
      <Footer />
      {modal.open && (
        <BookingModal
          key={modal.car?.id ?? "free"}
          open
          car={modal.car}
          cars={cars}
          search={search}
          onClose={closeBooking}
        />
      )}
    </>
  );
}
