import { useState, useEffect, useRef } from "react";

const COLORS = {
  bark: "#1B3A35",
  moss: "#1A9C8A",
  sage: "#3dbdaa",
  cream: "#FBF8F1",
  sand: "#F0E8D8",
  paw: "#E8552A",
  gold: "#8B5CF6",
  mist: "#B2E4DD",
  white: "#FFFFFF",
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap');
`;

const styles = `
  ${FONTS}
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'DM Sans', sans-serif; background: ${COLORS.white}; color: ${COLORS.bark}; }
  h1,h2,h3,h4 { font-family: 'Playfair Display', serif; }

  .site-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: ${COLORS.white}ee;
    backdrop-filter: blur(8px);
    border-bottom: 1px solid ${COLORS.sand};
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 2rem; height: 64px;
  }
  .nav-logo { font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 700; color: ${COLORS.bark}; display:flex;align-items:center;gap:8px; cursor:pointer; }
  .nav-logo span { color: ${COLORS.paw}; }
  .nav-links { display: flex; gap: 1.5rem; align-items: center; }
  .nav-links button { background: none; border: none; font-family: 'DM Sans', sans-serif; font-size: 0.875rem; font-weight: 500; color: ${COLORS.bark}; cursor: pointer; padding: 4px 0; opacity: 0.7; transition: opacity 0.2s; }
  .nav-links button:hover { opacity: 1; }
  .nav-links button.active { opacity: 1; border-bottom: 2px solid ${COLORS.paw}; }
  .nav-cta { background: ${COLORS.paw}; color: white; border: none; font-family: 'DM Sans', sans-serif; font-size: 0.875rem; font-weight: 500; padding: 8px 18px; border-radius: 20px; cursor: pointer; transition: background 0.2s; }
  .nav-cta:hover { background: ${COLORS.bark}; }

  .page { padding-top: 64px; min-height: 100vh; }

  /* HERO */
  .hero {
    background: ${COLORS.bark};
    min-height: calc(100vh - 64px);
    display: flex; align-items: center;
    position: relative; overflow: hidden;
    padding: 4rem 2rem;
  }
  .hero-texture {
    position: absolute; inset: 0; opacity: 0.04;
    background-image: radial-gradient(circle, ${COLORS.cream} 1px, transparent 1px);
    background-size: 24px 24px;
  }
  .hero-accent {
    position: absolute; right: -80px; top: -80px;
    width: 500px; height: 500px; border-radius: 50%;
    background: ${COLORS.paw}18;
  }
  .hero-accent2 {
    position: absolute; left: -60px; bottom: -60px;
    width: 300px; height: 300px; border-radius: 50%;
    background: ${COLORS.sage}15;
  }
  .hero-inner { max-width: 700px; margin: 0 auto; position: relative; z-index: 1; }
  .hero-tag { display: inline-block; background: ${COLORS.paw}30; color: ${COLORS.gold}; font-size: 0.75rem; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; padding: 5px 14px; border-radius: 20px; margin-bottom: 1.5rem; }
  .hero h1 { font-size: clamp(2.5rem, 6vw, 4rem); color: ${COLORS.cream}; line-height: 1.15; margin-bottom: 1.25rem; }
  .hero h1 em { color: ${COLORS.gold}; font-style: italic; }
  .hero p { font-size: 1.1rem; color: ${COLORS.mist}; line-height: 1.7; max-width: 520px; margin-bottom: 2rem; }
  .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
  .btn-primary { background: ${COLORS.paw}; color: white; border: none; font-family: 'DM Sans', sans-serif; font-size: 1rem; font-weight: 500; padding: 14px 28px; border-radius: 30px; cursor: pointer; transition: all 0.2s; }
  .btn-primary:hover { background: ${COLORS.gold}; color: ${COLORS.bark}; transform: translateY(-1px); }
  .btn-outline { background: transparent; color: ${COLORS.cream}; border: 1.5px solid ${COLORS.cream}40; font-family: 'DM Sans', sans-serif; font-size: 1rem; font-weight: 500; padding: 14px 28px; border-radius: 30px; cursor: pointer; transition: all 0.2s; }
  .btn-outline:hover { border-color: ${COLORS.cream}; }
  .hero-stats { display: flex; gap: 2.5rem; margin-top: 3rem; padding-top: 2rem; border-top: 1px solid ${COLORS.cream}15; }
  .hero-stat-num { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 700; color: ${COLORS.gold}; }
  .hero-stat-label { font-size: 0.8rem; color: ${COLORS.mist}; margin-top: 2px; }

  /* SERVICES */
  .section { padding: 5rem 2rem; }
  .section-inner { max-width: 1000px; margin: 0 auto; }
  .section-tag { font-size: 0.75rem; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: ${COLORS.paw}; margin-bottom: 0.5rem; }
  .section-title { font-size: clamp(1.8rem, 3vw, 2.5rem); color: ${COLORS.bark}; margin-bottom: 0.5rem; }
  .section-sub { font-size: 1rem; color: #666; margin-bottom: 3rem; line-height: 1.6; }

  .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.25rem; }
  .service-card {
    background: ${COLORS.white}; border: 1px solid ${COLORS.sand};
    border-radius: 16px; padding: 1.5rem;
    transition: all 0.25s; cursor: default;
    position: relative; overflow: hidden;
  }
  .service-card:hover { border-color: ${COLORS.paw}; transform: translateY(-2px); box-shadow: 0 8px 24px ${COLORS.bark}0f; }
  .service-card.featured { border-color: ${COLORS.paw}; background: ${COLORS.paw}06; }
  .service-icon { font-size: 1.75rem; margin-bottom: 0.75rem; }
  .service-name { font-family: 'Playfair Display', serif; font-size: 1.1rem; font-weight: 600; color: ${COLORS.bark}; margin-bottom: 0.4rem; }
  .service-desc { font-size: 0.85rem; color: #777; line-height: 1.55; margin-bottom: 1rem; }
  .service-price { font-size: 1.25rem; font-weight: 500; color: ${COLORS.paw}; }
  .service-price span { font-size: 0.8rem; color: #999; font-weight: 400; }
  .notice-badge { position: absolute; top: 12px; right: 12px; background: ${COLORS.gold}; color: ${COLORS.bark}; font-size: 0.65rem; font-weight: 500; padding: 2px 8px; border-radius: 10px; letter-spacing: 0.05em; }
  .rush-note { background: ${COLORS.sand}; border-left: 3px solid ${COLORS.paw}; border-radius: 0 8px 8px 0; padding: 0.75rem 1rem; margin-top: 2rem; font-size: 0.875rem; color: ${COLORS.bark}; }
  .rush-note strong { color: ${COLORS.paw}; }

  /* BOOKING */
  .booking-section { background: ${COLORS.cream}; }
  .booking-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; }
  @media (max-width: 700px) { .booking-grid { grid-template-columns: 1fr; } }

  .calendar-wrap { background: ${COLORS.white}; border-radius: 16px; padding: 1.5rem; border: 1px solid ${COLORS.sand}; }
  .cal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
  .cal-month { font-family: 'Playfair Display', serif; font-size: 1.1rem; }
  .cal-nav { background: none; border: 1px solid ${COLORS.sand}; border-radius: 8px; width: 32px; height: 32px; cursor: pointer; font-size: 1rem; transition: all 0.15s; }
  .cal-nav:hover { background: ${COLORS.sand}; }
  .cal-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; }
  .cal-day-label { text-align: center; font-size: 0.7rem; font-weight: 500; color: #999; padding: 4px 0; text-transform: uppercase; letter-spacing: 0.05em; }
  .cal-day { aspect-ratio: 1; display: flex; align-items: center; justify-content: center; border-radius: 8px; font-size: 0.85rem; cursor: pointer; transition: all 0.15s; border: 1px solid transparent; }
  .cal-day:hover:not(.empty):not(.past) { background: ${COLORS.sand}; }
  .cal-day.today { border-color: ${COLORS.paw}; color: ${COLORS.paw}; font-weight: 500; }
  .cal-day.selected { background: ${COLORS.paw}; color: white; border-color: ${COLORS.paw}; }
  .cal-day.past { opacity: 0.3; cursor: default; }
  .cal-day.empty { cursor: default; }
  .cal-day.rush { background: ${COLORS.gold}18; border-color: ${COLORS.gold}; }

  .time-slots { margin-top: 1.25rem; }
  .time-slots h4 { font-size: 0.85rem; font-weight: 500; color: #666; margin-bottom: 0.75rem; }
  .slots-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .slot { border: 1px solid ${COLORS.sand}; border-radius: 8px; padding: 6px 4px; text-align: center; font-size: 0.78rem; cursor: pointer; transition: all 0.15s; }
  .slot:hover { border-color: ${COLORS.paw}; }
  .slot.selected { background: ${COLORS.paw}; color: white; border-color: ${COLORS.paw}; }
  .slot.rush-slot { border-color: ${COLORS.gold}; background: ${COLORS.gold}12; }

  .booking-form { display: flex; flex-direction: column; gap: 1rem; }
  .form-group { display: flex; flex-direction: column; gap: 4px; }
  .form-group label { font-size: 0.8rem; font-weight: 500; color: ${COLORS.bark}; }
  .form-group input, .form-group select, .form-group textarea {
    border: 1px solid ${COLORS.sand}; border-radius: 8px; padding: 10px 12px;
    font-family: 'DM Sans', sans-serif; font-size: 0.9rem; color: ${COLORS.bark};
    background: ${COLORS.white}; transition: border 0.15s; outline: none;
  }
  .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: ${COLORS.paw}; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .service-select-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .service-option { border: 1px solid ${COLORS.sand}; border-radius: 8px; padding: 8px 10px; cursor: pointer; transition: all 0.15s; font-size: 0.82rem; }
  .service-option:hover { border-color: ${COLORS.paw}; }
  .service-option.selected { background: ${COLORS.paw}; color: white; border-color: ${COLORS.paw}; }
  .price-summary { background: ${COLORS.bark}; color: ${COLORS.cream}; border-radius: 12px; padding: 1rem 1.25rem; }
  .price-row-s { display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 4px; }
  .price-total { display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: 500; padding-top: 8px; margin-top: 8px; border-top: 1px solid ${COLORS.cream}25; }
  .price-cash { font-size: 0.75rem; color: ${COLORS.gold}; margin-top: 4px; }

  /* DOG PROFILE */
  .profile-section { background: ${COLORS.white}; }
  .profile-tabs { display: flex; gap: 0; border-bottom: 1px solid ${COLORS.sand}; margin-bottom: 2rem; overflow-x: auto; }
  .profile-tab { background: none; border: none; font-family: 'DM Sans', sans-serif; font-size: 0.875rem; font-weight: 500; color: #888; cursor: pointer; padding: 10px 20px; border-bottom: 2px solid transparent; transition: all 0.15s; white-space: nowrap; }
  .profile-tab.active { color: ${COLORS.paw}; border-bottom-color: ${COLORS.paw}; }

  .upload-box { border: 2px dashed ${COLORS.sand}; border-radius: 12px; padding: 2rem; text-align: center; cursor: pointer; transition: all 0.2s; }
  .upload-box:hover { border-color: ${COLORS.paw}; background: ${COLORS.paw}04; }
  .upload-icon { font-size: 2rem; margin-bottom: 0.5rem; }
  .upload-text { font-size: 0.875rem; color: #888; }
  .upload-text strong { color: ${COLORS.paw}; }

  .checkbox-group { display: flex; flex-direction: column; gap: 8px; }
  .checkbox-item { display: flex; align-items: center; gap: 8px; font-size: 0.875rem; cursor: pointer; }
  .checkbox-item input { width: 16px; height: 16px; accent-color: ${COLORS.paw}; cursor: pointer; }

  .waiver-box { background: ${COLORS.cream}; border-radius: 12px; padding: 1.25rem; font-size: 0.8rem; line-height: 1.7; color: #555; max-height: 180px; overflow-y: auto; border: 1px solid ${COLORS.sand}; margin-bottom: 1rem; }
  .waiver-box h4 { font-family: 'Playfair Display', serif; font-size: 0.95rem; color: ${COLORS.bark}; margin-bottom: 0.5rem; }

  /* ABOUT */
  .about-section { background: ${COLORS.cream}; }
  .about-grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 4rem; align-items: center; }
  @media (max-width: 700px) { .about-grid { grid-template-columns: 1fr; } }
  .about-photo { background: ${COLORS.bark}; border-radius: 20px; aspect-ratio: 4/5; display: flex; align-items: center; justify-content: center; font-size: 5rem; }
  .about-badges { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 1.5rem; }
  .about-badge { background: ${COLORS.white}; border: 1px solid ${COLORS.sand}; border-radius: 20px; font-size: 0.8rem; padding: 5px 14px; color: ${COLORS.bark}; }
  .about-text p { font-size: 1rem; line-height: 1.75; color: #555; margin-bottom: 1rem; }
  .about-highlight { font-style: italic; color: ${COLORS.paw}; font-family: 'Playfair Display', serif; font-size: 1.1rem; }

  /* PRICING */
  .pricing-section { background: ${COLORS.white}; }
  .pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
  .pricing-card { border: 1px solid ${COLORS.sand}; border-radius: 14px; padding: 1.25rem; text-align: center; transition: all 0.2s; }
  .pricing-card:hover { border-color: ${COLORS.sage}; transform: translateY(-2px); }
  .pricing-card.highlight { border-color: ${COLORS.paw}; background: ${COLORS.paw}06; }
  .pricing-emoji { font-size: 1.5rem; margin-bottom: 0.5rem; }
  .pricing-name { font-family: 'Playfair Display', serif; font-size: 1rem; font-weight: 600; margin-bottom: 0.25rem; }
  .pricing-price { font-size: 1.5rem; font-weight: 500; color: ${COLORS.paw}; }
  .pricing-price small { font-size: 0.8rem; color: #999; font-weight: 400; }
  .pricing-note { font-size: 0.78rem; color: #888; margin-top: 0.4rem; }
  .loyalty-box { background: ${COLORS.bark}; color: ${COLORS.cream}; border-radius: 16px; padding: 2rem; margin-top: 2.5rem; display: flex; gap: 2rem; align-items: center; flex-wrap: wrap; }
  .loyalty-icon { font-size: 3rem; }
  .loyalty-text h3 { font-family: 'Playfair Display', serif; font-size: 1.3rem; color: ${COLORS.gold}; margin-bottom: 0.4rem; }
  .loyalty-text p { font-size: 0.9rem; color: ${COLORS.mist}; line-height: 1.6; }
  .loyalty-steps { display: flex; gap: 1rem; margin-top: 1.25rem; flex-wrap: wrap; }
  .loyalty-step { background: ${COLORS.cream}15; border-radius: 10px; padding: 0.6rem 1rem; text-align: center; }
  .loyalty-step-num { font-size: 1.25rem; font-weight: 700; color: ${COLORS.gold}; }
  .loyalty-step-label { font-size: 0.72rem; color: ${COLORS.mist}; margin-top: 1px; }

  /* PAYMENT */
  .payment-section { background: ${COLORS.cream}; }
  .payment-options { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
  .payment-card { background: ${COLORS.white}; border: 1px solid ${COLORS.sand}; border-radius: 14px; padding: 1.25rem; text-align: center; }
  .payment-icon { font-size: 1.75rem; margin-bottom: 0.5rem; }
  .payment-name { font-weight: 500; font-size: 1rem; margin-bottom: 0.25rem; }
  .payment-desc { font-size: 0.8rem; color: #888; }

  /* CONTACT */
  .contact-section { background: ${COLORS.bark}; }
  .contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 4rem; }
  @media (max-width: 700px) { .contact-grid { grid-template-columns: 1fr; } }
  .contact-info h2 { font-family: 'Playfair Display', serif; font-size: 2rem; color: ${COLORS.cream}; margin-bottom: 1rem; }
  .contact-info p { color: ${COLORS.mist}; font-size: 0.95rem; line-height: 1.7; margin-bottom: 1.5rem; }
  .contact-detail { display: flex; align-items: center; gap: 10px; color: ${COLORS.mist}; font-size: 0.9rem; margin-bottom: 0.75rem; }
  .contact-detail-icon { font-size: 1.1rem; }
  .contact-form-wrap { background: ${COLORS.white}; border-radius: 16px; padding: 2rem; }
  .contact-form-wrap h3 { font-family: 'Playfair Display', serif; font-size: 1.3rem; margin-bottom: 1.25rem; }

  /* FOOTER */
  .footer { background: ${COLORS.bark}; border-top: 1px solid ${COLORS.cream}15; padding: 2rem; text-align: center; color: ${COLORS.mist}; font-size: 0.8rem; }
  .footer strong { color: ${COLORS.gold}; }

  /* TOAST */
  .toast { position: fixed; bottom: 2rem; right: 2rem; background: ${COLORS.moss}; color: white; padding: 12px 20px; border-radius: 10px; font-size: 0.9rem; z-index: 999; animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

  .submit-btn { background: ${COLORS.paw}; color: white; border: none; font-family: 'DM Sans', sans-serif; font-size: 1rem; font-weight: 500; padding: 14px; border-radius: 10px; cursor: pointer; transition: all 0.2s; width: 100%; }
  .submit-btn:hover { background: ${COLORS.bark}; }

  @media (max-width: 600px) { .nav-links { display: none; } .form-row { grid-template-columns: 1fr; } }
`;

const SERVICES = [
  { id: "walk20", icon: "🐾", name: "20-min Walk", price: 18, unit: "/walk", desc: "Quick potty break & stretch", rush: false },
  { id: "walk30", icon: "🦮", name: "30-min Walk", price: 27, unit: "/walk", desc: "Standard midday walk", rush: false, featured: true },
  { id: "walk60", icon: "🏃", name: "60-min Walk / Run", price: 45, unit: "/walk", desc: "Long walk or dog park run", rush: false },
  { id: "hike_solo", icon: "🥾", name: "Adventure Hike (Solo)", price: 60, unit: "/dog", desc: "Mianus River Park & nearby trails", rush: false, featured: true },
  { id: "hike_group", icon: "🌲", name: "Group Hike (up to 3)", price: 60, unit: "/dog", desc: "Small group nature adventure", rush: false },
  { id: "cat_dropin", icon: "🐱", name: "Cat Drop-In", price: 28, unit: "/visit", desc: "Feed, play, litter & love", rush: false },
  { id: "sit_home", icon: "🏠", name: "House Sitting", price: 75, unit: "/night", desc: "I come to your home (+ Bebe!)", rush: false, featured: true },
  { id: "boarding", icon: "🛏️", name: "Boarding (my home)", price: 65, unit: "/night", desc: "1 dog max, crate-trained only", rush: false },
];

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"];

function Calendar({ selected, onSelect }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isRush = (d) => {
    const sel = new Date(year, month, d);
    const diff = (sel - today) / (1000 * 60 * 60);
    return diff >= 0 && diff < 24;
  };

  const isPast = (d) => {
    const sel = new Date(year, month, d);
    sel.setHours(0,0,0,0);
    const t = new Date(); t.setHours(0,0,0,0);
    return sel < t;
  };

  const isToday = (d) => {
    return today.getDate() === d && today.getMonth() === month && today.getFullYear() === year;
  };

  const isSelected = (d) => selected && selected.getDate() === d && selected.getMonth() === month && selected.getFullYear() === year;

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  return (
    <div className="calendar-wrap">
      <div className="cal-header">
        <button className="cal-nav" onClick={prevMonth}>‹</button>
        <span className="cal-month">{MONTHS[month]} {year}</span>
        <button className="cal-nav" onClick={nextMonth}>›</button>
      </div>
      <div className="cal-days">
        {DAYS.map(d => <div key={d} className="cal-day-label">{d}</div>)}
        {cells.map((d, i) => (
          <div
            key={i}
            className={[
              "cal-day",
              !d ? "empty" : "",
              d && isPast(d) ? "past" : "",
              d && isToday(d) ? "today" : "",
              d && isSelected(d) ? "selected" : "",
              d && !isPast(d) && isRush(d) ? "rush" : "",
            ].join(" ")}
            onClick={() => d && !isPast(d) && onSelect(new Date(year, month, d))}
          >
            {d}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: "16px", marginTop: "12px", fontSize: "0.72rem", color: "#888" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, border: `1px solid ${COLORS.gold}`, background: `${COLORS.gold}18`, display: "inline-block" }}></span> Rush rate (+25%)
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, border: `1px solid ${COLORS.paw}`, background: COLORS.paw, display: "inline-block" }}></span> Selected
        </span>
      </div>
    </div>
  );
}

function TimeSlots({ selected, onSelect, isRush }) {
  const slots = ["7:00 AM","8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM"];
  return (
    <div className="time-slots">
      <h4>Choose a time{isRush ? " — ⚡ Rush rate applies (8–24hr notice)" : ""}</h4>
      <div className="slots-grid">
        {slots.map(s => (
          <div
            key={s}
            className={["slot", selected === s ? "selected" : "", isRush ? "rush-slot" : ""].join(" ")}
            onClick={() => onSelect(s)}
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

function BookingSection() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedService, setSelectedService] = useState("walk30");
  const [cashDiscount, setCashDiscount] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", dogs: "1", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const today = new Date();
  const isRush = selectedDate && ((selectedDate - today) / (1000 * 60 * 60)) < 24;
  const svc = SERVICES.find(s => s.id === selectedService);
  const basePrice = svc ? svc.price : 0;
  const rushFee = isRush ? Math.round(basePrice * 0.25) : 0;
  const subtotal = basePrice + rushFee;
  const cashOff = cashDiscount ? Math.round(subtotal * 0.08) : 0;
  const total = subtotal - cashOff;

  const handleSubmit = () => {
    if (!form.name || !form.email || !selectedDate || !selectedTime || !selectedService) {
      alert("Please fill in your name, email, and select a date, time, and service.");
      return;
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="section booking-section">
      <div className="section-inner">
        <p className="section-tag">Book a visit</p>
        <h2 className="section-title">Schedule Your Walk</h2>
        <p className="section-sub">Book at least 1 week in advance for standard rates. Rush bookings (8–24 hrs) available at +25%. Senior pet owners: call or text anytime — I'll make it easy. 347-457-0974</p>
        <div className="booking-grid">
          <div>
            <Calendar selected={selectedDate} onSelect={setSelectedDate} />
            {selectedDate && <TimeSlots selected={selectedTime} onSelect={setSelectedTime} isRush={isRush} />}
          </div>
          <div className="booking-form">
            <div className="form-group">
              <label>Service</label>
              <div className="service-select-grid">
                {SERVICES.map(s => (
                  <div
                    key={s.id}
                    className={["service-option", selectedService === s.id ? "selected" : ""].join(" ")}
                    onClick={() => setSelectedService(s.id)}
                  >
                    {s.icon} {s.name}<br/>
                    <span style={{ fontWeight: 500 }}>${s.price}{s.unit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Your name</label>
                <input placeholder="Full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input placeholder="(203) 555-0000" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label>Email</label>
              <input placeholder="you@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Number of dogs</label>
                <select value={form.dogs} onChange={e => setForm({...form, dogs: e.target.value})}>
                  <option value="1">1 dog</option>
                  <option value="2">2 dogs</option>
                  <option value="3">3 dogs (group hike max)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Payment method</label>
                <select value={cashDiscount ? "cash" : "venmo"} onChange={e => setCashDiscount(e.target.value === "cash")}>
                  <option value="venmo">Venmo / Zelle</option>
                  <option value="cash">Cash (save 8%)</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Notes for this visit</label>
              <textarea rows={2} placeholder="Gate code, feeding instructions, anything else..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
            </div>
            {svc && (
              <div className="price-summary">
                <div className="price-row-s"><span>{svc.name}</span><span>${basePrice}</span></div>
                {isRush && <div className="price-row-s"><span>⚡ Rush fee (25%)</span><span>+${rushFee}</span></div>}
                {cashDiscount && <div className="price-row-s"><span>💵 Cash discount (8%)</span><span>-${cashOff}</span></div>}
                <div className="price-total"><span>Total</span><span>${total}</span></div>
                {cashDiscount && <div className="price-cash">Pay cash on day of visit · bring exact amount</div>}
              </div>
            )}
            <button className="submit-btn" onClick={handleSubmit}>
              {submitted ? "✓ Request sent! Lucas will confirm shortly." : "Request This Booking →"}
            </button>
            <p style={{ fontSize: "0.75rem", color: "#999", textAlign: "center" }}>Booking requests go to wagsandwigglesstamford@gmail.com · Confirmed within 2 hrs</p>
          </div>
        </div>
        <div className="rush-note">
          <strong>⚡ Rush policy:</strong> Bookings within 8–24 hrs are available but incur a 25% surcharge. Same-day within 8 hrs: call or text directly.
        </div>
      </div>
    </div>
  );
}

function ProfileSection() {
  const [tab, setTab] = useState(0);
  const [form, setForm] = useState({
    ownerName: "", ownerPhone: "", ownerEmail: "", altContact: "", altPhone: "",
    address: "", entryNotes: "",
    dogName: "", breed: "", age: "", weight: "", sex: "", color: "",
    vet: "", vetPhone: "", vetAuth: true,
    vaccines: [], vaccineOther: "",
    feeding: false, feedingNotes: "", rx: false, rxNotes: "",
    medicalNotes: "", behaviorNotes: "", otherNotes: "",
    waiverSigned: false,
  });
  const [saved, setSaved] = useState(false);

  const tabs = ["Owner Info", "Dog Profile", "Vet & Health", "Access & Extras", "Waiver"];

  const VACCINE_OPTIONS = ["Rabies", "DHPP / DA2PP", "Bordetella", "Leptospirosis", "Lyme", "Influenza", "Flea/Tick Prevention"];

  const toggleVaccine = (v) => {
    setForm(f => ({ ...f, vaccines: f.vaccines.includes(v) ? f.vaccines.filter(x => x !== v) : [...f.vaccines, v] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="section profile-section">
      <div className="section-inner">
        <p className="section-tag">Client portal</p>
        <h2 className="section-title">Dog Profile & Records</h2>
        <p className="section-sub">Fill this out once and we keep it on file. Update anytime. Your info is kept private and only used for your dog's care.</p>

        <div className="profile-tabs">
          {tabs.map((t, i) => (
            <button key={t} className={["profile-tab", tab === i ? "active" : ""].join(" ")} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>

        {tab === 0 && (
          <div className="booking-form">
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "0.5rem" }}>Owner / Pet Parent Info</h3>
            <div className="form-row">
              <div className="form-group"><label>Full name</label><input placeholder="Your name" value={form.ownerName} onChange={e => setForm({...form, ownerName: e.target.value})} /></div>
              <div className="form-group"><label>Phone</label><input placeholder="(203) 555-0000" value={form.ownerPhone} onChange={e => setForm({...form, ownerPhone: e.target.value})} /></div>
            </div>
            <div className="form-group"><label>Email</label><input placeholder="you@email.com" value={form.ownerEmail} onChange={e => setForm({...form, ownerEmail: e.target.value})} /></div>
            <div className="form-row">
              <div className="form-group"><label>Emergency contact name</label><input placeholder="Someone we can reach" value={form.altContact} onChange={e => setForm({...form, altContact: e.target.value})} /></div>
              <div className="form-group"><label>Emergency contact phone</label><input placeholder="(203) 555-0000" value={form.altPhone} onChange={e => setForm({...form, altPhone: e.target.value})} /></div>
            </div>
            <div className="form-group"><label>Home address</label><input placeholder="123 Main St, Stamford, CT" value={form.address} onChange={e => setForm({...form, address: e.target.value})} /></div>
            <div className="form-group"><label>Home access notes (key lockbox, gate code, etc.)</label><textarea rows={3} placeholder="e.g. Key under mat, gate code is 1234, dog door on left..." value={form.entryNotes} onChange={e => setForm({...form, entryNotes: e.target.value})} /></div>
          </div>
        )}

        {tab === 1 && (
          <div className="booking-form">
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "0.5rem" }}>About Your Dog</h3>
            <div className="form-row">
              <div className="form-group"><label>Dog's name</label><input placeholder="Buddy, Luna, etc." value={form.dogName} onChange={e => setForm({...form, dogName: e.target.value})} /></div>
              <div className="form-group"><label>Breed</label><input placeholder="Mix, Lab, etc." value={form.breed} onChange={e => setForm({...form, breed: e.target.value})} /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Age</label><input placeholder="e.g. 3 years" value={form.age} onChange={e => setForm({...form, age: e.target.value})} /></div>
              <div className="form-group"><label>Weight (lbs)</label><input placeholder="e.g. 45 lbs" value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} /></div>
              <div className="form-group"><label>Sex</label><select value={form.sex} onChange={e => setForm({...form, sex: e.target.value})}><option value="">Select</option><option>Male (intact)</option><option>Male (neutered)</option><option>Female (intact)</option><option>Female (spayed)</option></select></div>
            </div>
            <div className="form-group"><label>Color / markings</label><input placeholder="e.g. Black with white chest" value={form.color} onChange={e => setForm({...form, color: e.target.value})} /></div>
            <div className="form-group">
              <label>Photos of your dog</label>
              <div className="upload-box">
                <div className="upload-icon">📷</div>
                <div className="upload-text"><strong>Click to upload</strong> or drag and drop<br/>JPG, PNG up to 5MB each</div>
              </div>
            </div>
            <div className="form-group"><label>Behavior & personality notes</label><textarea rows={4} placeholder="e.g. Pulls on leash, reactive to other dogs, loves fetch, scared of loud noises, good with kids..." value={form.behaviorNotes} onChange={e => setForm({...form, behaviorNotes: e.target.value})} /></div>
          </div>
        )}

        {tab === 2 && (
          <div className="booking-form">
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "0.5rem" }}>Veterinarian & Health</h3>
            <div className="form-row">
              <div className="form-group"><label>Vet clinic name</label><input placeholder="e.g. VCA Newfield Animal Hospital" value={form.vet} onChange={e => setForm({...form, vet: e.target.value})} /></div>
              <div className="form-group"><label>Vet phone</label><input placeholder="(203) 555-0000" value={form.vetPhone} onChange={e => setForm({...form, vetPhone: e.target.value})} /></div>
            </div>
            <div className="form-group">
              <label style={{ marginBottom: "8px", display: "block" }}>Current vaccines</label>
              <div className="checkbox-group">
                {VACCINE_OPTIONS.map(v => (
                  <label key={v} className="checkbox-item">
                    <input type="checkbox" checked={form.vaccines.includes(v)} onChange={() => toggleVaccine(v)} />
                    {v}
                  </label>
                ))}
              </div>
            </div>
            <div className="form-group"><label>Other vaccines or notes</label><input placeholder="e.g. Heartworm negative as of Jan 2026" value={form.vaccineOther} onChange={e => setForm({...form, vaccineOther: e.target.value})} /></div>
            <div className="form-group"><label>Upload vaccine records</label>
              <div className="upload-box">
                <div className="upload-icon">📋</div>
                <div className="upload-text"><strong>Click to upload</strong> vaccine records PDF or photo</div>
              </div>
            </div>
            <div className="form-group"><label>Medical history / conditions</label><textarea rows={3} placeholder="e.g. Hip dysplasia, allergies to chicken, on monthly heartworm prevention..." value={form.medicalNotes} onChange={e => setForm({...form, medicalNotes: e.target.value})} /></div>
            <div className="form-group">
              <label className="checkbox-item" style={{ marginBottom: "4px" }}>
                <input type="checkbox" checked={form.vetAuth} onChange={e => setForm({...form, vetAuth: e.target.checked})} />
                <strong>Emergency Vet Authorization</strong> — I authorize Wags & Wiggles to seek emergency veterinary care for my pet if I cannot be reached. I accept responsibility for associated costs.
              </label>
            </div>
          </div>
        )}

        {tab === 3 && (
          <div className="booking-form">
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "0.5rem" }}>Access & Add-On Services</h3>
            <div className="form-group">
              <label className="checkbox-item">
                <input type="checkbox" checked={form.feeding} onChange={e => setForm({...form, feeding: e.target.checked})} />
                <span><strong>Feeding during visit</strong> — +$5/visit</span>
              </label>
              {form.feeding && <textarea rows={2} style={{ marginTop: "8px", border: `1px solid ${COLORS.sand}`, borderRadius: "8px", padding: "10px 12px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", width: "100%", outline: "none" }} placeholder="Amount, schedule, where food is stored..." value={form.feedingNotes} onChange={e => setForm({...form, feedingNotes: e.target.value})} />}
            </div>
            <div className="form-group">
              <label className="checkbox-item">
                <input type="checkbox" checked={form.rx} onChange={e => setForm({...form, rx: e.target.checked})} />
                <span><strong>Medication administration</strong> — +$5/visit</span>
              </label>
              {form.rx && <textarea rows={2} style={{ marginTop: "8px", border: `1px solid ${COLORS.sand}`, borderRadius: "8px", padding: "10px 12px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", width: "100%", outline: "none" }} placeholder="Medication name, dose, timing, how to administer..." value={form.rxNotes} onChange={e => setForm({...form, rxNotes: e.target.value})} />}
            </div>
            <div className="form-group"><label>Any other notes (routines, quirks, neighbor info, etc.)</label><textarea rows={4} placeholder="e.g. Always wipe paws at door, neighbor has a dog she doesn't like, don't let her on the couch..." value={form.otherNotes} onChange={e => setForm({...form, otherNotes: e.target.value})} /></div>
            <div style={{ background: COLORS.sand, borderRadius: "10px", padding: "1rem", fontSize: "0.85rem", color: "#555" }}>
              <strong style={{ color: COLORS.bark }}>Add-on pricing:</strong><br/>
              🍽️ Feeding: +$5/visit &nbsp;|&nbsp; 💊 Medication: +$5/visit &nbsp;|&nbsp; ⚡ Rush (8–24hr): +25% &nbsp;|&nbsp; 💵 Cash payment: –8%
            </div>
          </div>
        )}

        {tab === 4 && (
          <div className="booking-form">
            <div className="waiver-box">
              <h4>Wags & Wiggles — Liability Waiver & Service Agreement</h4>
              <p>By signing below, I ("Pet Owner") agree to the following terms with Wags & Wiggles, operated by Lucas ("Service Provider"), located in downtown Stamford, CT.</p>
              <br/>
              <p><strong>1. Authorization.</strong> I authorize Wags & Wiggles to provide the requested pet care services for my pet(s) as described at the time of booking.</p>
              <br/>
              <p><strong>2. Emergency Veterinary Care.</strong> If my pet requires emergency veterinary care and I cannot be reached, I authorize the Service Provider to seek emergency care at my expense. I will provide vet information in my profile.</p>
              <br/>
              <p><strong>3. Liability.</strong> I understand that pet care involves inherent risks. Wags & Wiggles will take all reasonable precautions but cannot be held liable for illness, injury, or loss that occurs despite reasonable care. I acknowledge my pet is current on all required vaccinations.</p>
              <br/>
              <p><strong>4. Cancellation Policy.</strong> Cancellations with 48+ hours notice: full refund. Cancellations within 24–48 hours: 50% charge. Same-day cancellations: full charge. Holiday bookings: non-refundable.</p>
              <br/>
              <p><strong>5. Rush Booking.</strong> Bookings made within 8–24 hours of the scheduled visit are subject to a 25% surcharge. Same-day bookings within 8 hours require direct phone/text confirmation.</p>
              <br/>
              <p><strong>6. Health.</strong> I confirm that my pet is in good health, not known to be aggressive, and up-to-date on all vaccinations required by Stamford, CT ordinance.</p>
              <br/>
              <p><strong>7. Photos.</strong> I grant Wags & Wiggles permission to photograph my pet during services and use these photos for social media marketing, unless I indicate otherwise in my profile notes.</p>
              <br/>
              <p><strong>8. Governing Law.</strong> This agreement is governed by the laws of the State of Connecticut.</p>
            </div>
            <label className="checkbox-item" style={{ marginBottom: "1rem" }}>
              <input type="checkbox" checked={form.waiverSigned} onChange={e => setForm({...form, waiverSigned: e.target.checked})} />
              <span>I have read, understand, and agree to the Wags & Wiggles Liability Waiver & Service Agreement</span>
            </label>
            <div className="form-row">
              <div className="form-group"><label>Full name (electronic signature)</label><input placeholder="Type your full name" /></div>
              <div className="form-group"><label>Date</label><input type="date" defaultValue={new Date().toISOString().split("T")[0]} /></div>
            </div>
          </div>
        )}

        <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "flex-end", gap: "1rem", flexWrap: "wrap" }}>
          {tab > 0 && <button className="btn-outline" style={{ color: COLORS.bark, border: `1.5px solid ${COLORS.sand}` }} onClick={() => setTab(tab - 1)}>← Back</button>}
          {tab < tabs.length - 1 && <button className="btn-primary" onClick={() => setTab(tab + 1)}>Next →</button>}
          {tab === tabs.length - 1 && <button className="submit-btn" style={{ width: "auto", padding: "12px 28px" }} onClick={handleSave}>{saved ? "✓ Profile saved!" : "Save Profile"}</button>}
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <div className="section about-section">
      <div className="section-inner">
        <div className="about-grid">
          <div>
            <div className="about-photo">🐾</div>
            <div className="about-badges">
              <span className="about-badge">10+ Years Experience</span>
              <span className="about-badge">Tri-State Area</span>
              <span className="about-badge">Rover & Wag! Certified</span>
              <span className="about-badge">Downtown Stamford</span>
              <span className="about-badge">Bebe's Dad 🐾</span>
            </div>
          </div>
          <div className="about-text">
            <p className="section-tag">About Lucas</p>
            <h2 className="section-title" style={{ marginBottom: "1.25rem" }}>A Decade of Walks, Now On My Own Terms</h2>
            <p>Hi, I'm Lucas — lifelong animal lover and the person behind Wags & Wiggles. I've spent over 10 years walking, hiking, sitting, and caring for dogs across New York City and Southern Connecticut, working through platforms like Rover and Wag! before deciding it was time to build something of my own.</p>
            <p>I'm based right here in downtown Stamford, close to Mill River Park, and I know these neighborhoods, trails, and dog parks like the back of my hand.</p>
            <p>My sidekick is <strong>Bebe</strong> — an 8-month-old lab/pointer/greyhound mix with more energy than I know what to do with. She joins me on house sits and select walks, which pet parents love because it means their dog gets a built-in social buddy from the start.</p>
            <p className="about-highlight">"Every dog gets the same care I'd give Bebe — because that's the only standard I know."</p>
            <p style={{ marginTop: "1rem" }}>Part-time cannabis industry professional Thurs–Sat, which means I'm fully available <strong>Monday through Wednesday</strong> for walks, hikes, drop-ins, and sits. I keep my client list intentionally small so every pet gets real attention — and I specialize in helping senior pet owners, keeping communication clear, simple, and stress-free.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PricingSection() {
  return (
    <div className="section pricing-section">
      <div className="section-inner">
        <p className="section-tag">Transparent pricing</p>
        <h2 className="section-title">Services & Rates</h2>
        <p className="section-sub">Book 1 week in advance for standard rates. Rush bookings (8–24 hrs) available at +25%. Cash discount always available. <strong>Senior pet owners welcome — easy communication guaranteed.</strong></p>
        <div className="pricing-grid">
          {SERVICES.map(s => (
            <div key={s.id} className={["pricing-card", s.featured ? "highlight" : ""].join(" ")}>
              <div className="pricing-emoji">{s.icon}</div>
              <div className="pricing-name">{s.name}</div>
              <div className="pricing-price">${s.price}<small>{s.unit}</small></div>
              <div className="pricing-note">{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ background: COLORS.sand, borderRadius: "12px", padding: "1rem 1.25rem", marginTop: "1.5rem", fontSize: "0.875rem", color: "#555" }}>
          <strong style={{ color: COLORS.bark }}>Add-ons:</strong> Feeding +$5/visit · Medication administration +$5/visit · Holiday rate +20% · Rush (8–24hr) +25% · Multiple dogs: ask for group rate<br/>
          <strong style={{ color: COLORS.moss }}>💵 Cash discount: save 8%</strong> when you pay cash on the day of service.
        </div>
        <div className="loyalty-box">
          <div className="loyalty-icon">🏆</div>
          <div className="loyalty-text">
            <h3>Wags & Wiggles Loyalty Rewards</h3>
            <p>Every walk earns you toward a reward. Loyal clients are the heart of this business — here's how we say thanks.</p>
            <div className="loyalty-steps">
              <div className="loyalty-step"><div className="loyalty-step-num">5</div><div className="loyalty-step-label">walks</div></div>
              <div style={{ alignSelf: "center", color: COLORS.mist }}>→</div>
              <div className="loyalty-step"><div className="loyalty-step-num">Free</div><div className="loyalty-step-label">upgrade</div></div>
              <div style={{ alignSelf: "center", color: COLORS.mist, margin: "0 8px" }}>·</div>
              <div className="loyalty-step"><div className="loyalty-step-num">10</div><div className="loyalty-step-label">walks</div></div>
              <div style={{ alignSelf: "center", color: COLORS.mist }}>→</div>
              <div className="loyalty-step"><div className="loyalty-step-num">50%</div><div className="loyalty-step-label">off next walk</div></div>
              <div style={{ alignSelf: "center", color: COLORS.mist, margin: "0 8px" }}>·</div>
              <div className="loyalty-step"><div className="loyalty-step-num">Refer</div><div className="loyalty-step-label">a friend</div></div>
              <div style={{ alignSelf: "center", color: COLORS.mist }}>→</div>
              <div className="loyalty-step"><div className="loyalty-step-num">Free</div><div className="loyalty-step-label">walk credit</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentSection() {
  return (
    <div className="section payment-section">
      <div className="section-inner">
        <p className="section-tag">Payment</p>
        <h2 className="section-title">Easy, Flexible Payment</h2>
        <p className="section-sub">No complicated payment portals. Pay the way that works for you — and save 8% when you pay cash.</p>
        <div className="payment-options">
          <div className="payment-card">
            <div className="payment-icon">💸</div>
            <div className="payment-name">Venmo</div>
            <div className="payment-desc">@wagsandwigglesstamford<br/>Pay after each visit</div>
          </div>
          <div className="payment-card">
            <div className="payment-icon">⚡</div>
            <div className="payment-name">Zelle</div>
            <div className="payment-desc">wagsandwigglesstamford@gmail.com<br/>Instant bank transfer</div>
          </div>
          <div className="payment-card" style={{ borderColor: COLORS.moss, background: `${COLORS.moss}08` }}>
            <div className="payment-icon">💵</div>
            <div className="payment-name">Cash — Save 8%</div>
            <div className="payment-desc">Pay on the day of visit<br/><strong style={{ color: COLORS.moss }}>Best deal!</strong> Bring exact amount</div>
          </div>
          <div className="payment-card">
            <div className="payment-icon">📅</div>
            <div className="payment-name">Pre-pay Bundles</div>
            <div className="payment-desc">Pay for 5 walks upfront<br/>Get the 6th free</div>
          </div>
        </div>
        <div style={{ background: COLORS.sand, borderRadius: "12px", padding: "1rem 1.25rem", fontSize: "0.875rem", color: "#555" }}>
          <strong style={{ color: COLORS.bark }}>Cancellation policy:</strong> 48+ hrs notice = full refund · 24–48 hrs = 50% charge · Same-day = full charge · Holiday bookings non-refundable.
        </div>
      </div>
    </div>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="section contact-section">
      <div className="section-inner">
        <div className="contact-grid">
          <div className="contact-info">
            <p className="section-tag" style={{ color: COLORS.mist }}>Get in touch</p>
            <h2>Ready to get started?</h2>
            <p>Questions, meet & greet requests, or just want to say hi — reach out anytime. Friendly, local, and reliable.</p>
            <div className="contact-detail"><span className="contact-detail-icon">📍</span> Stamford, CT + surrounding areas</div>
            <div className="contact-detail"><span className="contact-detail-icon">📞</span> <strong style={{color:"#3dbdaa"}}>347-457-0974</strong> — call or text anytime</div>
            <div className="contact-detail"><span className="contact-detail-icon">📧</span> wagsandwigglesstamford@gmail.com</div>
            <div className="contact-detail"><span className="contact-detail-icon">📷</span> @wagsandwigglesstamford (Instagram & Facebook)</div>
            <div className="contact-detail"><span className="contact-detail-icon">📅</span> Primary availability: Mon, Tue, Wed</div>
            <div className="contact-detail"><span className="contact-detail-icon">🐾</span> Meet & greets always free</div>
            <div style={{ marginTop: "1.5rem", background: "#E8552A1A", border: "1px solid #E8552A55", borderRadius: "12px", padding: "1.25rem" }}>
              <p style={{ color: "#ff7a52", fontFamily: "'Playfair Display', serif", fontSize: "1rem", marginBottom: "0.4rem" }}>❤️ Senior Pet Care Specialist</p>
              <p style={{ color: COLORS.mist, fontSize: "0.85rem", lineHeight: 1.65 }}>Specializing in helping seniors with their pets — patient, reliable, and easy to communicate with every step of the way.</p>
            </div>
          </div>
          </div>
          <div className="contact-form-wrap">
            <h3>Send a message</h3>
            <div className="booking-form">
              <div className="form-row">
                <div className="form-group"><label>Name</label><input placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>
                <div className="form-group"><label>Phone</label><input placeholder="(203) 555-0000" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></div>
              </div>
              <div className="form-group"><label>Email</label><input placeholder="you@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
              <div className="form-group"><label>Message</label><textarea rows={4} placeholder="Tell me about your dog, your schedule, or anything you'd like to know..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} /></div>
              <button className="submit-btn" onClick={handleSend}>{sent ? "✓ Sent! I'll be in touch soon." : "Send Message →"}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("home");

  const nav = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "book", label: "Book" },
    { id: "profile", label: "My Dog" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const scrollTo = (id) => {
    setActivePage(id);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <>
      <style>{styles}</style>
      <nav className="site-nav">
        <div className="nav-logo" onClick={() => scrollTo("home")}>
          Wags <span>&</span> Wiggles
        </div>
        <div className="nav-links">
          {nav.map(n => (
            <button key={n.id} className={activePage === n.id ? "active" : ""} onClick={() => scrollTo(n.id)}>{n.label}</button>
          ))}
        </div>
        <button className="nav-cta" onClick={() => scrollTo("book")}>Book Now</button>
      </nav>

      <div className="page">
        <section id="home">
          <div className="hero">
            <div className="hero-texture"></div>
            <div className="hero-accent"></div>
            <div className="hero-accent2"></div>
            <div className="hero-inner">
              <div className="hero-tag">Stamford, CT + Surrounding Areas · Local & Reliable</div>
              <h1>Professional dog care,<br /><em>done with heart.</em></h1>
              <p>10+ years of experience. One dedicated walker. Walks, hikes, drop-ins, sitting and boarding — tailored to your dog, not a platform's algorithm.</p>
              <div className="hero-btns">
                <button className="btn-primary" onClick={() => scrollTo("book")}>Book a Walk →</button>
                <button className="btn-outline" onClick={() => scrollTo("about")}>Meet Lucas & Bebe</button>
              </div>
              <div className="hero-stats">
                <div><div className="hero-stat-num">10+</div><div className="hero-stat-label">Years experience</div></div>
                <div><div className="hero-stat-num">NYC → CT</div><div className="hero-stat-label">Tri-state background</div></div>
                <div><div className="hero-stat-num">Mon–Wed</div><div className="hero-stat-label">Dedicated availability</div></div>
                <div><div className="hero-stat-num" style={{fontSize:"1.3rem"}}>347-457-0974</div><div className="hero-stat-label">Call or text anytime</div></div>
              </div>
            </div>
          </div>
        </section>

        <section id="services"><PricingSection /></section>
        <section id="book"><BookingSection /></section>
        <section id="profile"><ProfileSection /></section>
        <section id="about"><AboutSection /></section>
        <section id="payment"><PaymentSection /></section>
        <section id="contact"><ContactSection /></section>

        <footer className="footer">
          <p><strong>Wags & Wiggles</strong> · Downtown Stamford, CT · wagsandwigglesstamford@gmail.com</p>
          <p style={{ marginTop: "4px" }}>© 2026 Lucas · All rights reserved · Mon–Wed availability · Meet & greets always free 🐾</p>
        </footer>
      </div>
    </>
  );
}
