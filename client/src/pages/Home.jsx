import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import SearchBar from "../components/SearchBar";
import EventCard from "../components/EventCard";
import { getApprovedEvents } from "../services/eventService";

import "../assets/styles/home.css";

import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";

const banners = [banner1, banner2, banner3];

function Home() {
  const [events, setEvents] = useState([]);

  const loadEvents = async () => {
    try {
      const res = await getApprovedEvents();
      setEvents(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // Returns the same banner for the same event every time
  const getBanner = (id) => {
    let sum = 0;

    for (let ch of id) {
      sum += ch.charCodeAt(0);
    }

    return banners[sum % banners.length];
  };

  return (
    <>
      <Navbar />
      <HeroSlider />
      <SearchBar />

      <section className="events-section">
        <h2>Upcoming Events</h2>

        {events.length === 0 ? (
          <p className="no-events">No events available yet.</p>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <EventCard
                key={event._id}
                event={event}
                banner={getBanner(event._id)}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;