import { useEffect, useState } from "react";
import { getCars } from "../services/carService";
import { FALLBACK_CARS } from "../data/site";

// Charge les voitures depuis Laravel; si l'API est off, on affiche les données locales.
export default function useCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    let alive = true;
    getCars()
      .then(({ data }) => {
        if (!alive) return;
        const list = Array.isArray(data) ? data : data.data;
        setCars(list?.length ? list : FALLBACK_CARS);
      })
      .catch(() => {
        if (!alive) return;
        setCars(FALLBACK_CARS);
        setOffline(true);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  return { cars, loading, offline };
}