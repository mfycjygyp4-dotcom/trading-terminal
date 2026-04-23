import { PostCard } from "@/components/sections/post-card";
import { SectionTitle } from "@/components/ui/section-title";
import { posts } from "@/lib/mock-data";

export default function FeedPage() {
  return (
    <main className="space-y-8 pb-10">
      <SectionTitle
        eyebrow="Social"
        title="Feed de la communauté"
        subtitle="Partagez vos moments, likez, commentez et découvrez les spots en vogue."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
}
