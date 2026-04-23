import Image from "next/image";
import Link from "next/link";
import { Heart, MessageCircle } from "lucide-react";
import { Post } from "@/lib/types";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="card-surface overflow-hidden">
      <div className="flex items-center gap-3 p-4">
        <Image src={post.authorAvatar} alt={post.author} width={36} height={36} className="rounded-full" />
        <div>
          <p className="font-medium">{post.author}</p>
          <p className="text-xs text-white/60">{post.createdAt}</p>
        </div>
      </div>
      <div className="relative h-80 w-full">
        <Image src={post.image} alt={post.caption} fill className="object-cover" />
      </div>
      <div className="space-y-3 p-4">
        <p className="text-sm text-white/80">{post.caption}</p>
        <div className="flex items-center gap-5 text-sm text-white/70">
          <button className="inline-flex items-center gap-1 hover:text-rose">
            <Heart size={15} /> {post.likes}
          </button>
          <button className="inline-flex items-center gap-1 hover:text-rose">
            <MessageCircle size={15} /> {post.comments}
          </button>
          <Link className="ml-auto text-rose hover:text-gold" href={`/rooms/${post.roomSlug}`}>
            Voir la room
          </Link>
        </div>
      </div>
    </article>
  );
}
