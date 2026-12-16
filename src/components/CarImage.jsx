import { useState } from "react";
import CarArt from "./CarArt";

export default function CarImage({ src, alt, category, photoClass, artClass }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <CarArt category={category} className={artClass} />;

  return (
    <img src={src} alt={alt} className={photoClass} loading="lazy" onError={() => setFailed(true)} />
  );
}