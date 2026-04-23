export type Room = {
  id: string;
  slug: string;
  title: string;
  city: string;
  pricePerNight: number;
  rating: number;
  tags: string[];
  coverImage: string;
  gallery: string[];
  description: string;
  host: { name: string; avatar: string };
};

export type UserProfile = {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  avatar: string;
  favorites: string[];
};

export type Post = {
  id: string;
  author: string;
  authorAvatar: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  roomSlug: string;
  createdAt: string;
};
