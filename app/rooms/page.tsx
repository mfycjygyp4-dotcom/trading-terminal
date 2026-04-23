import { RoomCard } from "@/components/sections/room-card";
import { SectionTitle } from "@/components/ui/section-title";
import { rooms } from "@/lib/mock-data";

export default function RoomsPage() {
  return (
    <main className="space-y-8 pb-10">
      <SectionTitle
        eyebrow="Catalogue"
        title="Toutes les love rooms"
        subtitle="Filtrez par ville, équipements et budget pour préparer votre prochain moment à deux."
      />

      <div className="card-surface flex flex-wrap gap-3 p-4 text-sm text-white/70">
        {["Paris", "Lyon", "Bordeaux", "Jacuzzi", "Sauna", "< 250€"].map((filter) => (
          <button key={filter} className="rounded-full border border-white/20 px-3 py-1.5 hover:border-rose">
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </main>
  );
}
