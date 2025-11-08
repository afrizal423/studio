import { PlaceHolderImages } from './placeholder-images';

export type Tag = {
  id: string;
  name: string;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  date: string;
  headerImageUrl: string;
  imageHint: string;
  content: string;
  tags: Tag[];
};

export type Comment = {
  id: string;
  postId: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  date: string;
  text: string;
};

const tags: Record<string, Tag> = {
  fashion: { id: '1', name: 'Fashion' },
  lifestyle: { id: '2', name: 'Lifestyle' },
  trends: { id: '3', name: 'Trends' },
  sustainable: { id: '4', name: 'Sustainable' },
  styling: { id: '5', name: 'Styling' },
  shopping: { id: '6', name: 'Shopping' },
  guide: { id: '7', name: 'Guide' },
};

const authors = {
  lucia: {
    name: 'Lucia',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-lucia')?.imageUrl || '',
  },
  jane: {
    name: 'Jane Doe',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-jane')?.imageUrl || '',
  },
  john: {
    name: 'John Smith',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-john')?.imageUrl || '',
  },
  emily: {
    name: 'Emily Jones',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-emily')?.imageUrl || '',
  },
};

const posts: Post[] = [
  {
    id: '1',
    slug: 'capsule-wardrobe-guide',
    title: 'The Ultimate Guide to Building a Capsule Wardrobe',
    author: authors.lucia,
    date: 'October 26, 2023',
    headerImageUrl: PlaceHolderImages.find(p => p.id === 'post-header-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'post-header-1')?.imageHint || '',
    content: `Building a capsule wardrobe is about simplifying your life, not restricting your style. It's a curated collection of essential items that don't go out of fashion. The goal? To have an outfit for any occasion without owning excessive amounts of clothing.

Start by auditing your current wardrobe. What do you love? What do you wear all the time? What pieces are versatile? This will form the foundation. A good rule of thumb is to choose a color palette. Pick one or two base colors like black, white, navy, or gray. Then add one or two accent colors that complement them.

Once you have your palette, focus on timeless pieces. A classic trench coat, a pair of well-fitting jeans, a simple white tee, a little black dress, and a cashmere sweater are all fantastic starting points. These are items you can dress up or down and that will serve you for years to come. Remember, quality over quantity is the mantra of the capsule wardrobe.`,
    tags: [tags.fashion, tags.styling, tags.guide],
  },
  {
    id: '2',
    slug: 'vintage-shopping-pro-tips',
    title: 'Vintage Finds: How to Shop Second-Hand Like a Pro',
    author: authors.lucia,
    date: 'October 15, 2023',
    headerImageUrl: PlaceHolderImages.find(p => p.id === 'post-header-2')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'post-header-2')?.imageHint || '',
    content: `Thrifting is an art form, and with a few tips, you can become a master. The thrill of finding a unique, pre-loved treasure is unmatched. First, go in with an open mind but a rough idea of what you're looking for. Are you hunting for a vintage leather jacket or a 70s floral dress? Having a goal can help you navigate the often-chaotic racks.

Don't be afraid to check every section, including menswear and children's. You never know where a hidden gem might be lurking. Fabric quality is key. Natural fibers like silk, wool, and cotton tend to last longer and feel better. Check for stains, tears, and missing buttons. Some small flaws are an easy fix, but major damage might not be worth the effort.

Finally, patience is your best friend. Some days you'll strike gold, and others you'll leave empty-handed. That's all part of the fun. Happy hunting!`,
    tags: [tags.shopping, tags.vintage, tags.lifestyle],
  },
  {
    id: '3',
    slug: 'sustainable-style-brands',
    title: 'Sustainable Style: Brands That Are Changing the Game',
    author: authors.lucia,
    date: 'September 28, 2023',
    headerImageUrl: PlaceHolderImages.find(p => p.id === 'post-header-3')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'post-header-3')?.imageHint || '',
    content: `Fashion's environmental impact is a hot topic, and for good reason. Thankfully, a wave of innovative brands is proving that style and sustainability can go hand-in-hand. These companies are committed to ethical production, using eco-friendly materials, and reducing waste.

Look for brands that are transparent about their supply chain. Certifications like Fair Trade, GOTS (Global Organic Textile Standard), and B Corp are good indicators of a brand's commitment. Materials matter, too. Recycled polyester, organic cotton, Tencel, and linen are all much kinder to the planet than their conventional counterparts.

Supporting these brands means you're investing in a better future for fashion. You're voting with your wallet for a system that respects both people and the planet. It's a powerful choice that looks and feels good.`,
    tags: [tags.sustainable, tags.fashion, tags.trends],
  },
  {
    id: '4',
    slug: 'decoding-dress-codes',
    title: 'Decoding Dress Codes: From Black Tie to Smart Casual',
    author: authors.lucia,
    date: 'September 10, 2023',
    headerImageUrl: PlaceHolderImages.find(p => p.id === 'post-header-4')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'post-header-4')?.imageHint || '',
    content: `An invitation arrives with a dress code you've never heard of. Don't panic! Understanding dress codes is a social survival skill. 'Black Tie' is the most formal, typically requiring floor-length gowns for women and tuxedos for men. 'Formal' or 'Black Tie Optional' is slightly more flexible, allowing for chic cocktail dresses or elegant separates.

'Cocktail Attire' sits between formal and semi-formal. Think a stylish midi dress or a sophisticated jumpsuit. 'Smart Casual' is perhaps the most common and most ambiguous. It's about looking polished yet relaxed. A blazer paired with dark-wash jeans, a stylish blouse with tailored trousers, or a knit dress are all excellent choices. The key is to look put-together without being overdressed. When in doubt, it's always better to be slightly more dressed up than too casual.`,
    tags: [tags.styling, tags.guide, tags.lifestyle],
  },
];

const comments: Comment[] = [
    {id: 'c1', postId: '1', author: authors.jane, date: 'October 27, 2023', text: "This is exactly what I needed! Starting my capsule wardrobe this weekend."},
    {id: 'c2', postId: '1', author: authors.john, date: 'October 27, 2023', text: "Great advice. Quality over quantity is so important."},
    {id: 'c3', postId: '2', author: authors.emily, date: 'October 16, 2023', text: "Love thrifting! Found my favorite jacket at a vintage shop."},
];

export function getPosts(): Post[] {
    return posts;
}

export function getPostBySlug(slug: string): Post | undefined {
    return posts.find(post => post.slug === slug);
}

export function getCommentsByPostId(postId: string): Comment[] {
    return comments.filter(comment => comment.postId === postId);
}
