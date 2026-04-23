import { Hero } from "@/components/sections/hero";
import { PostCard } from "@/components/sections/post-card";
import { RoomCard } from "@/components/sections/room-card";
import { SectionTitle } from "@/components/ui/section-title";
import { posts, rooms } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <main className="space-y-12 pb-10">
      <Hero />

      <section>
        <SectionTitle
          eyebrow="Tendance"
          title="Love rooms premium"
          subtitle="Sélection éditoriale des lieux les plus réservés cette semaine."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle
          eyebrow="Communauté"
          title="Derniers posts"
          subtitle="Inspirez-vous des escapades partagées par la communauté Velours."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}
