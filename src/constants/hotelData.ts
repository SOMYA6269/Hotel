import homeImg from '../assets/Home_enhanced.png';
import acroomImg from '../assets/acroom_hd.jpg';
import heroImg from '../assets/hero.png';
import outdoorImg from '../assets/outdoor_hd.png';
import room3Img from '../assets/room3_hd.jpg';
import room4Img from '../assets/room4_hd.jpg';
import room2Img from '../assets/room2_hd.jpg';

export const HOTEL = {
  name: "HOTEL LAGAN PALACE",
  tagline: "Where Comfort Meets Hospitality in Dewas",
  phonePrimary: "+91 98277 98456",
  phoneSecondary: "+91 97520 91238",
  whatsapp: "919827798456",
  address: "6, Main Railway Station Road, Adarsh Nagar, Itawa, Dewas, Madhya Pradesh 455001",
};

export const IMAGES = {
  hero: homeImg, // Main hero & exterior facade (Home_hd.png)
  lobby: room4Img, // Lobby/reception (room4_hd.jpg)
  roomAC: acroomImg, // AC Room (acroom_hd.jpg)
  roomNonAC: room2Img, // Non-AC Room (room2_hd.jpg)
  roomFamily: room3Img, // Family Suite (room3_hd.jpg)
  dining: room4Img, // Restaurant/Dining representation
  banquet: room4Img, // Banquet Hall
  parking: outdoorImg, // Parking area (outdoor_hd.png)
  garden: outdoorImg, // Garden/open area (outdoor_hd.png)
  culture: outdoorImg, // Attractions
  journey: outdoorImg,
  heroAlternate: heroImg
};

export const AC_ROOMS = [
  {
    id: "ac-deluxe",
    name: "Luxury AC Deluxe Room",
    description: "Fully air-conditioned, featuring classical modern design, ambient bedside lighting, a master bed, and premium temperature-controlled ventilation.",
    size: "250 sq.ft",
    occupancy: "2 Adults",
    price: "Starting from ₹1,800/night",
    gallery: [acroomImg, room4Img],
    amenities: ["Air Conditioning", "Free High-Speed WiFi", "LED TV", "Premium Linens", "24/7 Room Service", "Private Modern Bath"],
    familySuitability: "Ideal for business executives and couples."
  }
];

export const NON_AC_ROOMS = [
  {
    id: "non-ac-deluxe",
    name: "Premium Non-AC Room",
    description: "Spacious, well-ventilated room with elegant high-ceilings, large classical windows, plush seating, and complete modern comfort without active air-conditioning.",
    size: "240 sq.ft",
    occupancy: "2 Adults",
    price: "Starting from ₹1,200/night",
    gallery: [room2Img, room4Img],
    amenities: ["High-Velocity Ceiling Fan", "Free High-Speed WiFi", "24/7 Room Service", "LED TV", "Ventilated Windows", "Attached Private Bath"],
    familySuitability: "Great option for budget-conscious leisure travelers."
  }
];

export const FAMILY_ROOMS = [
  {
    id: "family-ac-suite",
    name: "Royal Family AC Suite",
    description: "Our largest multi-bed suite with full air-conditioning. Provides separate lounge seating, interconnected layouts, and dedicated amenities to host families comfortably.",
    size: "400 sq.ft",
    occupancy: "4 Adults + 2 Kids",
    price: "Starting from ₹3,200/night",
    gallery: [room3Img, room4Img],
    amenities: ["Dual Air Conditioners", "Free High-Speed WiFi", "Living Area Sofa", "LED TV", "24/7 Room Service", "Spacious Family Bathroom"],
    familySuitability: "Highly recommended for spiritual pilgrimages and larger family visits."
  }
];

