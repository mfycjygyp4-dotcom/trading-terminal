import Image from "next/image";
import { notFound } from "next/navigation";
import { rooms } from "@/lib/mock-data";

export default function RoomDetailPage({ params }: { params: { slug: string } }) {
  const room = rooms.find((entry) => entry.slug === params.slug);

  if (!room) {
    notFound();
  }

  return (
    <main className="space-y-8 pb-10">
      <section className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="relative h-[420px] overflow-hidden rounded-2xl">
          <Image src={room.coverImage} alt={room.title} fill className="object-cover" />
        </div>
        <div className="card-surface space-y-4 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">{room.city}</p>
          <h1 className="text-3xl font-semibold">{room.title}</h1>
          <p className="text-white/75">{room.description}</p>
          <div className="space-y-2 text-sm text-white/70">
            <p>⭐ Note moyenne : {room.rating}</p>
            <p>💸 {room.pricePerNight}€ / nuit</p>
            <p>👤 Hôte : {room.host.name}</p>
          </div>
          <button className="w-full rounded-full bg-rose px-4 py-2.5 font-medium text-plum">Réserver maintenant</button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {room.gallery.map((image) => (
          <div key={image} className="relative h-60 overflow-hidden rounded-2xl">
            <Image src={image} alt={room.title} fill className="object-cover" />
          </div>
        ))}
      </section>

      <section className="card-surface p-5">
        <h2 className="mb-4 text-xl font-semibold">Équipements romantiques</h2>
        <div className="flex flex-wrap gap-2">
          {room.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-white/75">
              {tag}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
