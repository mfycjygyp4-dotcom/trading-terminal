import { Post, Room, UserProfile } from "@/lib/types";

export const rooms: Room[] = [
  {
    id: "room_1",
    slug: "suite-opale-paris",
    title: "Suite Opale",
    city: "Paris",
    pricePerNight: 290,
    rating: 4.9,
    tags: ["Jacuzzi privatif", "Champagne", "Vue Tour Eiffel"],
    coverImage:
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "Un cocon romantique au coeur de Paris avec ambiance tamisée, baignoire îlot et service conciergerie 24/7.",
    host: { name: "Élodie L.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80" }
  },
  {
    id: "room_2",
    slug: "eden-loft-lyon",
    title: "Eden Loft",
    city: "Lyon",
    pricePerNight: 210,
    rating: 4.7,
    tags: ["Sauna", "Lit king-size", "Projecteur privé"],
    coverImage:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "Un loft design pensé pour les couples avec scénarios de lumière, son immersif et check-in autonome.",
    host: { name: "Mathieu P.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80" }
  },
  {
    id: "room_3",
    slug: "nocturne-spa-bordeaux",
    title: "Nocturne Spa",
    city: "Bordeaux",
    pricePerNight: 250,
    rating: 4.8,
    tags: ["Spa privatif", "Petit-déjeuner inclus", "Décoration florale"],
    coverImage:
      "https://images.unsplash.com/photo-1616594039964-56b221f8c18f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "Ambiance sensuelle et raffinée avec spa premium, playlist personnalisée et room service gourmand.",
    host: { name: "Camille V.", avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=300&q=80" }
  }
];

export const users: UserProfile[] = [
  {
    id: "user_1",
    username: "romancehunter",
    displayName: "Clara Martin",
    bio: "Exploratrice de love rooms, fan d'ambiances lumineuses et de week-ends surprise.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
    favorites: ["suite-opale-paris", "nocturne-spa-bordeaux"]
  }
];

export const posts: Post[] = [
  {
    id: "post_1",
    author: "Clara Martin",
    authorAvatar: users[0].avatar,
    image: rooms[0].gallery[0],
    caption: "Week-end magique à Paris ✨ l'ambiance est incroyable !",
    likes: 128,
    comments: 24,
    roomSlug: rooms[0].slug,
    createdAt: "2026-04-18"
  },
  {
    id: "post_2",
    author: "Léo Garnier",
    authorAvatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=300&q=80",
    image: rooms[1].gallery[1],
    caption: "Le sauna privé de Eden Loft est top pour déconnecter à deux.",
    likes: 93,
    comments: 15,
    roomSlug: rooms[1].slug,
    createdAt: "2026-04-19"
  }
];
