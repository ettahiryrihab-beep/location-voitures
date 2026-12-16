import { useMemo, useState } from "react";
import CarArt from "./components/CarArt";
import useCars from "./hooks/useCars";
import { SITE, BRANDS, CATEGORIES } from "./data/site";
import Booking from "./pages/Booking";

const STEPS = [
  ["01", "Choisissez", "Sélectionnez la voiture, les dates et le lieu de prise en charge."],
  ["02", "Confirmez", "Validez votre réservation, paiement simple et sécurisé."],
  ["03", "Roulez", "Recevez les clés et profitez de la route, on s’occupe du reste."],
];

const FEATURES = [
  ["Assistance 7/7", "Une équipe disponible tous les jours, à chaque étape de la location."],
  ["Livraison rapide", "Nous livrons le véhicule à votre hôtel, domicile ou à l’aéroport."],
  ["100% assuré", "Couverture complète incluse sur chaque location."],
];

const fmt = (n) => Number(n).toLocaleString("fr-FR");

export default function App() {
  const { cars, loading, offline } = useCars();
  const [cat, setCat] = useState("Tous");

  // Gestion de la page de réservation
  const [showBooking, setShowBooking] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);

  // Ouvrir la page de réservation
  const openBooking = (car = null) => {
    setSelectedCar(car);
    setShowBooking(true);
  };

  // Retour à la page d'accueil
  const closeBooking = () => {
    setShowBooking(false);
    setSelectedCar(null);
  };

  const list = useMemo(
    () => (cat === "Tous" ? cars : cars.filter((c) => c.category === cat)),
    [cars, cat]
  );

  // Afficher la page de réservation
  if (showBooking) {
    return (
      <Booking
        onBack={closeBooking}
        initialCar={selectedCar}
        cars={cars}
      />
    );
  }

  return (
    <>
      {/* NAV */}
      <header className="wrap nav">
        <a href="#top" className="logo">
          DRIVE<span>HOUSE</span>
        </a>

        <nav className="nav-links">
          <a href="#flotte">La flotte</a>
          <a href="#avantages">Pourquoi nous</a>
          <a href="#etapes">Comment ça marche</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          type="button"
          className="btn btn-cream btn-sm"
          onClick={() => openBooking()}
        >
          Réserver
        </button>
      </header>

      {/* HERO */}
      <section id="top" className="wrap hero">
        <div className="hero-grid">
          <div className="hero-text">
            <span className="pill">
              <i /> Disponible partout au Maroc
            </span>

            <h1>
              Conduisez
              <br />
              <em>l’exception.</em>
            </h1>

            <p className="lead">
              Location de voitures de luxe, sans frais cachés. Réservez en 2 minutes,
              recevez les clés en 1 heure.
            </p>

            <div className="row">
              <a href="#flotte" className="btn btn-cream">
                Voir la flotte
              </a>

              <a href="#contact" className="btn btn-line">
                Nous contacter
              </a>
            </div>

            <dl className="stats">
              <div>
                <dt>120+</dt>
                <dd>Véhicules</dd>
              </div>

              <div>
                <dt>4 800+</dt>
                <dd>Clients satisfaits</dd>
              </div>

              <div>
                <dt>7/7</dt>
                <dd>Assistance</dd>
              </div>
            </dl>
          </div>

          <div className="arch">
            <span className="arch-glow" />
            <span className="arch-floor" />
            <span className="arch-tag">Collection 2026</span>
            <CarArt category="Sport" className="arch-car" />
          </div>
        </div>

        <form
          className="search"
          onSubmit={(e) => {
            e.preventDefault();
            openBooking();
          }}
        >
          <label>
            <span>Lieu de prise en charge</span>
            <select defaultValue="">
              <option value="">Choisir une ville</option>
              {SITE.cities.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>

          <label>
            <span>Date de début</span>
            <input type="date" />
          </label>

          <label>
            <span>Date de fin</span>
            <input type="date" />
          </label>

          <button className="btn btn-red" type="submit">
            Rechercher
          </button>
        </form>
      </section>

      {/* BRANDS */}
      <section className="brands">
        <div className="wrap brands-row">
          {BRANDS.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </section>

      {/* FLEET */}
      <section id="flotte" className="sec sec-cream">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="eyebrow">Notre flotte</span>
              <h2>
                Choisissez votre <em>monture.</em>
              </h2>
              <p>
                Des voitures irréprochables, entretenues de bout en bout.
                Prêtes à prendre la route.
              </p>
            </div>

            <div className="chips" role="tablist">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={cat === c}
                  className={cat === c ? "chip on" : "chip"}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="cars">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="car skel" />
                ))
              : list.map((car) => (
                  <article className="car" key={car.id}>
                    <div className="car-media">
                      <span className="car-cat">{car.category}</span>
                      <CarArt
                        category={car.category}
                        className="car-art"
                      />
                    </div>

                    <div className="car-body">
                      <h3>{car.name}</h3>

                      <p className="specs">
                        {car.seats} places · {car.transmission} · {car.fuel}
                      </p>

                      <div className="car-foot">
                        <div>
                          <strong>{fmt(car.price_per_day)}</strong>
                          <small> MAD/jour</small>
                        </div>

                        <button
                          type="button"
                          className="btn btn-cream btn-sm"
                          onClick={() => openBooking(car)}
                        >
                          Réserver
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
          </div>

          {offline && (
            <p className="note">
              Mode démo : l’API Laravel n’est pas joignable.
            </p>
          )}
        </div>
      </section>

      {/* FEATURES */}
      <section id="avantages" className="sec sec-red">
        <div className="wrap">
          <span className="eyebrow blue">Pourquoi DriveHouse</span>

          <h2>
            Le luxe, <em>sans les complications.</em>
          </h2>

          <div className="bento">
            <div className="tile tile-dark span3">
              <p className="big">0 MAD</p>
              <h3>de frais cachés</h3>
              <p>
                Le prix affiché est le prix payé. Tarifs transparents,
                assurance incluse.
              </p>
            </div>

            <div className="tile tile-blue span3">
              <h3 className="t-lg">Véhicules récents</h3>
              <p>
                Une flotte renouvelée chaque saison, nettoyée et contrôlée
                avant chaque départ.
              </p>
            </div>

            {FEATURES.map(([t, d]) => (
              <div className="tile tile-soil span2" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section id="etapes" className="sec sec-blue">
        <div className="wrap">
          <span className="eyebrow">Simple</span>

          <h2>
            3 étapes. <em>C’est tout.</em>
          </h2>

          <div className="steps">
            {STEPS.map(([n, t, d]) => (
              <div className="step" key={n}>
                <span className="step-n">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="sec sec-soil cta">
        <div className="wrap">
          <span className="eyebrow blue">Une question ?</span>

          <h2>
            Parlons de votre <em>prochain trajet.</em>
          </h2>

          <p>
            Notre équipe vous répond en quelques minutes, 7 jours sur 7.
          </p>

          <div className="row center">
            <a
              className="btn btn-cream"
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            >
              {SITE.phone}
            </a>

            <a
              className="btn btn-line"
              href={`mailto:${SITE.email}`}
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="wrap footer">
        <span className="logo">
          DRIVE<span>HOUSE</span>
        </span>

        <span>
          © {new Date().getFullYear()} DriveHouse. Tous droits réservés.
        </span>

        <span>Location de voitures de luxe au Maroc</span>
      </footer>
    </>
  );
}