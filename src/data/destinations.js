export const destinations = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    name: "Beach Paradise Resort",
    location: "Maldives",
    price: 400,
    rating: 4.8,
    reviewCount: 124,
    type: "resort",
    description: "Experience luxury at its finest in our beachfront resort with private villas, world-class dining, and breathtaking ocean views.",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    ],
    amenities: ["WiFi", "Pool", "Spa", "Beach Access", "Air Conditioning", "Restaurant", "Bar", "Fitness Center"],
    reviews: [
      { name: "Sarah Johnson", rating: 5, date: "2024-01-15", comment: "Absolutely amazing experience! The service was exceptional." },
      { name: "Michael Chen", rating: 4.5, date: "2024-01-10", comment: "Beautiful location and great amenities. Will definitely return!" }
    ]
  },
  {
    id: 2,
    image:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    name: "Mountain View Lodge",
    location: "Swiss Alps",
    price: 350,
    rating: 4.6,
    reviewCount: 89,
    type: "hotel",
    description: "Nestled in the heart of the Swiss Alps, enjoy stunning mountain views and cozy accommodations perfect for nature lovers.",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://i.pinimg.com/736x/a4/d3/a6/a4d3a6a21bd49dbced83e5fda07c4883.jpg"
    ],
    amenities: ["WiFi", "Fireplace", "Ski Storage", "Restaurant", "Parking", "Hot Tub"],
    reviews: [
      { name: "Emma Wilson", rating: 4, date: "2024-02-01", comment: "Cozy and beautiful views. Perfect for a winter getaway." }
    ]
  },
  // {
  //   id: 3,
  //   image:"https://images.unsplash.com/photo-1564501049418-3c27787d01e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
  //   name: "Urban Oasis Hotel",
  //   location: "New York, USA",
  //   price: 300,
  //   rating: 4.4,
  //   reviewCount: 215,
  //   type: "hotel",
  //   description: "Modern hotel in the heart of Manhattan, offering luxurious rooms and easy access to all major attractions.",
  //   images: [
  //     "https://images.unsplash.com/photo-1564501049418-3c27787d01e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
  //     "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-1.2.1&auto=format&fit=crop&w-1350&q=80"
  //   ],
  //   amenities: ["WiFi", "Gym", "Spa", "Restaurant", "Concierge", "Room Service", "Air Conditioning"],
  //   reviews: [
  //     { name: "David Lee", rating: 4.5, date: "2024-01-20", comment: "Great location and excellent service. Highly recommended!" }
  //   ]
  // },
  {
    id: 3,
    image:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    name: "Seaside Villa",
    location: "Bali, Indonesia",
    price: 450,
    rating: 4.9,
    reviewCount: 156,
    type: "villa",
    description: "Private villa with infinity pool overlooking the ocean. Perfect for romantic getaways or family vacations.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    ],
    amenities: ["Private Pool", "WiFi", "Kitchen", "Beach Access", "Air Conditioning", "Garden", "BBQ Area"],
    reviews: [
      { name: "Lisa Wong", rating: 5, date: "2024-01-25", comment: "Absolutely perfect! The villa exceeded all our expectations." }
    ]
  },
  // {
  //   id: 5,
  //   image:"https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
  //   name: "City Center Apartments",
  //   location: "Tokyo, Japan",
  //   price: 250,
  //   rating: 4.3,
  //   reviewCount: 178,
  //   type: "apartment",
  //   description: "Modern apartments in the heart of Tokyo, perfect for business travelers or tourists wanting city convenience.",
  //   images: [
  //     "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
  //     "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  //   ],
  //   amenities: ["WiFi", "Kitchen", "Laundry", "Air Conditioning", "Elevator", "Concierge"],
  //   reviews: [
  //     { name: "Ken Tanaka", rating: 4, date: "2024-02-05", comment: "Great location and very clean apartments." }
  //   ]
  // },
  {
    id: 4,
    image:"https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    name: "Desert Luxury Resort",
    location: "Dubai, UAE",
    price: 500,
    rating: 4.7,
    reviewCount: 92,
    type: "resort",
    description: "Luxury desert resort offering unique experiences including camel rides, desert safaris, and stargazing.",
    images: [
      "https://i.pinimg.com/1200x/0f/24/47/0f2447f8a8ec9dd03bf56f6be5809efc.jpg",
      "https://i.pinimg.com/736x/21/35/b4/2135b4092b2569229ce2898f0e57679a.jpg"
    ],
    amenities: ["Pool", "Spa", "Restaurant", "Desert Activities", "Air Conditioning", "WiFi", "Parking"],
    reviews: [
      { name: "Ahmed Al-Mansoori", rating: 5, date: "2024-01-30", comment: "Unforgettable experience! The desert activities were incredible." }
    ]
  },
  {
    id: 5,
    image:"https://i.pinimg.com/1200x/19/1e/96/191e96ee3ed453d18f16ae673bddbee0.jpg",
    name: "Countryside Cottage",
    location: "Tuscany, Italy",
    price: 280,
    rating: 4.5,
    reviewCount: 67,
    type: "villa",
    description: "Charming countryside cottage surrounded by vineyards and olive groves. Experience authentic Italian rural life.",
    images: [
      "https://i.pinimg.com/736x/42/c6/2c/42c62cf30743a4baa94eb6f3b80652c3.jpg",
      "https://i.pinimg.com/1200x/b4/f7/ce/b4f7ce1b862e069dfe8a74374b8b7299.jpg"
    ],
    amenities: ["Kitchen", "Garden", "WiFi", "Parking", "BBQ", "Fireplace", "Wine Tasting"],
    reviews: [
      { name: "Maria Rossi", rating: 4.5, date: "2024-02-02", comment: "Beautiful and peaceful. Perfect for a relaxing holiday." }
    ]
  },  
  {
    id: 6,
    image:"https://i.pinimg.com/1200x/73/68/5f/73685f6d0b672321361f0f3b500d735e.jpg",
    name: "Lakeside Cabin",
    location: "Lake Tahoe, USA",
    price: 320,
    rating: 4.6,
    reviewCount: 103,
    type: "cabin",
    description: "Cozy cabin with direct lake access. Perfect for fishing, hiking, and enjoying nature in all seasons.",
    images: [
      "https://p.turbosquid.com/ts-thumb/cf/3lX2DB/NS/21/png/1625405463/1920x1080/fit_q87/96f979991c2fb0f74c843d8dcfd23d814df4e192/21.jpg",
      "https://images.trvl-media.com/lodging/101000000/100200000/100194300/100194260/057651a1.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill",
      "https://a0.muscache.com/im/pictures/prohost-api/Hosting-28186181/original/61429891-d775-4587-8296-7cf2bb614322.jpeg?im_w=720"
    ],
    amenities: ["Lake Access", "Fireplace", "Kayaks", "WiFi", "Kitchen", "BBQ", "Parking"],
    reviews: [
      { name: "Robert Miller", rating: 4, date: "2024-01-28", comment: "Great location and very comfortable cabin." }
    ]
  }

];