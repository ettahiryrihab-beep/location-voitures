import { useMemo, useState } from "react";
import { SITE } from "../data/site";
import "./Booking.css";

const today = new Date().toLocaleDateString("en-CA");

export default function Booking({ onBack, initialCar, cars = [] }) {
  const [carId, setCarId] = useState(
    initialCar ? String(initialCar.id) : ""
  );

  const [city, setCity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Trouver la voiture sélectionnée
  const selectedCar = useMemo(
    () => cars.find((car) => String(car.id) === carId),
    [cars, carId]
  );

  // Calculer le nombre de jours
  const calculateDays = () => {
    if (!startDate || !endDate) return 0;

    const start = new Date(startDate + "T00:00:00");
    const end = new Date(endDate + "T00:00:00");

    const difference = end.getTime() - start.getTime();

    return difference > 0
      ? Math.round(difference / (1000 * 60 * 60 * 24))
      : 0;
  };

  const days = calculateDays();

  // Calculer le prix total
  const pricePerDay = Number(selectedCar?.price_per_day || 0);
  const totalPrice = days * pricePerDay;

  const formatPrice = (price) =>
    Number(price).toLocaleString("fr-FR");

  // Vérifier et préparer la réservation
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!selectedCar || !city || !startDate || !endDate) {
      setError("Veuillez remplir tous les champs de réservation.");
      return;
    }

    if (startDate < today) {
      setError("La date de début ne peut pas être dans le passé.");
      return;
    }

    if (days <= 0) {
      setError("La date de fin doit être après la date de début.");
      return;
    }

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError("Veuillez remplir vos informations personnelles.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Veuillez entrer une adresse email valide.");
      return;
    }

    const reservation = {
      car_id: selectedCar.id,
      car_name: selectedCar.name,
      city,
      start_date: startDate,
      end_date: endDate,
      number_of_days: days,
      price_per_day: pricePerDay,
      total_price: totalPrice,
      full_name: fullName,
      email,
      phone,
    };

    console.log("Reservation:", reservation);

    setMessage(
      "Votre demande a été préparée avec succès !"
    );
  };

  return (
    <main className="booking-page">

      {/* HEADER */}
      <header className="booking-header">
        <button
          type="button"
          className="booking-back"
          onClick={onBack}
        >
          ← Retour à l'accueil
        </button>

        <h1>
          DRIVE<span>HOUSE</span>
        </h1>
      </header>

      {/* TITLE */}
      <section className="booking-title">
        <span>DRIVEHOUSE EXPERIENCE</span>
        <h2>
          Réservez votre <em>voiture.</em>
        </h2>
        <p>
          Choisissez votre véhicule et profitez d'une expérience
          de location simple et confortable.
        </p>
      </section>

      {/* BOOKING FORM */}
      <form className="booking-form" onSubmit={handleSubmit}>

        <h3>01. Votre véhicule</h3>

        <div className="booking-field">
          <label htmlFor="car">Choisissez une voiture</label>

          <select
            id="car"
            value={carId}
            onChange={(e) => setCarId(e.target.value)}
            required
          >
            <option value="">Sélectionner une voiture</option>

            {cars.map((car) => (
              <option key={car.id} value={String(car.id)}>
                {car.name} - {formatPrice(car.price_per_day)} MAD/jour
              </option>
            ))}
          </select>
        </div>

        {selectedCar && (
          <div className="selected-car">
            <h4>{selectedCar.name}</h4>

            <p>
              {selectedCar.seats} places · {selectedCar.transmission} ·
              {selectedCar.fuel}
            </p>

            <strong>
              {formatPrice(pricePerDay)} MAD / jour
            </strong>
          </div>
        )}

        <h3>02. Dates et lieu</h3>

        <div className="booking-grid">

          <div className="booking-field">
            <label htmlFor="city">Ville de prise en charge</label>

            <select
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            >
              <option value="">Choisir une ville</option>

              {SITE.cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="booking-field">
            <label htmlFor="startDate">Date de début</label>

            <input
              id="startDate"
              type="date"
              min={today}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="endDate">Date de fin</label>

            <input
              id="endDate"
              type="date"
              min={startDate || today}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>

        </div>

        {/* PRICE CALCULATION */}
        <div className="price-summary">
          <h3>03. Résumé du prix</h3>

          <div className="price-line">
            <span>Prix par jour</span>
            <span>{formatPrice(pricePerDay)} MAD</span>
          </div>

          <div className="price-line">
            <span>Nombre de jours</span>
            <span>{days} jours</span>
          </div>

          <div className="price-total">
            <span>Prix total</span>
            <strong>{formatPrice(totalPrice)} MAD</strong>
          </div>
        </div>

        {/* CUSTOMER INFORMATION */}
        <h3>04. Vos informations</h3>

        <div className="booking-grid">

          <div className="booking-field">
            <label htmlFor="fullName">Nom complet</label>

            <input
              id="fullName"
              type="text"
              placeholder="Votre nom complet"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="email">Adresse email</label>

            <input
              id="email"
              type="email"
              placeholder="exemple@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="phone">Téléphone</label>

            <input
              id="phone"
              type="tel"
              placeholder="+212 6..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

        </div>

        {error && (
          <p className="booking-error">{error}</p>
        )}

        {message && (
          <p className="booking-success">{message}</p>
        )}

        <button type="submit" className="booking-submit">
          Confirmer la réservation
        </button>

        <p className="booking-note">
          Le montant affiché est une estimation basée sur
          le prix journalier et la durée de location.
        </p>

      </form>

      <footer className="booking-footer">
        © {new Date().getFullYear()} DRIVEHOUSE -
        Tous droits réservés.
      </footer>

    </main>
  );
}