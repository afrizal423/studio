import { getPostBySlug, getPosts } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import TagBadge from '@/components/blog/TagBadge';
import CommentSection from '@/components/blog/CommentSection';

type PostPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const posts = getPosts();
  return posts.map(post => ({
    slug: post.slug,
  }));
}

export default function PostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <header className="relative h-[40vh] md:h-[60vh] w-full">
        <Image
          src={post.headerImageUrl}
          alt={post.title}
          fill
          priority
          className="object-cover"
          data-ai-hint={post.imageHint}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="font-headline text-4xl md:text-6xl font-bold mb-4">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                  <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{post.author.name}</span>
              </div>
              <span>&bull;</span>
              <time dateTime={post.date}>{post.date}</time>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto max-w-3xl px-4 py-12">
        <div className="prose lg:prose-xl max-w-none font-body text-foreground leading-relaxed">
            {post.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
        </div>

        <div className="mt-12">
            <h3 className="text-lg font-semibold mb-2">Tagged In:</h3>
            <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                    <TagBadge key={tag.id} tag={tag} />
                ))}
            </div>
        </div>

        <hr className="my-12" />

        <CommentSection postId={post.id} />
      </div>
    </article>
  );
}
