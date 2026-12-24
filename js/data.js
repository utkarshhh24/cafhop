const CITIES = [
  { id: "mumbai", name: "Mumbai", tagline: "Coastal roasters & heritage corners" },
  { id: "delhi", name: "Delhi NCR", tagline: "Sunlit courtyards & literary cafes" },
  { id: "bengaluru", name: "Bengaluru", tagline: "India's specialty coffee capital" },
  { id: "pune", name: "Pune", tagline: "Laid-back student & garden spots" },
  { id: "hyderabad", name: "Hyderabad", tagline: "Modern roasteries & breezy terraces" },
  { id: "jaipur", name: "Jaipur", tagline: "Pink-city rooftops & heritage charm" },
  { id: "chennai", name: "Chennai", tagline: "Filter-coffee soul & artisan bakes" },
  { id: "kolkata", name: "Kolkata", tagline: "Iconic adda culture & indie brews" },
];

const QUIZ_QUESTIONS = [
  {
    id: "city",
    stepLabel: "Question 1 of 5",
    title: "Which Indian city are you cafe-hopping in?",
    subtitle: "We'll curate the strongest matches right in your city.",
    options: CITIES.map((city) => ({
      value: city.id,
      label: city.name,
      description: city.tagline,
      icon: "📍",
    })),
  },
  {
    id: "vibe",
    stepLabel: "Question 2 of 5",
    title: "What's the main vibe you're looking for today?",
    subtitle: "Pick the energy that matches your plan.",
    options: [
      { value: "work", label: "Deep Work & Study", description: "Laptop-friendly, Wi-Fi, calm focus", icon: "💻" },
      { value: "aesthetic", label: "Aesthetic & Photo-Worthy", description: "Design-forward interiors & natural light", icon: "✨" },
      { value: "hangout", label: "Friends & Catching Up", description: "Lively buzz, great for long chats", icon: "🥂" },
      { value: "date", label: "Cozy Date & Intimate", description: "Warm lighting & relaxed conversation", icon: "🕯️" },
    ],
  },
  {
    id: "budget",
    stepLabel: "Question 3 of 5",
    title: "What's your comfortable budget per person?",
    subtitle: "Approximate spend for a drink plus a bite.",
    options: [
      { value: "budget", label: "Pocket-Friendly (₹)", description: "Under ₹450 per person", icon: "🪙" },
      { value: "mid", label: "Casual Comfort (₹₹)", description: "₹450 – ₹850 per person", icon: "☕" },
      { value: "premium", label: "Treat Yourself (₹₹₹)", description: "₹850+ per person", icon: "🌟" },
    ],
  },
  {
    id: "specialty",
    stepLabel: "Question 4 of 5",
    title: "What are you craving most right now?",
    subtitle: "We'll prioritize cafes celebrated for this.",
    options: [
      { value: "coffee", label: "Specialty Coffee", description: "Pour-overs, espresso, cold brews", icon: "☕" },
      { value: "tea", label: "Tea, Chai & Infusions", description: "Artisanal blends & classic masala chai", icon: "🍵" },
      { value: "bakery", label: "Bakery & Desserts", description: "Croissants, cakes, tarts & bakes", icon: "🥐" },
      { value: "brunch", label: "Full Meals & Brunch", description: "All-day breakfast, bowls & plates", icon: "🍳" },
    ],
  },
  {
    id: "seating",
    stepLabel: "Question 5 of 5",
    title: "Where would you rather sit?",
    subtitle: "Choose your ideal corner — or keep it open.",
    options: [
      { value: "indoor", label: "Quiet Indoor AC", description: "Cool, calm, sheltered from traffic", icon: "🪑" },
      { value: "outdoor", label: "Garden / Courtyard", description: "Greenery, fresh air & dappled sun", icon: "🌿" },
      { value: "rooftop", label: "Rooftop / View", description: "Open sky, breezes & golden hour", icon: "🌇" },
      { value: "any", label: "Surprise Me", description: "Any seating works if the cafe is great", icon: "🎲" },
    ],
  },
];

