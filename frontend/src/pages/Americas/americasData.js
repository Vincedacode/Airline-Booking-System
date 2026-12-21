export const TRAVEL_ALERTS = [
  { id: "1", label: "Travelling with Power Banks" },
  { id: "2", label: "Flights QR914 and QR915 to Auckland" },
  { id: "3", label: "Entry Requirements to the United States" },
  { id: "4", label: "Qatar Airways services to the Kingdom of Saudi Arabia" },
];

export const AIRPORTS = [
  {
    code: "LOS",
    city: "Lagos",
    country: "Nigeria",
    name: "Murtala Muhammed International",
  },
  {
    code: "ABV",
    city: "Abuja",
    country: "Nigeria",
    name: "Nnamdi Azikiwe International",
  },
  { code: "DOH", city: "Doha", country: "Qatar", name: "Hamad International" },
  {
    code: "MIA",
    city: "Miami",
    country: "United States",
    name: "Miami International",
  },
  {
    code: "JFK",
    city: "New York",
    country: "United States",
    name: "John F. Kennedy International",
  },
  {
    code: "ATL",
    city: "Atlanta",
    country: "United States",
    name: "Hartsfield-Jackson",
  },
  {
    code: "BOS",
    city: "Boston",
    country: "United States",
    name: "Logan International",
  },
  {
    code: "ORD",
    city: "Chicago",
    country: "United States",
    name: "O'Hare International",
  },
  {
    code: "DFW",
    city: "Dallas/Fort Worth",
    country: "United States",
    name: "DFW International",
  },
  {
    code: "IAH",
    city: "Houston",
    country: "United States",
    name: "George Bush Intercontinental",
  },
  {
    code: "LAX",
    city: "Los Angeles",
    country: "United States",
    name: "Los Angeles International",
  },
  {
    code: "PHL",
    city: "Philadelphia",
    country: "United States",
    name: "Philadelphia International",
  },
  {
    code: "SFO",
    city: "San Francisco",
    country: "United States",
    name: "San Francisco International",
  },
  {
    code: "SEA",
    city: "Seattle",
    country: "United States",
    name: "Seattle-Tacoma International",
  },
  {
    code: "IAD",
    city: "Washington D.C.",
    country: "United States",
    name: "Dulles International",
  },
  {
    code: "YUL",
    city: "Montreal",
    country: "Canada",
    name: "Montréal-Trudeau International",
  },
  {
    code: "YYZ",
    city: "Toronto",
    country: "Canada",
    name: "Toronto Pearson International",
  },
  {
    code: "GRU",
    city: "Sao Paulo",
    country: "Brazil",
    name: "Guarulhos International",
  },
  {
    code: "BOG",
    city: "Bogota",
    country: "Colombia",
    name: "El Dorado International",
  },
  {
    code: "CCS",
    city: "Caracas",
    country: "Venezuela",
    name: "Simón Bolívar International",
  },
];

