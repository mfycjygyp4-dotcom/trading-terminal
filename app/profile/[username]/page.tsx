import Image from "next/image";
import { posts, users } from "@/lib/mock-data";

export default function ProfilePage({ params }: { params: { username: string } }) {
  const user = users.find((entry) => entry.username === params.username) ?? users[0];
  const userPosts = posts.filter((post) => post.author === user.displayName);

  return (
    <main className="space-y-8 pb-10">
      <section className="card-surface flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
        <Image src={user.avatar} alt={user.displayName} width={90} height={90} className="rounded-full" />
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">{user.displayName}</h1>
          <p className="text-white/70">@{user.username}</p>
          <p className="max-w-xl text-sm text-white/75">{user.bio}</p>
        </div>
      </section>

      <section className="card-surface p-5">
        <h2 className="mb-3 text-lg font-medium">Favoris</h2>
        <p className="text-sm text-white/70">{user.favorites.join(" • ")}</p>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-medium">Posts publiés</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {userPosts.map((post) => (
            <div key={post.id} className="card-surface overflow-hidden">
              <div className="relative h-64">
                <Image src={post.image} alt={post.caption} fill className="object-cover" />
              </div>
              <p className="p-4 text-sm text-white/75">{post.caption}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
