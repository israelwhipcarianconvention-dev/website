import { useState } from 'react';
import { Link } from 'react-router-dom';
import backgroundVideo from '../imagesAndVideos/backgorundVideo (online-video-cutter.com).mp4';
import logo2026 from '../imagesAndVideos/logo2026.png';

const convationSlides = [
  {
    title: 'Acro Performance Highlights',
    description:
      'Team balance, dynamic skills and combined choreography in one competition showcase.',
  },
  {
    title: 'High-level Judging',
    description:
      'Scoring based on difficulty, execution, artistry and connection for every routine.',
  },
  {
    title: 'Local Israeli Clearing',
    description:
      'Secure payment tracking with local methods and a workflow built for your event.',
  },
];

const teacherSlides = [
  {
    name: 'Maya Rosen',
    role: 'Lead Balance Coach',
    description: 'Expert in paired acrobatic technique and team flow for senior competitors.',
  },
  {
    name: 'Eli Cohen',
    role: 'Dynamic Trainer',
    description: 'Focuses on vaults, tosses, and powerful movement sequences.',
  },
  {
    name: 'Gal Shemesh',
    role: 'Combined Performance Director',
    description: 'Guides routines that combine artistry with athletic stability.',
  },
];

const scheduleSlides = [
  {
    time: '08:30',
    title: 'Registration Open',
    details: 'Teams arrive, check in, and prepare for the first warm-up session.',
  },
  {
    time: '10:00',
    title: 'Qualification Rounds',
    details: 'Balance and dynamic routines are judged in separate pools.',
  },
  {
    time: '14:30',
    title: 'Final Performances',
    details: 'Top teams compete in the combined finals and awards begin.',
  },
];