export const AMENITIES_LIST = [
  { title: "Air Conditioned Rooms", desc: "Temperature control in premium guest categories.", icon: "Wind" },
  { title: "Free WiFi", desc: "High-speed internet throughout the hotel premises.", icon: "Wifi" },
  { title: "Free Parking", desc: "Secure on-site parking for all our staying guests.", icon: "Car" },
  { title: "In-House Restaurant", desc: "Savor traditional and multi-cuisine delicacies.", icon: "UtensilsCrossed" },
  { title: "Room Service", desc: "Round-the-clock room service and assistance.", icon: "ConciergeBell" },
  { title: "Family Stay", desc: "Spacious multi-bed suites tailored for groups.", icon: "Users" },
  { title: "Marriage Booking", desc: "Elegant event hosting and catering management.", icon: "Heart" },
  { title: "Birthday Events", desc: "Dedicated spaces and decor setups for parties.", icon: "Cake" },
  { title: "Corporate Events", desc: "Modern amenities for meetings and conferences.", icon: "Briefcase" },
  { title: "24/7 Reception", desc: "Front desk open day and night for assistance.", icon: "Clock" },
  { title: "Prime Location", desc: "Located in the heart of Adarsh Nagar, Dewas.", icon: "MapPin" },
  { title: "Railway Station Access", desc: "Just a short 2 to 4-minute walk from Dewas Junction.", icon: "Train" }
];

export const ATTRACTIONS_DATA = [
  { name: "Dewas Junction Railway Station", distance: "2–4 mins walk", desc: "Immediate access for easy arrival and departure." },
  { name: "Chamunda Mata Temple (Dewas Tekri)", distance: "1.5 km", desc: "Famed hilltop temple and spiritual landmark." },
  { name: "Devi Ahilyabai Holkar Airport, Indore", distance: "43 km", desc: "Closest airport connecting Dewas to major cities." },
  { name: "Ujjain (Mahakaleshwar Temple)", distance: "37 km", desc: "Spiritual pilgrimage city, easily accessible via road/rail." },
  { name: "Indore City Center", distance: "35 km", desc: "Commercial hub of Madhya Pradesh, perfect for business trips." }
];

export const EVENTS_DATA = [
  {
    title: "Marriage Functions",
    desc: "Make your special day memorable with our fully decorated banquet spaces, professional catering, and premium hospitality hosting.",
    capacity: "Up to 300 guests"
  },
  {
    title: "Birthday Celebrations",
    desc: "Celebrate life's milestones with custom thematic decorations, music support, and customized menus from our in-house kitchen.",
    capacity: "Up to 150 guests"
  },
  {
    title: "Corporate Meetings",
    desc: "Host business conferences, seminars, and product launches with high-speed WiFi, projector setups, and corporate lunch catering.",
    capacity: "Up to 100 guests"
  },
  {
    title: "Family Events",
    desc: "Ideal for anniversaries, private dinners, and reunions. Enjoy dedicated family service in a luxury-themed, private environment.",
    capacity: "Up to 200 guests"
  }
];

export const REVIEWS_DATA = [
  { source: "MakeMyTrip", text: "Extremely clean rooms, very cooperative staff, and perfect location right next to Dewas Junction railway station." },
  { source: "JustDial", text: "Excellent banquet halls for marriage functions, birthday celebrations, and corporate events. Friendly service." },
  { source: "TripAdvisor", text: "Perfect stay for families visiting the Chamunda Mata Tekri temple. Comfortable AC rooms and great value." },
  { source: "JustDial", text: "Very good in-house restaurant serving tasty traditional food. Clean parking and 24x7 service." }
];

export const FAQ_DATA = [
  {
    q: "How far is Hotel Lagan Palace from Dewas Junction Railway Station?",
    a: "We are located just 6, Main Railway Station Road, which is approximately a 2 to 4-minute walk from the station exit."
  },
  {
    q: "Do you have air conditioning and room service?",
    a: "Yes, all our premium guest rooms and family suites are fully air-conditioned, and we offer round-the-clock room service."
  },
  {
    q: "Can we book your venue for weddings or events?",
    a: "Absolutely. We host marriage functions, birthday parties, corporate conferences, and family events, including complete in-house catering."
  },
  {
    q: "What is the distance to Chamunda Mata Temple (Dewas Tekri)?",
    a: "The temple is located approximately 1.5 km from the hotel. Auto-rickshaws and local cabs are readily available at our doorstep."
  },
  {
    q: "Is there private parking available on site?",
    a: "Yes, we provide secure, free private parking inside the hotel premises for all registered guests."
  }
];
