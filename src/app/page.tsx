"use client";

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import PostCard from '@/components/blog/PostCard';
import { getPosts } from '@/lib/data';
import { Search } from 'lucide-react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const allPosts = useMemo(() => getPosts(), []);

  const filteredPosts = useMemo(() => {
    if (!searchTerm) {
      return allPosts;
    }
    return allPosts.filter(post =>
      post.tags.some(tag =>
        tag.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm, allPosts]);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12 text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold mb-4">Lucia's Lookbook</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Your daily dose of style inspiration, from timeless classics to the latest trends.
        </p>
      </section>

      <div className="mb-12 max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search posts by tag (e.g., Fashion, Style)..."
            className="pl-10 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-muted-foreground">No posts found for your search.</p>
        </div>
      )}
    </div>
  );
}
