import { useState } from "react";
import CarArt from "./CarArt";

// Affiche la photo si elle existe, sinon le dessin noir et beige.
export default function CarImage({ src, alt, category, photoClass, artClass }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <CarArt name={alt} category={category} className={artClass} />;

  return (
    <img src={src} alt={alt} className={photoClass} loading="lazy" onError={() => setFailed(true)} />
  );
}