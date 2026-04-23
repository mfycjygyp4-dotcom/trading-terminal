import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { Room } from "@/lib/types";

export function RoomCard({ room }: { room: Room }) {
  return (
    <Link href={`/rooms/${room.slug}`} className="card-surface group overflow-hidden transition hover:border-rose/50">
      <div className="relative h-52">
        <Image src={room.coverImage} alt={room.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-medium">{room.title}</h3>
            <p className="text-sm text-white/70">{room.city}</p>
          </div>
          <button className="rounded-full border border-white/20 p-2 text-white/80 hover:text-rose">
            <Heart size={16} />
          </button>
        </div>
        <div className="flex items-center justify-between text-sm">
          <p className="text-rose">{room.pricePerNight}€ / nuit</p>
          <p className="flex items-center gap-1 text-white/80">
            <Star size={14} className="fill-gold text-gold" /> {room.rating}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {room.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-full bg-white/10 px-2 py-1 text-xs text-white/70">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
