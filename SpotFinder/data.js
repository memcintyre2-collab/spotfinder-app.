const places = [
  {
    name: "Peet's Coffee (USF)",
    category: "study",
    budget: "cheap",
    vibe: "quiet",
    distance: "walkable",
    description: "Popular coffee spot on campus with seating and Wi-Fi for studying.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Gleeson Library",
    category: "study",
    budget: "free",
    vibe: "quiet",
    distance: "walkable",
    description: "Main USF library with quiet study areas and group rooms.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Bean Bag Cafe",
    category: "study",
    budget: "cheap",
    vibe: "quiet",
    distance: "walkable",
    description: "Cozy cafe near campus known for a relaxed study environment.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "The Halal Guys",
    category: "meal",
    budget: "cheap",
    vibe: "social",
    distance: "short drive",
    description: "Famous for affordable platters and late-night eats.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Mel's Drive-In",
    category: "meal",
    budget: "medium",
    vibe: "social",
    distance: "short drive",
    description: "Classic diner with burgers, shakes, and a lively atmosphere.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Super Duper Burgers",
    category: "meal",
    budget: "medium",
    vibe: "fun",
    distance: "short drive",
    description: "Popular burger spot with fresh ingredients and outdoor seating.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Golden Gate Park",
    category: "activity",
    budget: "free",
    vibe: "quiet",
    distance: "walkable",
    description: "Huge park perfect for walking, picnics, or relaxing outdoors.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Koret Health & Recreation Center",
    category: "activity",
    budget: "free",
    vibe: "social",
    distance: "walkable",
    description: "USF gym with fitness classes, courts, and workout equipment.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Mission Bowling Club",
    category: "activity",
    budget: "medium",
    vibe: "fun",
    distance: "short drive",
    description: "Bowling, food, and drinks in a lively group-friendly setting.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Off the Grid Food Truck Event",
    category: "event",
    budget: "cheap",
    vibe: "fun",
    distance: "short drive",
    description: "Weekly food truck gathering with music and lots of options.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "USF Campus Events",
    category: "event",
    budget: "free",
    vibe: "social",
    distance: "walkable",
    description: "Student-hosted events, club meetings, and campus activities.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Late Night Pizza (Escape From New York Pizza)",
    category: "meal",
    budget: "cheap",
    vibe: "late-night",
    distance: "walkable",
    description: "Popular late-night pizza spot for students after hours.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Arizmendi Bakery",
    category: "meal",
    budget: "cheap",
    vibe: "quiet",
    distance: "walkable",
    description: "Local favorite for pastries and pizza slices with a chill vibe.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Blue Danube Coffee House",
    category: "study",
    budget: "cheap",
    vibe: "quiet",
    distance: "walkable",
    description: "Classic student cafe with lots of seating and a relaxed atmosphere.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Target (Geary Blvd)",
    category: "activity",
    budget: "cheap",
    vibe: "social",
    distance: "walkable",
    description: "Quick shopping trips with friends for snacks and essentials.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "House of Bagels",
    category: "meal",
    budget: "cheap",
    vibe: "social",
    distance: "walkable",
    description: "Popular breakfast spot near campus with fresh bagels.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Baker Beach",
    category: "activity",
    budget: "free",
    vibe: "quiet",
    distance: "short drive",
    description: "Scenic beach with Golden Gate Bridge views, great for relaxing.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "AMC Kabuki Theater",
    category: "activity",
    budget: "medium",
    vibe: "fun",
    distance: "short drive",
    description: "Movie theater for a classic night out with friends.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Japantown Center Events",
    category: "event",
    budget: "free",
    vibe: "social",
    distance: "short drive",
    description: "Cultural events, pop-ups, and festivals throughout the year.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Karaoke Night (Do Re Mi)",
    category: "event",
    budget: "medium",
    vibe: "fun",
    distance: "short drive",
    description: "Private karaoke rooms for groups and late-night fun.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Ocean Beach Bonfire Hangout",
    category: "activity",
    budget: "free",
    vibe: "social",
    distance: "short drive",
    description: "Popular student hangout spot for bonfires and sunsets.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "USF Intramural Sports",
    category: "event",
    budget: "free",
    vibe: "social",
    distance: "walkable",
    description: "Join or watch recreational sports games on campus.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Boba Guys",
    category: "meal",
    budget: "cheap",
    vibe: "social",
    distance: "short drive",
    description: "Trendy boba spot perfect for casual hangouts.",
    mapLink: "https://maps.google.com"
  },
  {
    name: "Late Night Study Session (Library)",
    category: "study",
    budget: "free",
    vibe: "late-night",
    distance: "walkable",
    description: "Late-night study sessions during midterms and finals.",
    mapLink: "https://maps.google.com"
  },
  {
  name: "Breck's Coffee House",
  category: "study",
  budget: "cheap",
  vibe: "quiet",
  distance: "walkable",
  description: "Local favorite coffee shop with lots of seating and a calm study vibe.",
  mapLink: "https://maps.google.com/?q=Breck's+Coffee+House+San+Francisco"
},
{
  name: "Cafe La Flore Irving",
  category: "study",
  budget: "cheap",
  vibe: "quiet",
  distance: "short drive",
  description: "Hidden gem cafe with great coffee and a relaxed atmosphere for studying.",
  mapLink: "https://maps.google.com/?q=Cafe+La+Flore+Irving"
},
{
  name: "Devil's Teeth Baking Company",
  category: "meal",
  budget: "cheap",
  vibe: "social",
  distance: "short drive",
  description: "Famous for breakfast sandwiches but still feels like a local spot.",
  mapLink: "https://maps.google.com/?q=Devil's+Teeth+Baking+Company"
},
{
  name: "Cinderella Bakery & Cafe",
  category: "meal",
  budget: "cheap",
  vibe: "quiet",
  distance: "walkable",
  description: "Russian bakery with affordable comfort food and pastries.",
  mapLink: "https://maps.google.com/?q=Cinderella+Bakery+San+Francisco"
},
{
  name: "Green Apple Books",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "walkable",
  description: "Independent bookstore perfect for relaxing or browsing between classes.",
  mapLink: "https://maps.google.com/?q=Green+Apple+Books"
},
{
  name: "Land's End Trail",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Beautiful coastal trail with ocean views and a peaceful atmosphere.",
  mapLink: "https://maps.google.com/?q=Land's+End+Trail"
},
{
  name: "Balboa Theater",
  category: "activity",
  budget: "cheap",
  vibe: "fun",
  distance: "short drive",
  description: "Small indie theater with classic films and a cozy feel.",
  mapLink: "https://maps.google.com/?q=Balboa+Theater+San+Francisco"
},
{
  name: "Neon Events in the Richmond",
  category: "event",
  budget: "cheap",
  vibe: "social",
  distance: "walkable",
  description: "Local pop-up events, art shows, and community gatherings.",
  mapLink: "https://maps.google.com"
},
{
  name: "Outer Richmond Farmers Market",
  category: "event",
  budget: "free",
  vibe: "social",
  distance: "short drive",
  description: "Weekend market with food vendors and local produce.",
  mapLink: "https://maps.google.com/?q=Outer+Richmond+Farmers+Market"
},
{
  name: "Breadbelly",
  category: "meal",
  budget: "medium",
  vibe: "social",
  distance: "short drive",
  description: "Trendy but still local bakery with unique Asian-inspired pastries.",
  mapLink: "https://maps.google.com/?q=Breadbelly+San+Francisco"
},
{
  name: "The Coffee Movement",
  category: "study",
  budget: "cheap",
  vibe: "quiet",
  distance: "short drive",
  description: "Minimalist coffee shop with high-quality drinks and chill vibe.",
  mapLink: "https://maps.google.com/?q=The+Coffee+Movement"
},
{
  name: "Presidio Tunnel Tops",
  category: "activity",
  budget: "free",
  vibe: "social",
  distance: "short drive",
  description: "New park space with views, food trucks, and hangout areas.",
  mapLink: "https://maps.google.com/?q=Presidio+Tunnel+Tops"
},
{
  name: "Foggy Notion Cafe",
  category: "study",
  budget: "cheap",
  vibe: "quiet",
  distance: "walkable",
  description: "Small, lesser-known cafe with a calm vibe and good coffee.",
  mapLink: ""
},
{
  name: "Brenda’s Meat & Three (Late Hours)",
  category: "meal",
  budget: "medium",
  vibe: "late-night",
  distance: "short drive",
  description: "Southern comfort food spot with extended evening hours.",
  mapLink: ""
},
{
  name: "Delarosa (Late Night Pizza)",
  category: "meal",
  budget: "medium",
  vibe: "late-night",
  distance: "short drive",
  description: "Sit-down pizza spot with a good late-night atmosphere.",
  mapLink: ""
},
{
  name: "Nopa",
  category: "meal",
  budget: "medium",
  vibe: "late-night",
  distance: "walkable",
  description: "Popular spot near USF with a late-night menu and lively atmosphere.",
  mapLink: ""
},
{
  name: "Clement Street Vintage Shops",
  category: "activity",
  budget: "cheap",
  vibe: "social",
  distance: "walkable",
  description: "Explore small thrift and vintage stores along Clement Street.",
  mapLink: ""
},
{
  name: "Mountain Lake Trail",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "walkable",
  description: "A peaceful walking trail near USF that many students overlook.",
  mapLink: ""
},
{
  name: "Hard Knox Cafe",
  category: "meal",
  budget: "cheap",
  vibe: "social",
  distance: "walkable",
  description: "Southern comfort food spot popular with locals.",
  mapLink: ""
},
{
  name: "Neon Karaoke Box",
  category: "activity",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Private karaoke rooms for groups, great for nights out.",
  mapLink: ""
},
{
  name: "Richmond District Dessert Crawl",
  category: "activity",
  budget: "cheap",
  vibe: "fun",
  distance: "walkable",
  description: "Try different dessert spots along Clement and Geary.",
  mapLink: ""
},
{
  name: "USF Cultural Club Events",
  category: "event",
  budget: "free",
  vibe: "social",
  distance: "walkable",
  description: "Cultural nights, performances, and student-run events.",
  mapLink: ""
},
{
  name: "Golden Gate Park Night Bike Ride",
  category: "activity",
  budget: "free",
  vibe: "late-night",
  distance: "short drive",
  description: "Chill nighttime bike rides through the park with friends.",
  mapLink: ""
},
{
  name: "Little Sweet Dessert Shop",
  category: "meal",
  budget: "cheap",
  vibe: "social",
  distance: "short drive",
  description: "Popular dessert cafe with drinks and sweets for late hangouts.",
  mapLink: ""
},
{
  name: "USF Dorm Game Nights",
  category: "event",
  budget: "free",
  vibe: "fun",
  distance: "walkable",
  description: "Casual student-hosted game nights in dorm lounges.",
  mapLink: ""
},
{
  name: "Presidio Picnic Areas",
  category: "activity",
  budget: "cheap",
  vibe: "social",
  distance: "short drive",
  description: "Bring your own food and hang out with friends outdoors.",
  mapLink: ""
},
{
  name: "Philz Coffee (Mission)",
  category: "study",
  budget: "cheap",
  vibe: "social",
  distance: "short drive",
  description: "Popular coffee shop with a lively vibe and great drinks.",
  mapLink: ""
},
{
  name: "Sightglass Coffee",
  category: "study",
  budget: "cheap",
  vibe: "quiet",
  distance: "short drive",
  description: "Minimalist coffee shop with a focused, calm environment.",
  mapLink: ""
},
{
  name: "Dolores Park Hangout",
  category: "activity",
  budget: "free",
  vibe: "social",
  distance: "short drive",
  description: "One of the best spots in SF to relax, hang out, and meet people.",
  mapLink: ""
},
{
  name: "Bi-Rite Creamery",
  category: "meal",
  budget: "cheap",
  vibe: "social",
  distance: "short drive",
  description: "Famous ice cream shop perfect for a fun outing.",
  mapLink: ""
},
{
  name: "Smuggler's Cove",
  category: "activity",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Unique themed bar experience (great for groups).",
  mapLink: ""
},
{
  name: "Ferry Building Marketplace",
  category: "activity",
  budget: "medium",
  vibe: "social",
  distance: "short drive",
  description: "Food hall with local vendors and great waterfront views.",
  mapLink: ""
},
{
  name: "Exploratorium NightLife",
  category: "event",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Interactive museum event for adults on Thursday nights.",
  mapLink: ""
},
{
  name: "Twin Peaks Viewpoint",
  category: "activity",
  budget: "free",
  vibe: "fun",
  distance: "short drive",
  description: "Best panoramic view of the city, especially at sunset.",
  mapLink: ""
},
{
  name: "Golden Gate Bridge Walk",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Classic SF experience with incredible views.",
  mapLink: ""
},
{
  name: "House of Prime Rib",
  category: "meal",
  budget: "medium",
  vibe: "social",
  distance: "short drive",
  description: "Iconic dining experience for special occasions.",
  mapLink: ""
},
{
  name: "Mission Street Taco Crawl",
  category: "meal",
  budget: "cheap",
  vibe: "fun",
  distance: "short drive",
  description: "Try multiple taco spots in one night.",
  mapLink: ""
},
{
  name: "Alamo Square Park",
  category: "activity",
  budget: "free",
  vibe: "social",
  distance: "short drive",
  description: "Relax by the Painted Ladies with a city view.",
  mapLink: ""
},
{
  name: "SF Jazz Center Events",
  category: "event",
  budget: "medium",
  vibe: "quiet",
  distance: "short drive",
  description: "Live music performances in a relaxed setting.",
  mapLink: ""
},
{
  name: "Ocean Beach Sunset",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Best place in SF to watch the sunset.",
  mapLink: ""
},
{
  name: "Late Night Diner (Orphan Andy’s)",
  category: "meal",
  budget: "cheap",
  vibe: "late-night",
  distance: "short drive",
  description: "Classic late-night diner open late for students.",
  mapLink: ""
},
{
  name: "Cafe International",
  category: "study",
  budget: "cheap",
  vibe: "quiet",
  distance: "walkable",
  description: "Colorful, artsy cafe with lots of seating and a relaxed study vibe.",
  mapLink: ""
},
{
  name: "The Richmond Republic Draught House",
  category: "meal",
  budget: "medium",
  vibe: "social",
  distance: "walkable",
  description: "Casual spot for burgers and drinks with a chill neighborhood feel.",
  mapLink: ""
},
{
  name: "Cumaica Coffee",
  category: "study",
  budget: "cheap",
  vibe: "quiet",
  distance: "walkable",
  description: "Small coffee shop with strong drinks and a quiet atmosphere.",
  mapLink: ""
},
{
  name: "Hummus Bodega",
  category: "meal",
  budget: "cheap",
  vibe: "social",
  distance: "walkable",
  description: "Quick Mediterranean spot with fresh, affordable food.",
  mapLink: ""
},
{
  name: "Grandview Park (Turtle Hill)",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Hidden hill with panoramic city views, great for sunsets.",
  mapLink: ""
},
{
  name: "San Francisco Columbarium",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "walkable",
  description: "Peaceful and unique historical space that’s quiet and reflective.",
  mapLink: ""
},
{
  name: "Park Presidio Greenway",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "walkable",
  description: "Long green walking path perfect for study breaks and runs.",
  mapLink: ""
},
{
  name: "The Bitter End (Late Night)",
  category: "meal",
  budget: "cheap",
  vibe: "late-night",
  distance: "short drive",
  description: "One of the few places open late for quick bites and snacks.",
  mapLink: ""
},
{
  name: "Lost Marbles Brewpub",
  category: "activity",
  budget: "medium",
  vibe: "social",
  distance: "short drive",
  description: "Fun brewery with games and a relaxed social environment.",
  mapLink: ""
},
{
  name: "Noise Pop Local Shows",
  category: "event",
  budget: "cheap",
  vibe: "fun",
  distance: "short drive",
  description: "Indie music events and smaller concerts around the city.",
  mapLink: ""
},
{
  name: "Clement Street Night Walk",
  category: "activity",
  budget: "free",
  vibe: "social",
  distance: "walkable",
  description: "Walking along Clement at night with shops, snacks, and lights.",
  mapLink: ""
},
{
  name: "Balboa Natural Area",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Hidden nature trail with eucalyptus trees and city views.",
  mapLink: ""
},
{
  name: "Canyon Market",
  category: "meal",
  budget: "cheap",
  vibe: "quiet",
  distance: "short drive",
  description: "Local market with good prepared food and a calm atmosphere.",
  mapLink: ""
},
{
  name: "The Social Study",
  category: "study",
  budget: "cheap",
  vibe: "quiet",
  distance: "short drive",
  description: "Coffee shop that turns into a wine bar later — great daytime study spot.",
  mapLink: ""
},
{
  name: "Arguello Super Market Deli",
  category: "meal",
  budget: "cheap",
  vibe: "quiet",
  distance: "walkable",
  description: "Hidden deli with some of the best sandwiches near USF.",
  mapLink: ""
},
{
  name: "Mountain Lake Trail Loop",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "walkable",
  description: "Loop trail around the lake that’s great for clearing your head.",
  mapLink: ""
},
{
  name: "Presidio Picnic Area",
  category: "activity",
  budget: "free",
  vibe: "social",
  distance: "short drive",
  description: "Open grassy areas perfect for hanging out with friends.",
  mapLink: ""
},
{
  name: "Fourth Wall SF (Improv Shows)",
  category: "event",
  budget: "cheap",
  vibe: "fun",
  distance: "short drive",
  description: "Small improv comedy shows that are interactive and fun.",
  mapLink: ""
},
{
  name: "Rickshaw Stop (Live Shows)",
  category: "event",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Local venue with indie music and DJ sets.",
  mapLink: ""
},
{
  name: "Golden Gate Park Bison Paddock",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Unexpected spot in the park where you can see real bison.",
  mapLink: ""
},
{
  name: "Arsicault Bakery",
  category: "meal",
  budget: "cheap",
  vibe: "social",
  distance: "walkable",
  description: "Award-winning croissants and pastries — worth the line.",
  mapLink: ""
},
{
  name: "The Center SF (Meditation Space)",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Peaceful space for meditation, yoga, and quiet reflection.",
  mapLink: ""
},
{
  name: "Late Night Pho (Pho Huynh Hiep)",
  category: "meal",
  budget: "cheap",
  vibe: "late-night",
  distance: "short drive",
  description: "Reliable late-night pho spot popular with students.",
  mapLink: ""
},
{
  name: "Bob’s Donuts (24 Hours)",
  category: "meal",
  budget: "cheap",
  vibe: "late-night",
  distance: "short drive",
  description: "Classic late-night donut shop open 24/7.",
  mapLink: ""
},
{
  name: "Orphan Andy’s",
  category: "meal",
  budget: "cheap",
  vibe: "late-night",
  distance: "short drive",
  description: "Retro diner with late-night comfort food.",
  mapLink: ""
},
{
  name: "The Grubstake",
  category: "meal",
  budget: "cheap",
  vibe: "late-night",
  distance: "short drive",
  description: "Late-night diner with big portions and casual vibe.",
  mapLink: ""
},
{
  name: "Fort Mason Night Market",
  category: "event",
  budget: "cheap",
  vibe: "social",
  distance: "short drive",
  description: "Pop-up night market with food vendors and music.",
  mapLink: ""
},
{
  name: "Golden Gate Park Free Concerts",
  category: "event",
  budget: "free",
  vibe: "fun",
  distance: "short drive",
  description: "Seasonal outdoor concerts with a relaxed crowd.",
  mapLink: ""
},
{
  name: "The Masonic (Live Shows)",
  category: "event",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Popular venue with bigger-name concerts and events.",
  mapLink: ""
},
{
  name: "16th Avenue Tiled Steps",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Colorful mosaic staircase with a great view at the top.",
  mapLink: ""
},
{
  name: "Lands End Labyrinth",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Hidden rock labyrinth overlooking the ocean.",
  mapLink: ""
},
{
  name: "Musee Mecanique",
  category: "activity",
  budget: "cheap",
  vibe: "fun",
  distance: "short drive",
  description: "Vintage arcade museum with old-school games.",
  mapLink: ""
},
{
  name: "El Burrito Express",
  category: "meal",
  budget: "cheap",
  vibe: "social",
  distance: "short drive",
  description: "Late-night burrito spot popular with students.",
  mapLink: ""
},
{
  name: "Golden Gate Market Deli",
  category: "meal",
  budget: "cheap",
  vibe: "quiet",
  distance: "walkable",
  description: "Affordable deli sandwiches close to campus.",
  mapLink: ""
},
{
  name: "Chomp N’ Swig",
  category: "meal",
  budget: "cheap",
  vibe: "social",
  distance: "walkable",
  description: "Casual burger and shake spot with student vibe.",
  mapLink: ""
},
{
  name: "Urban Putt Mini Golf",
  category: "activity",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Indoor mini golf with creative SF-themed courses.",
  mapLink: ""
},
{
  name: "Stagecoach Greens Mini Golf",
  category: "activity",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Outdoor mini golf in the Mission with fun obstacles.",
  mapLink: ""
},
{
  name: "Spin SF Ping Pong Club",
  category: "activity",
  budget: "medium",
  vibe: "social",
  distance: "short drive",
  description: "Ping pong bar with music and a lively environment.",
  mapLink: ""
},
{
  name: "Japantown Mall Exploring",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "short drive",
  description: "Browse small shops, grab snacks, and explore a unique cultural space.",
  mapLink: ""
},
{
  name: "Green Apple Books Browsing",
  category: "activity",
  budget: "free",
  vibe: "quiet",
  distance: "walkable",
  description: "Independent bookstore perfect for a relaxing solo outing.",
  mapLink: ""
},
{
  name: "Inner Richmond Thrift Walk",
  category: "activity",
  budget: "free",
  vibe: "social",
  distance: "walkable",
  description: "Explore thrift stores and small shops along Clement Street.",
  mapLink: ""
},
{
  name: "Detour SF (Arcade Bar)",
  category: "activity",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Arcade games, drinks, and a lively social atmosphere.",
  mapLink: ""
},
{
  name: "Emporium Arcade Bar",
  category: "activity",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Large arcade bar with tons of games and music.",
  mapLink: ""
},
{
  name: "The Game Parlour (Board Games)",
  category: "activity",
  budget: "cheap",
  vibe: "social",
  distance: "short drive",
  description: "Board game cafe with a huge selection and chill vibe.",
  mapLink: ""
},
{
  name: "The Interval at Long Now",
  category: "activity",
  budget: "cheap",
  vibe: "quiet",
  distance: "short drive",
  description: "Hidden bar/library with a cool, intellectual vibe.",
  mapLink: ""
},
{
  name: "House of Air Trampoline Park",
  category: "activity",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Indoor trampoline park for a high-energy activity.",
  mapLink: ""
},
{
  name: "Mission Bowling Club",
  category: "activity",
  budget: "medium",
  vibe: "fun",
  distance: "short drive",
  description: "Bowling with food and a lively crowd.",
  mapLink: ""
}
];