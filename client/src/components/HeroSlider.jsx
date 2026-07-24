import { useEffect, useState } from "react";

import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";

const images = [banner1, banner2, banner3];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <img
        src={images[current]}
        alt="Banner"
        className="hero-image"
      />
    </section>
  );
}

export default HeroSlider;