export default function AllData() {
  const [convIndex, setConvIndex] = useState(0);
  const [teacherIndex, setTeacherIndex] = useState(0);
  const [scheduleIndex, setScheduleIndex] = useState(0);

  const nextSlide = (index, length, setter) => setter((index + 1) % length);
  const prevSlide = (index, length, setter) => setter((index - 1 + length) % length);

  return (
    <>
      <section className="section hero-section">
        <div className="hero-layout">
          <div className="hero-logo-panegl">
            <div className="logo-placeholder">
              <img src={logo2026} alt="LOGO2026" className="hero-logo-image" />
            </div>
            <div className="hero-logo-copy">
              <h1>All Data</h1>
              <p>
                Discover the Convation experience: event details, ticketing, teachers, schedule, food solutions and venue.
                Everything is ready for your actual data to be added later.
              </p>
              <div className="hero-actions">
                <Link to="/register" className="primary button">
                  Register Now
                </Link>
              </div>
            </div>
          </div>

          <div className="hero-video-panel">
            <video autoPlay muted loop playsInline className="hero-video" src={backgroundVideo}>
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      <section className="section split-section">
        <div className="slider-column">
          <div className="slider-card">
            <div className="slider-card-label">Slide {convIndex + 1} of {convationSlides.length}</div>
            <h3>{convationSlides[convIndex].title}</h3>
            <p>{convationSlides[convIndex].description}</p>
          </div>
          <div className="slider-controls">
            <button type="button" className="nav-button" onClick={() => prevSlide(convIndex, convationSlides.length, setConvIndex)}>
              Previous
            </button>
            <button type="button" className="nav-button" onClick={() => nextSlide(convIndex, convationSlides.length, setConvIndex)}>
              Next
            </button>
          </div>
        </div>

        <div className="text-column">
          <h2>About the Convation</h2>
          <p>
            The Acro Convation is a full-day event for acro teams, focusing on balance, dynamic and combined disciplines.
            This page is built for your summary data and can be updated with real athlete and payment records later.
          </p>
          <ul className="feature-list">
            <li>Event structure with warm-up, qualification and finals.</li>
            <li>Ticket purchase and local payment clearing flow.</li>
            <li>Teacher guidance, schedule overview, and food solutions.</li>
          </ul>
        </div>
      </section>

      <section className="section info-grid">
        <article className="info-card">
          <h3>When it starts</h3>
          <p>Saturday, June 29 — doors open at 08:30 and the first sessions begin at 10:00.</p>
        </article>
        <article className="info-card">
          <h3>Price</h3>
          <p>Early bird ticket starts at ₪450. Group packages and full-day passes are available.</p>
          <Link to="/clearing-payments" className="primary button">
            Buy a Ticket
          </Link>
        </article>
      </section>

      <section className="section slider-section">
        <div className="section-heading">
          <div>
            <h2>Our Teachers</h2>
            <p>Meet the coaching team leading the Convation workshops and competitive training.</p>
          </div>
          <div className="slider-controls">
            <button type="button" className="nav-button" onClick={() => prevSlide(teacherIndex, teacherSlides.length, setTeacherIndex)}>
              Prev
            </button>
            <button type="button" className="nav-button" onClick={() => nextSlide(teacherIndex, teacherSlides.length, setTeacherIndex)}>
              Next
            </button>
          </div>
        </div>

        <div className="teacher-card">
          <h3>{teacherSlides[teacherIndex].name}</h3>
          <span className="teacher-role">{teacherSlides[teacherIndex].role}</span>
          <p>{teacherSlides[teacherIndex].description}</p>
        </div>
      </section>

      <section className="section" id="who-for">
        <h2>Who is this Convation for?</h2>
        <div className="persona-grid">
          <div className="persona-card">
            <h3>Beginner Teams</h3>
            <p>Teams that want guidance, structure and a first competitive experience.</p>
          </div>
          <div className="persona-card">
            <h3>Experienced Athletes</h3>
            <p>Competitors looking to improve scoring, execution and competitive readiness.</p>
          </div>
          <div className="persona-card">
            <h3>Coaches & Directors</h3>
            <p>Organizers seeking clear event flow, payment tracking and schedule management.</p>
          </div>
        </div>
      </section>

      <section className="section ticket-section">
        <div className="ticket-copy">
          <h2>Buying a Ticket</h2>
          <p>
            Choose your ticket, confirm the price and complete the payment using the local Israeli clearing process.
          </p>
        </div>
        <div className="ticket-grid">
          <div className="ticket-card">
            <h3>Standard Pass</h3>
            <p>₪450 — access to the full event day with practice and finals.</p>
          </div>
          <div className="ticket-card">
            <h3>Group Pass</h3>
            <p>₪400 per person for groups of 5 or more. Great for clubs and teams.</p>
          </div>
          <div className="ticket-card">
            <h3>VIP Pass</h3>
            <p>₪650 — premium seating, expanded hospitality, and early entry.</p>
          </div>
        </div>
      </section>

      <section className="section slider-section">
        <div className="section-heading">
          <div>
            <h2>Schedule Preview</h2>
            <p>Swipe through the main day schedule to keep the event flow visible.</p>
          </div>
          <div className="slider-controls">
            <button type="button" className="nav-button" onClick={() => prevSlide(scheduleIndex, scheduleSlides.length, setScheduleIndex)}>
              Prev
            </button>
            <button type="button" className="nav-button" onClick={() => nextSlide(scheduleIndex, scheduleSlides.length, setScheduleIndex)}>
              Next
            </button>
          </div>
        </div>

        <div className="timeline-card">
          <span className="timeline-time">{scheduleSlides[scheduleIndex].time}</span>
          <h3>{scheduleSlides[scheduleIndex].title}</h3>
          <p>{scheduleSlides[scheduleIndex].details}</p>
        </div>
      </section>

      <section className="section food-section">
        <h2>פתרונות אוכל</h2>
        <div className="food-grid">
          <div className="food-card">
            <h3>ארוחת בוקר</h3>
            <p>בר אנרגיה, טוסטים קלים ומשקאות להפעלה לפני תחילת האירוע.</p>
          </div>
          <div className="food-card">
            <h3>ארוחת צהריים</h3>
            <p>מנות מהירות ובריאות לעיכול מהיר ותמיכה באנרגיה של הספורטאים.</p>
          </div>
          <div className="food-card">
            <h3>חטיפים ושתייה</h3>
            <p>שתייה קרה, חטיפי פרוטאין ופינוקים לשעות ההפסקה.</p>
          </div>
        </div>
      </section>

      <section className="section location-section">
        <div className="location-copy">
          <h2>Where</h2>
          <p>
            The Convation will be held in a central sports hall with easy access for teams and guests.
            Add the exact venue name and address here later.
          </p>
          <ul className="location-list">
            <li>Central location</li>
            <li>Easy parking and public transport</li>
            <li>Nearby hotels and dining options</li>
          </ul>
        </div>
        <div className="map-placeholder">מיקום האולם</div>
      </section>
    </>
  );
}