export const DESTINATIONS = [
  {
    id: "bogota",
    city: "Bogota",
    country: "Colombia",
    region: "South America",
    airportCode: "BOG",
    priceFrom: "USD 1,420",
    tagline: "Andean peaks, emerald heritage, and vibrant colonial streets.",
    image:
      "https://images.unsplash.com/photo-1568632234157-ce7aecd03d0d?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Monserrate", "La Candelaria", "Gold Museum"],
  },
  {
    id: "caracas",
    city: "Caracas",
    country: "Venezuela",
    region: "South America",
    airportCode: "CCS",
    priceFrom: "USD 1,480",
    tagline: "Gateway to dramatic mountain valleys and Caribbean coastlines.",
    image:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80",
    highlights: [
      "El Ávila National Park",
      "Plaza Bolívar",
      "Los Roques Gateway",
    ],
  },
  {
    id: "miami",
    city: "Miami",
    country: "United States of America",
    region: "United States",
    airportCode: "MIA",
    priceFrom: "USD 1,250",
    tagline: "Sun-drenched beaches, Art Deco elegance, and coastal energy.",
    image:
      "https://images.unsplash.com/photo-1506966953602-c20cc11f75e3?auto=format&fit=crop&w=1000&q=80",
    highlights: ["South Beach", "Wynwood Walls", "Everglades"],
  },
  {
    id: "atlanta",
    city: "Atlanta",
    country: "United States of America",
    region: "United States",
    airportCode: "ATL",
    priceFrom: "USD 1,190",
    tagline:
      "Southern hospitality blended with modern culture and green parks.",
    image:
      "https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Piedmont Park", "Georgia Aquarium", "BeltLine"],
  },
  {
    id: "sao-paulo",
    city: "Sao Paulo",
    country: "Brazil",
    region: "South America",
    airportCode: "GRU",
    priceFrom: "USD 1,340",
    tagline: "South America's pulsating hub of gastronomy, art, and nightlife.",
    image:
      "https://images.unsplash.com/photo-1543059080-f9b1272213d5?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Avenida Paulista", "Ibirapuera Park", "Vila Madalena"],
  },
  {
    id: "montreal",
    city: "Montreal",
    country: "Canada",
    region: "Canada",
    airportCode: "YUL",
    priceFrom: "USD 1,280",
    tagline:
      "French-Canadian charm, cobblestone streets, and seasonal festivals.",
    image:
      "https://images.unsplash.com/photo-1519178614-68673b201f36?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Old Montreal", "Mount Royal", "Notre-Dame Basilica"],
  },
  {
    id: "toronto",
    city: "Toronto",
    country: "Canada",
    region: "Canada",
    airportCode: "YYZ",
    priceFrom: "USD 1,210",
    tagline: "A cosmopolitan skyline rising beside the shores of Lake Ontario.",
    image:
      "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=1000&q=80",
    highlights: ["CN Tower", "Distillery District", "Niagara Falls"],
  },
  {
    id: "boston",
    city: "Boston",
    country: "United States of America",
    region: "United States",
    airportCode: "BOS",
    priceFrom: "USD 1,180",
    tagline:
      "Historic architecture, coastal harbors, and world-leading universities.",
    image:
      "https://images.unsplash.com/photo-1501979376754-2ff867a4f659?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Freedom Trail", "Beacon Hill", "Seaport"],
  },
  {
    id: "dallas",
    city: "Dallas/Fort Worth",
    country: "United States of America",
    region: "United States",
    airportCode: "DFW",
    priceFrom: "USD 1,290",
    tagline:
      "Big skies, contemporary arts districts, and classic Texan warmth.",
    image:
      "https://images.unsplash.com/photo-1545194445-dddb8f4487c6?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Arts District", "Reunion Tower", "Stockyards"],
  },
  {
    id: "washington",
    city: "Washington D.C.",
    country: "United States of America",
    region: "United States",
    airportCode: "IAD",
    priceFrom: "USD 1,160",
    tagline:
      "Iconic monuments, Smithsonian museums, and cherry-blossom avenues.",
    image:
      "https://images.unsplash.com/photo-1501466044931-62695aada8e9?auto=format&fit=crop&w=1000&q=80",
    highlights: ["National Mall", "Georgetown", "Lincoln Memorial"],
  },
  {
    id: "houston",
    city: "Houston",
    country: "United States of America",
    region: "United States",
    airportCode: "IAH",
    priceFrom: "USD 1,240",
    tagline:
      "Space exploration history, global dining, and sprawling cultural hubs.",
    image:
      "https://images.unsplash.com/photo-1530089711124-9ca31fb9e863?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Space Center Houston", "Museum District", "Hermann Park"],
  },
  {
    id: "new-york",
    city: "New York",
    country: "United States of America",
    region: "United States",
    airportCode: "JFK",
    priceFrom: "USD 1,140",
    tagline:
      "The city of timeless skylines, Broadway lights, and global energy.",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Central Park", "Manhattan Skyline", "Times Square"],
  },
  {
    id: "los-angeles",
    city: "Los Angeles",
    country: "United States of America",
    region: "United States",
    airportCode: "LAX",
    priceFrom: "USD 1,320",
    tagline:
      "Pacific sunsets, cinema landmarks, and endless California boulevards.",
    image:
      "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Santa Monica", "Griffith Observatory", "Beverly Hills"],
  },
  {
    id: "chicago",
    city: "Chicago",
    country: "United States of America",
    region: "United States",
    airportCode: "ORD",
    priceFrom: "USD 1,170",
    tagline:
      "Architectural marvels along Lake Michigan and legendary Route 66.",
    image:
      "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Millennium Park", "Riverwalk", "Route 66 Start"],
  },
  {
    id: "philadelphia",
    city: "Philadelphia",
    country: "United States of America",
    region: "United States",
    airportCode: "PHL",
    priceFrom: "USD 1,220",
    tagline: "Birthplace of American history paired with bold modern murals.",
    image:
      "https://images.unsplash.com/photo-1569761316261-9a8696fa2ca3?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Liberty Bell", "Museum of Art", "Reading Terminal"],
  },
  {
    id: "seattle",
    city: "Seattle",
    country: "United States of America",
    region: "United States",
    airportCode: "SEA",
    priceFrom: "USD 1,360",
    tagline:
      "Evergreen forests, waterfront markets, and views of Mount Rainier.",
    image:
      "https://images.unsplash.com/photo-1502175353174-a7a70e73b362?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Space Needle", "Pike Place Market", "Mount Rainier"],
  },
  {
    id: "san-francisco",
    city: "San Francisco",
    country: "United States of America",
    region: "United States",
    airportCode: "SFO",
    priceFrom: "USD 1,350",
    tagline: "Golden Gate horizons, cable cars, and rolling coastal hills.",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Golden Gate Bridge", "Fisherman’s Wharf", "Alamo Square"],
  },
];

export const HELP_CENTER_ITEMS = [
  "Travel requirements",
  "Baggage allowance",
  "Medical assistance",
  "My trips",
  "Refund & Voucher",
  "Change flight",
  "Missing baggage",
  "Name correction",
  "Browse FAQs",
];