function makeMapsUrl(name, neighborhood, cityName) {
  const query = encodeURIComponent(`${name}, ${neighborhood}, ${cityName}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function makeGooglePhotosUrl(name, cityName) {
  const query = encodeURIComponent(`${name} ${cityName} cafe photos`);
  return `https://www.google.com/search?tbm=isch&q=${query}`;
}

const RAW_CAFES = [
  // ── MUMBAI ───────────────────────────────────────────────
  {
    id: "mum-subko",
    name: "Subko Specialty Coffee Roasters",
    city: "mumbai",
    cityName: "Mumbai",
    neighborhood: "Bandra West (Chapel Road)",
    address: "Mary Lodge, 21A Chapel Rd, Bandra West, Mumbai 400050",
    rating: 4.6,
    budget: "mid",
    priceLabel: "₹₹ · ~₹700 for one",
    vibes: ["aesthetic", "work", "date"],
    specialties: ["coffee", "bakery"],
    seatings: ["indoor", "outdoor"],
    wifi: true,
    plugPoints: true,
    timings: "7:30 AM – 10:30 PM",
    briefReview: "Iconic Bandra roastery pairing single-estate Indian coffees with laminated pastries inside a restored bungalow.",
    detailedReview: [
      "Tucked inside a leafy Bandra lane, Subko feels like a love letter to South Asian craft. The restored bungalow blends exposed stone, warm teak accents, and the irresistible aroma of freshly roasted beans and butter-rich sourdough croissants.",
      "Order the specialty V60 pour-over or their signature cold brew tonic alongside the cardamom croissant or sourdough tartine. Prices sit comfortably in the mid-to-upper cafe tier, but the bean traceability and pastry craft genuinely deliver.",
      "Weekday mornings before 10:30 AM are calm enough to focus with a laptop, while weekends turn lively and photogenic. If you want a guaranteed seat inside the AC room, arrive early."
    ],
    highlights: ["Single-Estate Indian Beans", "House Sourdough Bakery", "Heritage Bungalow Aesthetic"]
  },
  {
    id: "mum-prithvi",
    name: "Prithvi Cafe",
    city: "mumbai",
    cityName: "Mumbai",
    neighborhood: "Juhu",
    address: "20 Janki Kutir, Juhu Church Rd, Juhu, Mumbai 400049",
    rating: 4.5,
    budget: "budget",
    priceLabel: "₹ · ~₹350 for one",
    vibes: ["hangout", "date", "aesthetic"],
    specialties: ["tea", "brunch"],
    seatings: ["outdoor"],
    wifi: false,
    plugPoints: false,
    timings: "10:30 AM – 10:30 PM",
    briefReview: "Beloved open-air theatre courtyard famous for cutting Irish coffee, warm parathas, and fairy-lit conversations.",
    detailedReview: [
      "Attached to Mumbai's iconic Prithvi Theatre, this bamboo-shaded courtyard has been a creative hangout for decades. Under strings of warm fairy lights, you'll find students, actors, and friends trading stories over steaming cups of Sulemani chai and Irish coffee.",
      "The menu is surprisingly pocket-friendly for Juhu — keema pav, cheese parathas, and fresh fruit bowls are longtime favorites. Everything arrives fast, generous, and unpretentious.",
      "Because it's purely open-air and buzzes with theatregoers before evening shows, skip it if you need a quiet laptop session. Come at dusk for the unmatched Mumbai charm."
    ],
    highlights: ["Iconic Theatre Courtyard", "Pocket-Friendly Classics", "Magical Evening Lighting"]
  },
  {
    id: "mum-kala-ghoda",
    name: "Kala Ghoda Cafe",
    city: "mumbai",
    cityName: "Mumbai",
    neighborhood: "Fort (Kala Ghoda)",
    address: "10 Ropewalk Lane, Kala Ghoda, Fort, Mumbai 400001",
    rating: 4.5,
    budget: "mid",
    priceLabel: "₹₹ · ~₹650 for one",
    vibes: ["work", "date", "aesthetic"],
    specialties: ["coffee", "brunch", "bakery"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 11:00 PM",
    briefReview: "Art-district favorite with dark wood shelves, organic coffees, and comforting all-day brunch plates.",
    detailedReview: [
      "Set on a cobblestone lane in South Mumbai's art precinct, Kala Ghoda Cafe exudes old-world warmth. High ceilings, wooden tables, and curated indie playlists make it equally inviting for solo reading or a slow catch-up.",
      "Standouts include their almond cake, smoked chicken sandwich, shakshuka, and robust South Indian-inspired espresso drinks. The kitchen handles vegetarian and vegan options thoughtfully.",
      "Afternoon hours between 2 PM and 5 PM are the sweet spot for quiet work and easy seating. Weekend brunches fill up quickly, especially during festival season."
    ],
    highlights: ["Arts District Location", "All-Day Brunch Menu", "Cozy Reading Vibe"]
  },
  {
    id: "mum-boojee",
    name: "Boojee Cafe",
    city: "mumbai",
    cityName: "Mumbai",
    neighborhood: "Bandra West (Pali Hill)",
    address: "Shop 3, New Kantwadi, Perry Cross Rd, Bandra West, Mumbai 400050",
    rating: 4.4,
    budget: "premium",
    priceLabel: "₹₹₹ · ~₹950 for one",
    vibes: ["hangout", "aesthetic", "work"],
    specialties: ["brunch", "coffee"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "7:00 AM – 10:30 PM",
    briefReview: "Breezy Bandra neighborhood spot known for iced lattes, gourmet sourdough sandwiches, and vibrant energy.",
    detailedReview: [
      "Small in footprint but huge in personality, Boojee captures Bandra's modern cafe culture. Bright white walls, wooden benches spilling onto the sidewalk, and crisp morning light make it an effortless weekend staple.",
      "Their truffle mushroom toast, avocado sourdough, and iced Vietnamese coffee have a loyal following. Portion sizes are hearty enough to easily count as a full brunch.",
      "It gets energetic after 10 AM on weekends, so it's better for brunch dates and lively catch-ups than silent exam prep."
    ],
    highlights: ["Gourmet Sandwiches", "Signature Iced Lattes", "Early 7 AM Opening"]
  },

  // ── DELHI NCR ────────────────────────────────────────────
  {
    id: "del-diggin",
    name: "Diggin Cafe",
    city: "delhi",
    cityName: "Delhi NCR",
    neighborhood: "Chanakyapuri (Santushti Complex)",
    address: "Santushti Shopping Complex, Chanakyapuri, New Delhi 110021",
    rating: 4.5,
    budget: "mid",
    priceLabel: "₹₹ · ~₹800 for one",
    vibes: ["aesthetic", "date", "hangout"],
    specialties: ["brunch", "bakery"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "11:00 AM – 11:00 PM",
    briefReview: "Lush botanical cafe draped in vines and soft lights, serving wood-fired pizzas and decadent desserts.",
    detailedReview: [
      "Diggin is practically synonymous with Delhi's aesthetic cafe scene. With brick archways, hanging ferns, and golden fairy lights, every corner feels intentionally styled for leisurely afternoons and evening dates.",
      "Go beyond coffee with their thin-crust wood-fired pizzas, zucchini fries, and warm brownie skillet. Their hazelnut cold coffee and sangria-style mocktails pair nicely with the menu.",
      "Book or arrive early on winter afternoons and Friday evenings — the garden patio is one of the most sought-after tables in town."
    ],
    highlights: ["Fairy-Lit Garden Patio", "Wood-Fired Pizzas", "Iconic Date Spot"]
  },
  {
    id: "del-blue-tokai-champa",
    name: "Blue Tokai Coffee Roasters",
    city: "delhi",
    cityName: "Delhi NCR",
    neighborhood: "Saidulajab (Champa Gali)",
    address: "Khasra 258, Lane 3, Westend Marg, Saidulajab, New Delhi 110030",
    rating: 4.5,
    budget: "mid",
    priceLabel: "₹₹ · ~₹550 for one",
    vibes: ["work", "aesthetic", "hangout"],
    specialties: ["coffee", "bakery"],
    seatings: ["indoor", "outdoor"],
    wifi: true,
    plugPoints: true,
    timings: "7:30 AM – 10:00 PM",
    briefReview: "Spacious specialty roastery tucked inside Champa Gali with reliable Wi-Fi, great acoustics, and fresh bakes.",
    detailedReview: [
      "Hidden behind Saket's Champa Gali lanes, this Blue Tokai flagship pairs crisp industrial-minimalist interiors with a peaceful courtyard. You can actually watch roasting sessions happen behind glass on select days.",
      "Try their Attikan Estate pour-over or sea-salt mocha with a flaky pain au chocolat from Suchali's Artisan Bakehouse inside. It's consistently one of the cleanest specialty cups in Delhi.",
      "Plenty of wall outlets and steady Wi-Fi make it a favorite among remote workers, designers, and college students pulling focused study sessions."
    ],
    highlights: ["In-House Roastery", "Strong Wi-Fi & Outlets", "Suchali's Bakehouse Counter"]
  },
  {
    id: "del-jugmug",
    name: "Jugmug Thela",
    city: "delhi",
    cityName: "Delhi NCR",
    neighborhood: "Saidulajab (Champa Gali)",
    address: "Shed 4, Khasra 258, Lane 3, Westend Marg, New Delhi 110030",
    rating: 4.6,
    budget: "budget",
    priceLabel: "₹ · ~₹400 for one",
    vibes: ["date", "hangout", "work"],
    specialties: ["tea", "coffee"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "11:00 AM – 11:00 PM",
    briefReview: "Whimsical indie tea & coffee house celebrated for spiced chais, cinnamon rolls, and a tiny reading loft.",
    detailedReview: [
      "Jugmug Thela radiates warmth and curiosity. Built around quirky wooden decor, a tiny book-lined reading loft, and lantern-lit outdoor seating, it feels worlds away from Delhi's traffic.",
      "Their signature Masala Chai (served in proper ceramic mugs), Iced Spiced Coffee, and warm dark-chocolate hot cocoa are must-tries. Prices stay wonderfully student-friendly.",
      "Ideal for long conversations, journaling, or a mellow winter evening. Weekdays before 5 PM are wonderfully quiet."
    ],
    highlights: ["Artisanal Masala Chai", "Cozy Reading Loft", "Student-Friendly Pricing"]
  },
  {
    id: "del-ama",
    name: "AMA Cafe",
    city: "delhi",
    cityName: "Delhi NCR",
    neighborhood: "Majnu Ka Tila",
    address: "House 6, New Camp, Majnu Ka Tila, New Delhi 110054",
    rating: 4.6,
    budget: "budget",
    priceLabel: "₹ · ~₹420 for one",
    vibes: ["hangout", "aesthetic", "work"],
    specialties: ["bakery", "brunch", "coffee"],
    seatings: ["indoor", "rooftop"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 10:00 PM",
    briefReview: "Tibetan-colony legend serving towering pancake stacks, mud cakes, and Himalayan coffee at friendly prices.",
    detailedReview: [
      "Walking through Majnu Ka Tila's prayer-flag lanes to reach AMA Cafe is part of the charm. Inside, minimalist wooden seating spans multiple sunlit floors with a lively, youthful crowd.",
      "The menu shines for breakfast and desserts: fluffy banana-walnut pancakes, cheesecake slices, fresh croissants, and Tibetan-roasted coffees all punch far above their price tag.",
      "Expect a short wait on weekend mornings, so go early if you want a window seat. For a budget-friendly brunch with friends, it's hard to beat in Delhi."
    ],
    highlights: ["Famous Mud Cake & Pancakes", "Budget Brunch Favorite", "Majnu Ka Tila Charm"]
  },

  // ── BENGALURU ────────────────────────────────────────────
  {
    id: "blr-third-wave",
    name: "Third Wave Coffee",
    city: "bengaluru",
    cityName: "Bengaluru",
    neighborhood: "Indiranagar (12th Main)",
    address: "729, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    rating: 4.4,
    budget: "mid",
    priceLabel: "₹₹ · ~₹550 for one",
    vibes: ["work", "hangout"],
    specialties: ["coffee", "bakery"],
    seatings: ["indoor", "outdoor"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 11:30 PM",
    briefReview: "Bengaluru's classic startup-and-student workspace cafe with reliable espresso, fast Wi-Fi, and spacious tables.",
    detailedReview: [
      "Indiranagar's 12th Main outlet of Third Wave Coffee sits right at the heart of the city's laptop culture. Large glass windows let in plenty of daylight while keeping traffic noise muted.",
      "Their Vietnamese shakerato, dry cappuccino, and sourdough melts are dependable everyday picks. Baristas are happy to dial in filter brews if you ask.",
      "With plentiful plug points, clean washrooms, and late hours, it's easily one of the safest bets for a 3-hour coding or study sprint."
    ],
    highlights: ["Best-in-Class Workability", "Late 11:30 PM Closing", "Consistent Espresso Bar"]
  },
  {
    id: "blr-araku",
    name: "ARAKU Coffee",
    city: "bengaluru",
    cityName: "Bengaluru",
    neighborhood: "Indiranagar (12th Main)",
    address: "968, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    rating: 4.6,
    budget: "premium",
    priceLabel: "₹₹₹ · ~₹1,050 for one",
    vibes: ["aesthetic", "date", "work"],
    specialties: ["coffee", "brunch"],
    seatings: ["indoor", "rooftop"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 11:00 PM",
    briefReview: "Architectural flagship roastery featuring farm-to-cup Araku beans, a stunning rooftop, and refined plates.",
    detailedReview: [
      "Designed like a sculptural sanctuary, ARAKU's flagship spans a soaring glass atrium, a sensory brew bar, and a breezy terrace overhead. It feels more like a contemporary gallery than a neighborhood cafe.",
      "Every bean comes from regenerative farms in Andhra's Araku Valley. Try the flight of single-origin pour-overs paired with their miso mushroom toast or artisanal gelato.",
      "While pricier than everyday cafes, it's a standout experience for specialty coffee nerds, celebratory dates, or impressing visiting friends."
    ],
    highlights: ["Award-Winning Architecture", "Sensory Brew Bar", "Breezy Rooftop Terrace"]
  },
  {
    id: "blr-dyu",
    name: "DYU Art Cafe",
    city: "bengaluru",
    cityName: "Bengaluru",
    neighborhood: "Koramangala (5th Block)",
    address: "23, KHB MIG Colony, 5th Block, Koramangala, Bengaluru 560095",
    rating: 4.5,
    budget: "budget",
    priceLabel: "₹ · ~₹420 for one",
    vibes: ["hangout", "aesthetic", "date"],
    specialties: ["bakery", "brunch", "tea"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "10:00 AM – 10:30 PM",
    briefReview: "Converted heritage house in Koramangala beloved for banoffee pie, tiled courtyards, and unhurried charm.",
    detailedReview: [
      "DYU Art Cafe feels like hanging out at a creative friend's sunlit villa. Mangalore tiles, potted palms, local artwork on the walls, and open-air nooks give it unmistakable old-Bengaluru warmth.",
      "Their famous Banoffee Pie, melt-in-mouth chocolate cake, and creamy mushroom pasta keep students and regulars coming back every weekend.",
      "Go in the late afternoon on weekdays for a quieter table; weekend evenings are lively and great for group hangouts."
    ],
    highlights: ["Legendary Banoffee Pie", "Converted Villa Ambience", "Pocket-Friendly Menu"]
  },
  {
    id: "blr-paper-pie",
    name: "Paper & Pie",
    city: "bengaluru",
    cityName: "Bengaluru",
    neighborhood: "Indiranagar (100 Feet Road)",
    address: "842/A, 100 Feet Rd, Indiranagar, Bengaluru 560038",
    rating: 4.5,
    budget: "mid",
    priceLabel: "₹₹ · ~₹700 for one",
    vibes: ["work", "aesthetic", "date"],
    specialties: ["coffee", "brunch", "bakery"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 11:00 PM",
    briefReview: "Bright, modern cafe built specifically for creators — complete with bookable meeting pods and killer coffee.",
    detailedReview: [
      "Paper & Pie nails the balance between Scandinavian cafe aesthetics and serious productivity. Soft sage-and-oak interiors keep visual calm high even when the cafe is buzzing.",
      "They serve thoughtful specialty espresso, smooth cold brews, flaky croissants, and satisfying smoothie bowls. Service is warm and never rushes you off your table.",
      "Ideal for college group projects, solo deep work, or a calm weekday coffee date — just grab a seat near the back wall if you need power outlets."
    ],
    highlights: ["Soundproof Work Pods", "Scandinavian Interiors", "All-Day Healthy Bowls"]
  },

  // ── PUNE ─────────────────────────────────────────────────
  {
    id: "pun-vohuman",
    name: "Vohuman Cafe",
    city: "pune",
    cityName: "Pune",
    neighborhood: "Sangamvadi (Dhole Patil Road)",
    address: "Millennium Star, Near Ruby Hall, Dhole Patil Rd, Pune 411001",
    rating: 4.4,
    budget: "budget",
    priceLabel: "₹ · ~₹250 for one",
    vibes: ["hangout"],
    specialties: ["tea", "brunch"],
    seatings: ["indoor"],
    wifi: false,
    plugPoints: false,
    timings: "6:00 AM – 7:30 PM",
    briefReview: "Pune's quintessential Irani cafe — legendary bun maska, Irani chai, and double-cheese omelettes since 1978.",
    detailedReview: [
      "No Pune cafe list is complete without Vohuman. Stepping inside feels like pressing pause on time: marble-topped tables, brisk chatter, steaming kettles, and plates flying out of the kitchen in minutes.",
      "Order the classic Irani chai with buttery bun maska and a cheesy double-egg omelette. You'll walk out completely full for less than the price of one latte elsewhere.",
      "This isn't a Wi-Fi or slow-work spot — it's an iconic early-morning ritual best enjoyed with friends before college or a weekend drive."
    ],
    highlights: ["Iconic Since 1978", "Unbeatable Bun Maska & Chai", "Ultra Budget-Friendly"]
  },
  {
    id: "pun-pagdandi",
    name: "Pagdandi Books Chai Cafe",
    city: "pune",
    cityName: "Pune",
    neighborhood: "Baner",
    address: "Shop 6, Regent Plaza, Baner-Pashan Link Rd, Pune 411045",
    rating: 4.7,
    budget: "budget",
    priceLabel: "₹ · ~₹320 for one",
    vibes: ["work", "date", "hangout"],
    specialties: ["tea", "coffee"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: true,
    timings: "10:30 AM – 10:00 PM",
    briefReview: "Independent bookstore-cafe filled with curated reads, ginger chai, warm community events, and peaceful nooks.",
    detailedReview: [
      "Pagdandi is the kind of hidden gem every reader dreams of finding. Floor-to-ceiling shelves of indie fiction, poetry, and non-fiction surround warm wooden desks and cushioned corners.",
      "Their adrak chai, kokum cooler, and simple grilled sandwiches are comforting and gently priced. Every order gives you room to linger without side-eyes.",
      "One of Pune's calmest spots to study, read a novel, or attend an evening open-mic and book launch."
    ],
    highlights: ["Curated Indie Bookstore", "Warm Community Events", "Quiet Study Atmosphere"]
  },
  {
    id: "pun-pimlico",
    name: "Cafe Peter / Pimlico (Koregaon Park)",
    city: "pune",
    cityName: "Pune",
    neighborhood: "Koregaon Park",
    address: "Lane 6, Koregaon Park, Pune 411001",
    rating: 4.5,
    budget: "mid",
    priceLabel: "₹₹ · ~₹750 for one",
    vibes: ["aesthetic", "date", "hangout"],
    specialties: ["brunch", "bakery", "coffee"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "9:00 AM – 11:30 PM",
    briefReview: "Dreamy Koregaon Park bungalow with floral-chic decor, European brunch plates, and photogenic desserts.",
    detailedReview: [
      "Tucked under Koregaon Park's famous canopy of rain trees, Pimlico leans joyfully into bright pastel charm, botanical wallpaper, and sunlit garden seating.",
      "From eggs benedict and truffle pasta to raspberry tarts and smooth cold coffees, the menu is tailored for indulgent weekend brunches and birthday catch-ups.",
      "Best enjoyed during golden hour or a relaxed Sunday morning with friends or a date."
    ],
    highlights: ["Tree-Lined Koregaon Park", "Instagrammable Interiors", "Decadent Dessert Bar"]
  },
  {
    id: "pun-grey-soul",
    name: "Grey Soul Coffee Roasters",
    city: "pune",
    cityName: "Pune",
    neighborhood: "Koregaon Park",
    address: "Lane 6, Ashok Chakra Society, Koregaon Park, Pune 411001",
    rating: 4.7,
    budget: "mid",
    priceLabel: "₹₹ · ~₹600 for one",
    vibes: ["work", "aesthetic"],
    specialties: ["coffee", "bakery"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 10:30 PM",
    briefReview: "Minimalist specialty roastery acclaimed for precision pour-overs, cold brews, and tranquil courtyard seating.",
    detailedReview: [
      "Grey Soul has quickly become Pune's gold standard for serious specialty coffee. Clean concrete, warm timber, and leafy outdoor benches create an unhurried, zen-like vibe.",
      "Their light-roast manual brews, orange espresso tonic, and house-baked sourdough bites showcase deep respect for Indian coffee estates.",
      "Weekday mornings are blissful for laptop work or reading with headphones on."
    ],
    highlights: ["Top-Tier Manual Brews", "Calm Minimalist Design", "Leafy Courtyard Seating"]
  },

  // ── HYDERABAD ────────────────────────────────────────────
  {
    id: "hyd-roastery",
    name: "Roastery Coffee House",
    city: "hyderabad",
    cityName: "Hyderabad",
    neighborhood: "Banjara Hills",
    address: "House 418, Rd No. 14, Banjara Hills, Hyderabad 500034",
    rating: 4.6,
    budget: "mid",
    priceLabel: "₹₹ · ~₹650 for one",
    vibes: ["aesthetic", "hangout", "date"],
    specialties: ["coffee", "brunch"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "8:00 AM – 11:00 PM",
    briefReview: "Lush Banjara Hills bungalow famous for its signature cranberry coffee, breezy lawn, and warm lighting.",
    detailedReview: [
      "Set inside a sprawling whitewashed bungalow with a shaded front lawn, Roastery Coffee House practically defined Hyderabad's modern cafe wave. Even when full, the open courtyard keeps it feeling breezy.",
      "Their Cranberry Cold Brew, Cascara fizz, and loaded sourdough toasts are crowd favorites across the city. You can also buy freshly roasted beans right at the counter.",
      "Evening hours under the garden lights are ideal for friends and date nights, while early mornings work nicely for peaceful journaling."
    ],
    highlights: ["Signature Cranberry Coffee", "Sprawling Bungalow Lawn", "Great Evening Vibe"]
  },
  {
    id: "hyd-true-black",
    name: "True Black Speciality Coffee",
    city: "hyderabad",
    cityName: "Hyderabad",
    neighborhood: "Jubilee Hills",
    address: "Plot 287, Rd No. 36, Jubilee Hills, Hyderabad 500033",
    rating: 4.6,
    budget: "premium",
    priceLabel: "₹₹₹ · ~₹900 for one",
    vibes: ["work", "aesthetic"],
    specialties: ["coffee", "bakery"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 11:00 PM",
    briefReview: "Sleek monochrome roastery delivering crisp espresso tonics, artisanal croissants, and calm focus energy.",
    detailedReview: [
      "True Black brings a sharp, gallery-like minimalist aesthetic to Jubilee Hills. High ceilings, sculptural stone counters, and disciplined acoustic design make it feel effortlessly upscale.",
      "Baristas take brew ratios seriously — expect silky flat whites, nuanced single-origin cold brews, and flaky laminated pastries that rival standalone patisseries.",
      "If you love clean design, strong AC, and distraction-free hours with your laptop, this is Hyderabad's flagship pick."
    ],
    highlights: ["Minimalist Monochrome Design", "Artisan Patisserie", "Focused AC Workspace"]
  },
  {
    id: "hyd-autumn-leaf",
    name: "Autumn Leaf Cafe",
    city: "hyderabad",
    cityName: "Hyderabad",
    neighborhood: "Jubilee Hills",
    address: "Plot 823, Rd No. 41, Jubilee Hills, Hyderabad 500033",
    rating: 4.4,
    budget: "mid",
    priceLabel: "₹₹ · ~₹700 for one",
    vibes: ["date", "hangout", "aesthetic"],
    specialties: ["brunch", "tea"],
    seatings: ["outdoor"],
    wifi: true,
    plugPoints: false,
    timings: "12:00 PM – 10:30 PM",
    briefReview: "Tree-shaded garden oasis offering continental comfort food, iced teas, and mellow acoustic evenings.",
    detailedReview: [
      "Tucked off Jubilee Hills' main roads, Autumn Leaf feels like stepping into a leafy backyard retreat. Bamboo screens, wooden garden tables, and warm pendant lamps create instant calm.",
      "Their thin-crust pizzas, grilled platters, and refreshing peach iced tea are easy crowd-pleasers for long afternoon catch-ups.",
      "Best saved for unhurried weekend afternoons or relaxed sunset dates when the weather turns pleasant."
    ],
    highlights: ["Leafy Backyard Retreat", "Hearty Continental Menu", "Relaxed Sunset Mood"]
  },
  {
    id: "hyd-lamakaan",
    name: "Lamakaan Cafe",
    city: "hyderabad",
    cityName: "Hyderabad",
    neighborhood: "Banjara Hills (Rd No. 1)",
    address: "Off Rd No. 1, Banjara Hills, Hyderabad 500034",
    rating: 4.5,
    budget: "budget",
    priceLabel: "₹ · ~₹250 for one",
    vibes: ["hangout", "work"],
    specialties: ["tea", "brunch"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "10:00 AM – 10:00 PM",
    briefReview: "Beloved cultural space serving ultra-affordable Irani chai, samosas, and creative student community energy.",
    detailedReview: [
      "More than just a cafe, Lamakaan is Hyderabad's open cultural living room. You'll find theatre rehearsals, poetry circles, and college students sketching under the banyan tree.",
      "The canteen keeps things deliciously simple and inexpensive: piping hot Irani chai, crispy samosas, bun maska, and fresh nimbu pani.",
      "Come for authentic community vibes, budget-friendly hangs, and a refreshing break from glossy mall cafes."
    ],
    highlights: ["Vibrant Cultural Hub", "Super Pocket-Friendly", "Shaded Open Courtyard"]
  },

  // ── JAIPUR ───────────────────────────────────────────────
  {
    id: "jai-tapri",
    name: "Tapri Central",
    city: "jaipur",
    cityName: "Jaipur",
    neighborhood: "C-Scheme",
    address: "B4 E, Prithviraj Rd, Opp. Central Park, C-Scheme, Jaipur 302001",
    rating: 4.6,
    budget: "budget",
    priceLabel: "₹ · ~₹400 for one",
    vibes: ["hangout", "aesthetic", "date"],
    specialties: ["tea", "brunch"],
    seatings: ["rooftop", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "7:30 AM – 9:45 PM",
    briefReview: "Jaipur's iconic rooftop tea house overlooking Central Park with 40+ chai blends and quirky Indian snacks.",
    detailedReview: [
      "Tapri Central turns the humble Indian chai tapri into a joyful rooftop ritual. Overlooking the lush expanse of Central Park, the breezy terrace is filled with cheerful chatter from sunrise to sunset.",
      "Order the classic Masala Chai or Hibiscus Tea alongside tadka maggi, vada pav, or dal pakwan shots. Everything is flavorful, nostalgic, and easy on a student wallet.",
      "Arrive before sunset for golden-hour views and minimal wait time — weekends get happily packed."
    ],
    highlights: ["Central Park Rooftop Views", "40+ Artisanal Teas", "Iconic Jaipur Experience"]
  },
  {
    id: "jai-curious-life",
    name: "Curious Life Coffee Roasters",
    city: "jaipur",
    cityName: "Jaipur",
    neighborhood: "C-Scheme",
    address: "P-25, Yudhisthir Marg, C-Scheme, Jaipur 302001",
    rating: 4.6,
    budget: "mid",
    priceLabel: "₹₹ · ~₹600 for one",
    vibes: ["work", "aesthetic"],
    specialties: ["coffee", "bakery"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 10:00 PM",
    briefReview: "Airy, thoughtfully lit specialty roaster widely praised as Jaipur's best spot for pour-overs and deep work.",
    detailedReview: [
      "Curious Life pioneered third-wave coffee in Jaipur. Clean sunlit interiors, warm wood counters, and friendly baristas make it welcoming whether you're a coffee aficionado or just discovering filter brews.",
      "Their Vietnamese iced coffee, house cold brew, and sourdough sandwiches pair wonderfully for a productive afternoon.",
      "Strong AC, consistent Wi-Fi, and calm background music turn this into the city's go-to laptop-friendly sanctuary during warm Jaipur afternoons."
    ],
    highlights: ["Jaipur's Specialty Pioneer", "Reliable Wi-Fi & AC", "Friendly Coffee Geeks"]
  },
  {
    id: "jai-anokhi",
    name: "Anokhi Cafe",
    city: "jaipur",
    cityName: "Jaipur",
    neighborhood: "C-Scheme",
    address: "KK Square, C-11, Prithviraj Rd, C-Scheme, Jaipur 302001",
    rating: 4.5,
    budget: "mid",
    priceLabel: "₹₹ · ~₹650 for one",
    vibes: ["date", "aesthetic", "hangout"],
    specialties: ["brunch", "bakery", "tea"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: false,
    timings: "10:00 AM – 7:30 PM",
    briefReview: "Organic farm-to-table cafe beloved for crisp salads, warm quiches, and homemade carrot cake.",
    detailedReview: [
      "Attached to Jaipur's beloved block-print boutique, Anokhi Cafe celebrates fresh, seasonal, organic cooking in a calm and sunlit space.",
      "Their vibrant harvest salads, cheesy quiches, freshly pressed juices, and legendary carrot cake keep both locals and travelers returning every trip.",
      "Because it closes at 7:30 PM, treat it as a bright daytime lunch or late-afternoon cake-and-tea stop."
    ],
    highlights: ["Organic Farm-to-Table", "Famous Carrot Cake", "Right by Anokhi Boutique"]
  },
  {
    id: "jai-tattoo",
    name: "The Tattoo Cafe & Lounge",
    city: "jaipur",
    cityName: "Jaipur",
    neighborhood: "Badi Choupar (Old City)",
    address: "3rd Floor, Opposite Hawa Mahal, Badi Choupar, Jaipur 302002",
    rating: 4.4,
    budget: "premium",
    priceLabel: "₹₹₹ · ~₹900 for one",
    vibes: ["aesthetic", "date", "hangout"],
    specialties: ["coffee", "brunch"],
    seatings: ["rooftop"],
    wifi: true,
    plugPoints: false,
    timings: "8:00 AM – 10:00 PM",
    briefReview: "Unbeatable terrace directly facing Hawa Mahal — perfect for golden-hour photos and slow coffees.",
    detailedReview: [
      "Perched right across the street from the iconic pink facade of Hawa Mahal, this rooftop cafe delivers one of the most dramatic views in all of India.",
      "Sip cold coffee, masala chai, or simple continental brunch plates while watching the Old City hum below. You're paying partly for the postcard panorama, and it's genuinely memorable.",
      "Visit either early morning for soft light and quiet streets or just before dusk when Hawa Mahal glows amber."
    ],
    highlights: ["Direct Hawa Mahal View", "Iconic Golden-Hour Spot", "Central Old City Location"]
  },

  // ── CHENNAI ──────────────────────────────────────────────
  {
    id: "che-amethyst",
    name: "Amethyst Cafe",
    city: "chennai",
    cityName: "Chennai",
    neighborhood: "Royapettah",
    address: "Whites Rd, Next to Corporation Bank, Royapettah, Chennai 600014",
    rating: 4.5,
    budget: "premium",
    priceLabel: "₹₹₹ · ~₹950 for one",
    vibes: ["aesthetic", "date", "hangout"],
    specialties: ["brunch", "bakery", "tea"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "10:00 AM – 11:00 PM",
    briefReview: "Colonial-era mansion set inside a lush botanical garden with airy veranda seating and classic desserts.",
    detailedReview: [
      "Amethyst feels like an enchanted secret garden in the heart of Chennai. Grand colonial columns, blooming bougainvillea, and quiet stone paths turn even a simple coffee into an occasion.",
      "Enjoy their artisan teas, iced coffees, wood-fired flatbreads, and delicate cakes on the breezy veranda. Everything feels graceful and unhurried.",
      "Perfect for special dates, catching up with visiting family, or soaking up Chennai's gentler pace."
    ],
    highlights: ["Grand Heritage Mansion", "Lush Botanical Veranda", "Serene Date Setting"]
  },
  {
    id: "che-kofi",
    name: "Kofi Bar by Coffee? Since 1999",
    city: "chennai",
    cityName: "Chennai",
    neighborhood: "Alwarpet",
    address: "TTK Rd, Alwarpet, Chennai 600018",
    rating: 4.6,
    budget: "mid",
    priceLabel: "₹₹ · ~₹550 for one",
    vibes: ["work", "aesthetic"],
    specialties: ["coffee", "bakery"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 10:30 PM",
    briefReview: "Sleek specialty coffee bar blending modern espresso craft with Chennai's proud filter-coffee heritage.",
    detailedReview: [
      "In a city steeped in coffee tradition, this modern Alwarpet brew bar honors both classic chicory filter depth and crisp third-wave roasts. Warm timber interiors and comfortable chairs invite long stays.",
      "Order the cold brew tonic, classic flat white, or South-Indian inspired cortado paired with a buttery croissant.",
      "With cool AC, steady Wi-Fi, and calm weekday afternoons, it's an easy favorite for college assignments and remote work."
    ],
    highlights: ["Filter + Specialty Fusion", "Laptop-Friendly Seating", "Crisp Espresso Craft"]
  },
  {
    id: "che-writer",
    name: "Writer's Cafe",
    city: "chennai",
    cityName: "Chennai",
    neighborhood: "Gopalapuram",
    address: "98, Peters Rd, Gopalapuram, Chennai 600086",
    rating: 4.5,
    budget: "budget",
    priceLabel: "₹ · ~₹380 for one",
    vibes: ["work", "hangout", "date"],
    specialties: ["bakery", "coffee", "brunch"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: true,
    timings: "9:00 AM – 10:00 PM",
    briefReview: "Heartwarming bookstore-bakery run by a social enterprise, serving great coffee, pizzas, and fresh bakes.",
    detailedReview: [
      "Writer's Cafe combines three wonderful things: shelves of affordable books, fresh Swiss-trained bakery items, and genuine community impact (all profits support burn survivors).",
      "Their thin-crust pizzas, soft cinnamon rolls, milkshakes, and cold coffees deliver impressive value for students and families alike.",
      "A wonderfully calm, purposeful place to spend an afternoon reading, studying, or sharing dessert with friends."
    ],
    highlights: ["Books + Bakery Concept", "Social Impact Cafe", "Student-Friendly Prices"]
  },
  {
    id: "che-chamiers",
    name: "Chamiers Cafe",
    city: "chennai",
    cityName: "Chennai",
    neighborhood: "RA Puram",
    address: "106, Chamiers Rd, RA Puram, Chennai 600028",
    rating: 4.4,
    budget: "mid",
    priceLabel: "₹₹ · ~₹700 for one",
    vibes: ["hangout", "date", "aesthetic"],
    specialties: ["brunch", "tea", "bakery"],
    seatings: ["indoor", "outdoor"],
    wifi: true,
    plugPoints: false,
    timings: "8:00 AM – 11:00 PM",
    briefReview: "Charming Madras-style bungalow serving beloved all-day breakfasts, club sandwiches, and breezy veranda vibes.",
    detailedReview: [
      "With pastel walls, vintage prints, and leafy courtyard views, Chamiers feels timelessly Madras. It's the kind of cafe where families, students, and book clubs happily share the same afternoon.",
      "Their French toast, masala omelette platters, chilled lemon teas, and rich brownie desserts are longtime Chennai staples.",
      "Ideal for relaxed Sunday brunches and catching up over long conversations."
    ],
    highlights: ["Classic Madras Bungalow", "Generous Breakfasts", "Attached Lifestyle Store"]
  },

  // ── KOLKATA ──────────────────────────────────────────────
  {
    id: "kol-indian-coffee",
    name: "Indian Coffee House",
    city: "kolkata",
    cityName: "Kolkata",
    neighborhood: "College Street",
    address: "15, Bankim Chatterjee St, College Square, Kolkata 700073",
    rating: 4.4,
    budget: "budget",
    priceLabel: "₹ · ~₹180 for one",
    vibes: ["hangout", "aesthetic"],
    specialties: ["coffee", "tea"],
    seatings: ["indoor"],
    wifi: false,
    plugPoints: false,
    timings: "9:00 AM – 9:00 PM",
    briefReview: "Legendary historic hall of Kolkata 'adda' culture — soaring ceilings, black coffee, and unforgettable nostalgia.",
    detailedReview: [
      "Frequented by generations of poets, filmmakers, and university students, College Street's Indian Coffee House is a living museum of Kolkata's intellectual spirit.",
      "Order the infusion black coffee, chicken kobiraji cutlet, or fish fry — prices remain astonishingly modest even today.",
      "Don't expect espresso art or Wi-Fi here; come for raw history, lively debates, and the unmistakable buzz of a classic Kolkata afternoon."
    ],
    highlights: ["Historic Literary Icon", "Ultra-Affordable Classics", "Authentic Adda Culture"]
  },
  {
    id: "kol-roastery",
    name: "Roastery Coffee House",
    city: "kolkata",
    cityName: "Kolkata",
    neighborhood: "Gariahat (South Kolkata)",
    address: "70B, Hindustan Park, Gariahat, Kolkata 700029",
    rating: 4.6,
    budget: "mid",
    priceLabel: "₹₹ · ~₹650 for one",
    vibes: ["aesthetic", "date", "hangout"],
    specialties: ["coffee", "brunch"],
    seatings: ["outdoor", "indoor"],
    wifi: true,
    plugPoints: false,
    timings: "8:00 AM – 11:00 PM",
    briefReview: "Restored 1930s South Kolkata house famed for specialty pour-overs, leafy verandas, and warm charm.",
    detailedReview: [
      "Set inside the historic South India Club mansion in Hindustan Park, Roastery blends old-Calcutta architecture with top-notch Indian specialty coffee.",
      "Their Cranberry Cold Brew, Nutella Latte, and wood-fired snacks have won over the city. Grab a seat on the shaded porch whenever the breeze kicks in.",
      "Weekday mornings feel calm and inspiring; evenings glow with fairy lights and lively group conversations."
    ],
    highlights: ["1930s Heritage Mansion", "Specialty Pour-Overs", "Beloved Porch Seating"]
  },
  {
    id: "kol-sienna",
    name: "Sienna Store & Cafe",
    city: "kolkata",
    cityName: "Kolkata",
    neighborhood: "Gariahat (Hindustan Park)",
    address: "49/1, Hindustan Park, Gariahat, Kolkata 700029",
    rating: 4.6,
    budget: "premium",
    priceLabel: "₹₹₹ · ~₹950 for one",
    vibes: ["aesthetic", "date"],
    specialties: ["brunch", "bakery", "tea"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: false,
    timings: "11:00 AM – 10:30 PM",
    briefReview: "Artisanal ceramic-and-craft cafe celebrating hyperlocal Bengali ingredients in refined modern plates.",
    detailedReview: [
      "Sienna pairs a stunning handloom-and-pottery store with one of Kolkata's most creative kitchens. Every plate arrives on handmade stoneware that feels like a piece of art.",
      "Look out for seasonal menus blending Bengal's produce with contemporary cafe craft — sourdough toasts, artisanal teas, and delicate citrus cakes shine.",
      "A wonderful splurge for design lovers, slow dates, and anyone who appreciates thoughtful local storytelling."
    ],
    highlights: ["Handmade Ceramic Tableware", "Hyperlocal Creative Menu", "Curated Craft Boutique"]
  },
  {
    id: "kol-artsacre",
    name: "8th Day Cafe & Bakery",
    city: "kolkata",
    cityName: "Kolkata",
    neighborhood: "Park Circus (Ballygunge)",
    address: "6, West Range, Park Circus, Kolkata 700017",
    rating: 4.5,
    budget: "budget",
    priceLabel: "₹ · ~₹420 for one",
    vibes: ["work", "hangout", "aesthetic"],
    specialties: ["bakery", "coffee"],
    seatings: ["indoor"],
    wifi: true,
    plugPoints: true,
    timings: "8:00 AM – 10:00 PM",
    briefReview: "Cozy American-style bakery cafe cherished by students for chewy cookies, bagels, and steady Wi-Fi.",
    detailedReview: [
      "Bright, welcoming, and refreshingly unpretentious, 8th Day feels like the neighborhood bakery everyone wishes lived down their street.",
      "Their peanut-butter chocolate chip cookies, freshly baked bagels, cinnamon rolls, and smooth cold brews hit the sweet spot without stretching a college budget.",
      "With reliable Wi-Fi, wall plugs, and relaxed staff, it's a go-to favorite for assignments and solo study afternoons."
    ],
    highlights: ["Fresh Bagels & Cookies", "Great Work-From-Cafe Vibe", "Friendly Student Pricing"]
  },
];

// Enrich each cafe with generated Google Maps and Google Photos URLs
const CAFES = RAW_CAFES.map((cafe) => ({
  ...cafe,
  images: [], // real photos are loaded from Google at runtime
  mapsUrl: makeMapsUrl(cafe.name, cafe.neighborhood, cafe.cityName),
  googlePhotosUrl: makeGooglePhotosUrl(cafe.name, cafe.cityName),
}));
