import { formatUsd } from "@/lib/price";
import type { Tour } from "./types";

// Stop times are estimates for the client to correct. Prices are the client's own "from" prices.

const PRIVATE_GUIDE = "Private guide and driver: just your group, in an air-conditioned vehicle";
const PICKUP = "Pickup: free in the Cape Town city centre (CBD), small surcharge further out";

export const tours: Tour[] = [
  {
    slug: "cape-peninsula-tour",
    alerts: ["Entrance fees for Cape Point and Boulders Beach are not included. Bring a card."],
    tag: "Penguins + Cape Point",
    featured: true,
    name: "Cape Peninsula Tour",
    image: "/images/tours/peninsula.jpg",
    tagline:
      "Atlantic beaches, Chapman's Peak, Cape Point and the penguins, all in one private day.",
    highlights: [
      "Twelve Apostles views",
      "Chapman's Peak Drive",
      "Cape Point funicular",
      "Boulders Beach penguins",
      "Seafood lunch stop",
    ],
    intro:
      "The classic Cape day out. We follow the Atlantic Seaboard past Clifton and Camps Bay, wind over Chapman's Peak, and head down to Cape Point, the most south-westerly tip of Africa. On the way back we stop to meet the African penguins at Boulders Beach and come home along the False Bay coast through Simon's Town, Fish Hoek and Muizenberg.",
    stops: [
      { title: "Atlantic Seaboard", detail: "Drive through Sea Point, Bantry Bay, Clifton, Camps Bay and Bakoven" },
      { title: "Maiden's Cove", detail: "Photo stop facing the Twelve Apostles (15 min)" },
      { title: "Hout Bay and Chapman's Peak Drive", detail: "The winding cliff road, with stops at the viewpoints (30 min)" },
      { title: "Cape Point Nature Reserve", highlight: true, detail: "Ride the funicular to the top for views over the whole peninsula (2 hours)" },
      { title: "Boulders Beach", highlight: true, detail: "Up close with the African penguins (1 hour)" },
      { title: "Seafood lunch", detail: "Simon's Town or Fish Hoek, at a restaurant of your choice (1 hour)", optional: true },
      { title: "Home along False Bay", detail: "Through Simon's Town, Fish Hoek and Muizenberg" },
    ],
    options: [
      {
        label: "Full Day",
        hours: "8 to 9 hours",
        start: "Starts 8:30 am, flexible",
        fromZAR: 2200,
      },
    ],
    included: [
      PRIVATE_GUIDE,
      PICKUP,
      "Flexible stops: stay longer where you like, skip what you don't like",
    ],
    notIncluded: [
      "Cape Point entrance fee and funicular ticket",
      "Boulders Beach entrance fee",
      "Lunch and drinks",
    ],
    bring: [
      "A warm jacket: Cape Point gets windy, even in summer",
      "Comfortable walking shoes",
      "Sunscreen, hat and sunglasses",
      "A bank card or cash for entrance fees and lunch",
    ],
    faqs: [
      { q: "Can we change the stops?", a: "Yes. The tour is private, so we can add, skip or swap stops to suit your group." },
      { q: "Can we start later?", a: "Yes. We usually leave at 8:30 am, but the time is flexible." },
      { q: "We're a bigger group. Can you take us?", a: "Yes. We run group tours of up to 12 people. Send us your group size on WhatsApp." },
    ],
    gallery: [
      { src: "/images/tours/peninsula.jpg", alt: "Cape Point cliffs and fynbos above the ocean", place: "Cape Point" },
      { src: "/images/tours/peninsula-boulders.jpg", alt: "Visitors watching penguins from the boardwalk at Boulders Beach", place: "Boulders Beach" },
      { src: "/images/tours/peninsula-boulders-sign.jpg", alt: "Welcome to Boulders sign with an African penguin", place: "Boulders Beach" },
      { src: "/images/tours/peninsula-lighthouse-path.jpg", alt: "Path up to the Cape Point lighthouse", place: "Cape Point" },
      { src: "/images/tours/peninsula-ostriches.jpg", alt: "Ostriches and chicks crossing the road in the nature reserve", place: "Cape of Good Hope" },
      { src: "/images/tours/peninsula-false-bay.jpg", alt: "View across False Bay from the peninsula", place: "False Bay" },
      { src: "/images/tours/peninsula-beach.jpg", alt: "Rocky beach on the Cape Peninsula", place: "Cape Peninsula" },
      { src: "/images/site/hero.jpg", alt: "Camps Bay and the Twelve Apostles", place: "Camps Bay" },
    ],
    standardPricing: true,
  },
  {
    slug: "city-tours",
    alerts: ["Robben Island tickets sell out. Book them online as early as you can.","The Table Mountain cable car closes in strong wind. If it does, we change the order of the day."],
    tag: "Table Mountain",
    name: "Cape Town City Tour",
    image: "/images/tours/city-waterfront.jpg",
    tagline:
      "Table Mountain, the Bo-Kaap, District Six and the Castle, with a guide who knows the stories behind them.",
    highlights: [
      "Table Mountain",
      "Castle of Good Hope",
      "Bo-Kaap",
      "District Six",
      "Company's Garden",
      "Museum visit included",
    ],
    intro:
      "Cape Town's history is right there on its streets. We start with the view from the top of Table Mountain, then drive through the inner city to the Castle of Good Hope, City Hall, District Six, the Company's Garden and the colourful houses of the Bo-Kaap. Choose a half day, or make it a full day with the V&A Waterfront, Robben Island or Afrogem.",
    stops: [
      { title: "Table Mountain", highlight: true, detail: "Cable car to the top, weather permitting (1.5 hours)" },
      { title: "Inner city drive", detail: "City Hall and the old streets of the city centre" },
      { title: "Castle of Good Hope", detail: "The oldest surviving colonial building in South Africa (45 min)" },
      { title: "District Six", detail: "The story of the community that was moved out (30 min)" },
      { title: "Company's Garden", detail: "A walk through the city's oldest garden (30 min)" },
      { title: "Bo-Kaap", highlight: true, detail: "Colourful houses and Cape Malay heritage (30 min)" },
      { title: "V&A Waterfront, Robben Island or Afrogem", detail: "Full day only: pick one for the afternoon", optional: true },
    ],
    options: [
      {
        label: "Half Day",
        hours: "4 to 5 hours",
        start: "Starts 8:30 am, flexible",
        fromZAR: 1500,
        whatAwaits: [
          "Table Mountain, weather permitting",
          "Drive through the inner city and City Hall",
          "Castle of Good Hope, District Six and the Company's Garden",
          "The Bo-Kaap",
          "One museum visit included",
        ],
      },
      {
        label: "Full Day",
        hours: "8 to 9 hours",
        start: "Starts 8:30 am, flexible",
        fromZAR: 2200,
        whatAwaits: [
          "Everything in the half day",
          "Plus one of: the V&A Waterfront, Robben Island, the Iziko Museum, the District Six Museum, or Afrogem",
        ],
      },
    ],
    included: [PRIVATE_GUIDE, PICKUP, "One museum visit"],
    notIncluded: [
      "Table Mountain cable car tickets",
      "Robben Island tickets (these sell out, so book online early)",
      "Meals and drinks",
    ],
    bring: [
      "A light jacket: it's cooler on top of Table Mountain",
      "Comfortable walking shoes",
      "Sunscreen and a hat",
    ],
    faqs: [
      { q: "What if Table Mountain is closed because of wind?", a: "The cable car does close in strong wind. We'll swap the order of the day or add another stop instead." },
      { q: "Do you book the Robben Island and cable car tickets?", a: "Both are booked online. Let us know your date and we'll tell you which times fit the day." },
      { q: "We're a bigger group. Can you take us?", a: "Yes. We run group tours of up to 12 people. Send us your group size on WhatsApp." },
    ],
    gallery: [
      { src: "/images/tours/city-waterfront.jpg", alt: "The V&A Waterfront harbour with Table Mountain behind", place: "V&A Waterfront" },
      { src: "/images/site/hero.jpg", alt: "Camps Bay and the Twelve Apostles", place: "Twelve Apostles" },
    ],
    standardPricing: true,
  },
  {
    slug: "winelands-tour",
    alerts: [`The first tasting is included. Further tastings usually cost R100 to R280 (≈\u00a0${formatUsd(100)} to ${formatUsd(280)}) each.`],
    tag: "Tasting included",
    name: "Winelands Tour",
    image: "/images/tours/winelands.jpg",
    tagline:
      "Wine tastings at historic Cape estates, in Constantia close to town or out in Stellenbosch and Franschhoek.",
    highlights: [
      "3 to 4 wine estates",
      "One tasting included",
      "Food pairings",
      "Non-alcoholic options",
      "You choose the estates, or the guide will make some recommendations",
    ],
    intro:
      "Leave the driving to us and spend the day tasting. Stay close to town on the Constantia route, below the Steenberg mountains, or head out to Stellenbosch and Franschhoek, where around 200 wine farms sit among the mountains. Many estates pair their wines with cheese, chocolate or small plates, and some offer non-alcoholic tastings too. Tell us the estates you like and we'll build the day around them.",
    stops: [
      { title: "Pickup in Cape Town", detail: "Leave at 8:30 am, or later if you prefer" },
      { title: "First estate", highlight: true, detail: "Tasting among the vineyards (1 hour)" },
      { title: "Second estate", detail: "Tasting, with food pairings at many estates (1 hour)" },
      { title: "Lunch at an estate", detail: "Most estates serve lunch or platters (1.5 hours)", optional: true },
      { title: "Third estate", detail: "One more tasting before heading home (1 hour)" },
      { title: "Walk through a historical town", detail: "Stellenbosch & Franschhoek route only: explore either Stellenbosch or Franschhoek (1 hour)", optional: true },
    ],
    options: [
      {
        label: "Constantia Wine Route",
        hours: "Full day",
        start: "Starts 8:30 am, flexible",
        fromZAR: 1700,
        whatAwaits: [
          "3 estates along the Steenberg mountains",
          "Choose from Constantia Glen, Groot Constantia, Steenberg, Buitenverwachting, Beau Constantia and Cape Point Vineyards",
          "Option to end the day at Kirstenbosch Botanical Gardens",
        ],
      },
      {
        label: "Stellenbosch & Franschhoek",
        hours: "Full day",
        start: "Starts 8:30 am, flexible",
        fromZAR: 2200,
        whatAwaits: [
          "3 to 4 estates in the heart of the Winelands",
          "Choose from Fairview, Boschendal, Babylonstoren, Hidden Valley, Haute Cabrière, Spier and many more",
          "Pairings with cheese, meats, chocolate and more at many estates",
        ],
      },
    ],
    included: [PRIVATE_GUIDE, PICKUP, "One wine tasting"],
    notIncluded: [
      `Further tastings (usually R100 to R280 each, ≈\u00a0${formatUsd(100)} to ${formatUsd(280)})`,
      "Food pairings, platters and lunch",
    ],
    bring: [
      "Sunscreen and a hat: the vineyards get hot in summer",
      "A card for tastings, lunch and any bottles you take home",
    ],
    faqs: [
      { q: "Can we choose the wine estates?", a: "Yes. Tell us the estates you'd like to visit when you book, or let us suggest some." },
      { q: "What if someone in the group doesn't drink?", a: "Some estates offer non-alcoholic tastings, and the food pairings are a treat on their own." },
      { q: "We're a bigger group. Can you take us?", a: "Yes. We run group tours of up to 12 people. Send us your group size on WhatsApp." },
    ],
    gallery: [
      { src: "/images/tours/winelands.jpg", alt: "Cape Dutch manor house among old oak trees", place: "Constantia" },
      { src: "/images/tours/winelands-estate.jpg", alt: "Wine estate courtyard with a Cape Dutch gable", place: "Constantia" },
    ],
    standardPricing: true,
  },
  {
    slug: "breede-river-wine-tour",
    alerts: ["The first tasting is included. Further tastings and cellar tours are paid at each farm."],
    tag: "Tasting included",
    name: "Breede River Wine Tour",
    image: "/images/tours/breede.jpg",
    tagline:
      "Slanghoek, Rawsonville and Worcester: mountain valleys and wines most visitors never find.",
    highlights: [
      "3 wine farms",
      "One tasting included",
      "Slanghoek Valley",
      "Die Ou Meul at Du Toitskloof Cellars",
      "Cellar tours",
    ],
    intro:
      "Beyond the mountains from Cape Town lies the Breede River valley, one of the biggest wine regions in the country, stretching all the way to Robertson and Swellendam. The tour focuses on the Slanghoek and Worcester area, where the valleys are quiet, the scenery is huge and the farms make Chenin Blanc, Colombard, Cabernet Sauvignon and Shiraz. Expect tastings, cellar tours and good local food.",
    stops: [
      { title: "Over the mountains", detail: "Scenic drive out of Cape Town (about 1.5 hours)" },
      { title: "Slanghoek Valley", highlight: true, detail: "Tasting at Slanghoek Wine Cellar (1 hour)" },
      { title: "Rawsonville wine farms", detail: "One farm from Du Toitskloof, Botha, Merwida, Du Preez and Nuy On The Hill (1 hour)" },
      { title: "Lunch", detail: "Local food at one of the farms (1 hour)", optional: true },
      { title: "Worcester", detail: "One more farm before the drive home (1 hour)" },
    ],
    options: [
      {
        label: "Full Day",
        hours: "8 to 9 hours",
        start: "Starts 8:30 am, flexible",
        fromZAR: 2200,
      },
    ],
    included: [PRIVATE_GUIDE, PICKUP, "One wine tasting"],
    notIncluded: ["Further tastings and cellar tours", "Lunch and drinks"],
    extras: ["Hot springs and outdoor activities further along the route: ask us and we'll fit them in"],
    bring: [
      "Sunscreen and a hat: the valley is hot in summer",
      "A bank card for tastings, lunch and wine that you may purchase",
    ],
    faqs: [
      { q: "How is this different from the Winelands Tour?", a: "It goes further inland to smaller, quieter farms in the Breede River valley, with big mountain scenery and fewer crowds." },
      { q: "We're a bigger group. Can you take us?", a: "Yes. We run group tours of up to 12 people. Send us your group size on WhatsApp." },
    ],
    gallery: [
      { src: "/images/tours/breede.jpg", alt: "Vineyards below the mountains in the Slanghoek valley", place: "Slanghoek Valley" },
      { src: "/images/tours/breede-road.jpg", alt: "Open road past yellow canola fields", place: "On the road" },
    ],
    standardPricing: true,
  },
  {
    slug: "game-reserves",
    alerts: ["The price covers your transport. The Aquila safari package is booked separately, online with Aquila."],
    tag: "Big Five",
    name: "Aquila Game Reserve Tour",
    image: "/images/tours/aquila.jpg",
    tagline: "A day trip to see the Big Five at Aquila, two hours from Cape Town.",
    highlights: [
      "Big Five safari",
      "Guided game drive",
      "Local South African lunch",
      "Pool and pool bar",
      "Horseback or quad bike option",
    ],
    intro:
      "Aquila Private Game Reserve is about two hours from Cape Town, close enough for a day trip. Knowledgeable rangers take you out on a guided game drive to look for lions, elephants, buffalo, leopards and rhinos. Lunch is local South African food, and afterwards there's a pool and pool bar to relax at before we head home. Aquila is committed to conservation, which makes it a good choice for eco-conscious travellers.",
    stops: [
      { title: "Pickup in Cape Town", detail: "Leave at 8:00 am" },
      { title: "Drive to Aquila", detail: "Through the mountains to the Karoo edge (about 2 hours)" },
      { title: "Guided game drive", highlight: true, detail: "Look for lions, elephants, buffalo, leopards and rhinos (2 to 3 hours)" },
      { title: "Lunch", detail: "Local South African dishes at the lodge (1 hour)" },
      { title: "Pool and pool bar", detail: "Time to relax before the drive home (1 hour)", optional: true },
      { title: "Return to Cape Town" },
    ],
    options: [
      {
        label: "Full Day",
        hours: "8 to 9 hours",
        start: "Starts 8:00 am, flexible",
        fromZAR: 2300,
        priceNote: "Transport only",
        familyPrice: 5500,
      },
    ],
    included: [PRIVATE_GUIDE, PICKUP, "Return transport to Aquila"],
    notIncluded: [
      "The Aquila safari package (booked online with Aquila, we'll help you choose)",
      "Drinks",
    ],
    extras: ["Horseback safaris and quad biking at Aquila (book with your safari package)"],
    bring: [
      "A warm layer: game drives are in open vehicles",
      "Sunscreen, hat and sunglasses",
      "Binoculars and a camera",
    ],
    faqs: [
      { q: "Can we stay overnight?", a: "Yes. Aquila has luxury lodges, rustic cottages and tented safari camps. We can drop you off and fetch you the next day." },
      { q: "Will we see all of the Big Five?", a: "All five live at Aquila, and the rangers know where to look, but sightings are never guaranteed." },
      { q: "We're a bigger group. Can you take us?", a: "Yes. We run group tours of up to 12 people. Send us your group size on WhatsApp." },
    ],
    gallery: [
      { src: "/images/tours/aquila.jpg", alt: "Buffalo at a waterhole at Aquila", place: "Aquila Game Reserve" },
    ],
    standardPricing: true,
  },
  {
    slug: "whales-and-sharks",
    alerts: ["Whale season is August to December. Book early for June to November.","The price covers your transport. The boat trip or cage dive is booked separately."],
    tag: "Best Aug to Dec",
    name: "Whales and Sharks Tour",
    image: "/images/tours/whales.jpg",
    tagline:
      "Hermanus and Gansbaai: whales, the Ocean Big Five, and shark cage diving if you dare.",
    highlights: [
      "Ocean Big Five",
      "Whale watching",
      "Shark cage diving option",
      "Hermanus cliffs",
      "Certified marine guides",
    ],
    intro:
      "Gansbaai and Hermanus are famous for their sea life. Boat trips from Gansbaai look for the Ocean Big Five: sharks, dolphins, seals, whales and penguins. If you're feeling brave, you can climb into a shark cage. In whale season, from August to December, Southern Right, Humpback and Bryde's whales come right up the coast. We use well-known operators such as Marine Dynamics and Marine Big 5, who are committed to marine conservation and put safety first.",
    stops: [
      { title: "Pickup in Cape Town", detail: "Leave at 8:00 am" },
      { title: "Coastal drive to Gansbaai", detail: "Along the coast past Hermanus (about 2.5 hours)" },
      { title: "Ocean Big Five boat trip", highlight: true, detail: "Sharks, dolphins, seals, whales and penguins with certified guides (2 to 3 hours)" },
      { title: "Shark cage diving", detail: "For the brave: in the water with the sharks", optional: true },
      { title: "Lunch", detail: "Seafood in Gansbaai or Hermanus (1 hour)", optional: true },
      { title: "Hermanus cliffs", detail: "Whale watching from the shore in season (1 hour)" },
      { title: "Return to Cape Town", detail: "Travel along the scenic Baden Powell coastal road" },
    ],
    options: [
      {
        label: "Full Day",
        hours: "9 to 10 hours",
        start: "Starts 8:00 am, flexible",
        fromZAR: 2300,
        priceNote: "Transport only",
        familyPrice: 5500,
      },
    ],
    included: [PRIVATE_GUIDE, PICKUP, "Return transport to Gansbaai and Hermanus"],
    notIncluded: ["Boat trip or shark cage dive tickets", "Lunch and drinks"],
    bring: [
      "A warm, windproof jacket for the boat",
      "Seasickness tablets if you need them",
      "Sunscreen and sunglasses",
      "A change of clothes if you're cage diving",
    ],
    faqs: [
      { q: "When is whale season?", a: "Whales are usually seen from August to December. Peak season is June to November, so book early." },
      { q: "Do I have to go in the shark cage?", a: "No. The cage dive is optional. You can watch everything from the boat." },
      { q: "We're a bigger group. Can you take us?", a: "Yes. We run group tours of up to 12 people. Send us your group size on WhatsApp." },
    ],
    gallery: [
      { src: "/images/tours/whales.jpg", alt: "Whale watching boat off the Hermanus coast", place: "Hermanus" },
    ],
    standardPricing: true,
  },
  {
    slug: "township-tours",
    tag: "Local guides",
    name: "Township Tours",
    image: "/images/tours/township-old-beer-hall.jpg",
    tagline:
      "Walk through Langa with a local guide, then the stories of District Six or the Slave Lodge, and coffee at Truth.",
    highlights: [
      "Local community guides",
      "Langa walking tour",
      "Guga S'Thebe cultural centre",
      "District Six Museum or Slave Lodge",
      "Refreshment at Truth Coffee",
    ],
    intro:
      "A chance to understand daily life in Cape Town's townships and their complicated history, from the people who live there. Walk through Langa with a guide from the township, then visit the District Six Museum or the Slave Lodge and stop for a refreshment at Truth Coffee. Make it a full day by adding a city tour, Kirstenbosch or a Constantia wine estate.",
    stops: [
      { title: "Langa", highlight: true, detail: "Meet your local guide at Guga S'Thebe cultural centre and explore on foot (2 hours)" },
      { title: "District Six Museum or Slave Lodge", detail: "The stories of Cape Town's past, told where they happened (1 hour)" },
      { title: "Truth Coffee", detail: "A refreshment at Truth Coffee in the city centre (30 min)" },
      { title: "City tour, Kirstenbosch or a Constantia wine estate", detail: "Full day only", optional: true },
    ],
    options: [
      {
        label: "Half Day",
        hours: "4 to 5 hours",
        start: "Starts 8:30 am, flexible",
        fromZAR: 1500,
      },
      {
        label: "Full Day",
        hours: "8 to 9 hours",
        start: "Starts 8:30 am, flexible",
        fromZAR: 2200,
        whatAwaits: [
          "Everything in the half day",
          "Plus a city tour, Kirstenbosch Botanical Gardens or a Constantia wine estate",
        ],
      },
    ],
    included: [PRIVATE_GUIDE, PICKUP, "Guides from the local communities"],
    notIncluded: ["Museum or Slave Lodge entrance fee", "Meals and drinks", "Entrance fees on the full day"],
    bring: [
      "Comfortable walking shoes",
      "Some cash if you'd like to buy from local makers",
    ],
    faqs: [
      { q: "Who leads the walk?", a: "Guides from the communities themselves, so you hear the stories first-hand." },
      { q: "Can we change what's included?", a: "Yes. Tours can be personalised to your interests." },
    ],
    gallery: [
      { src: "/images/tours/township-old-beer-hall.jpg", alt: "Colourful mural on the Old Beer Hall in Langa", place: "Old Beer Hall, Langa" },
      { src: "/images/tours/township-painted-houses.jpg", alt: "Row of houses painted with bright circles", place: "Painted houses" },
      { src: "/images/tours/township-marimba.jpg", alt: "Marimba band playing in front of African art", place: "Marimba band" },
      { src: "/images/tours/township-guga-sthebe.jpg", alt: "Mosaic entrance of the Guga S'thebe arts centre", place: "Guga S'thebe, Langa" },
      { src: "/images/tours/township-street-food.jpg", alt: "Smiling woman preparing food at a street stall", place: "Street food" },
      { src: "/images/tours/township-rainbow-path.jpg", alt: "Walking along a rainbow-painted pavement", place: "Township walk" },
    ],
    standardPricing: true,
  },
  {
    slug: "garden-route-tour",
    alerts: ["Accommodation is not included. We will help you book it."],
    tag: "4 days",
    name: "Garden Route Tour",
    image: "/images/tours/garden-route.jpg",
    tagline:
      "Knysna, Tsitsikamma, Oudtshoorn and the Cango Caves, over four unhurried days.",
    highlights: [
      "Knysna",
      "Knysna Elephant Park",
      "Monkeyland and Birds of Eden",
      "Tsitsikamma",
      "Oudtshoorn and Cango Caves",
      "Safari Ostrich Farm",
    ],
    intro:
      "The Garden Route is a stretch of coast east of Cape Town, with lagoons, indigenous forest, long beaches and small seaside towns. We take four days: driving out to Knysna, visiting the Knysna Elephant Park, Monkeyland and Birds of Eden on the way to Tsitsikamma, then heading inland to Oudtshoorn for the Cango Caves and the Safari Ostrich Farm. On the last day we drive home, stopping at historical and scenic towns along the way. Tell us your dates and we'll plan the stops and stays with you.",
    stops: [
      { title: "Day 1: Cape Town to Knysna" },
      { title: "Day 2: Knysna to Tsitsikamma", highlight: true, detail: "Places to visit are the Knysna Elephant Park, Monkeyland and Birds of Eden" },
      { title: "Day 3: Oudtshoorn and the Cango Caves", highlight: true, detail: "A drive to visit the caves and the Safari Ostrich Farm" },
      { title: "Day 4: Drive to Cape Town", detail: "We will stop at some historical and scenic towns" },
    ],
    options: [
      {
        label: "4 Days",
        hours: "4 days, 3 nights",
        fromZAR: null,
      },
    ],
    included: [PRIVATE_GUIDE, PICKUP, "Planning the route and stops with you"],
    notIncluded: ["Accommodation (we'll help you book)", "Meals and drinks", "Activity and entrance fees"],
    bring: ["Clothes for warm days and cool evenings", "Comfortable walking shoes", "Sunscreen and a hat"],
    faqs: [
      { q: "Can it be longer or shorter?", a: "Yes. Tell us how many days you have and we'll plan the route around them." },
      { q: "We're a bigger group. Can you take us?", a: "Yes. We run group tours of up to 12 people. Send us your group size on WhatsApp." },
    ],
    gallery: [
      { src: "/images/tours/garden-route.jpg", alt: "Jetty and boats on a calm lagoon", place: "Garden Route" },
      { src: "/images/tours/garden-route-lagoon.jpg", alt: "Mountains reflected in a lagoon", place: "Garden Route" },
    ],
    priceOnRequest: true,
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

export function fromPrice(tour: Tour): number | null {
  const prices = tour.options.map((o) => o.fromZAR).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}
