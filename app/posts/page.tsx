//Página de posts do blog
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  readTime: string;
}

const posts: BlogPost[] = [
  {
    id: '1',
    title: 'Exploring the Hidden Gems of Southeast Asia',
    excerpt:
      'Discover the lesser-known destinations that offer authentic experiences and breathtaking views away from the tourist crowds.',
    date: 'June 15, 2024',
    category: 'Travel',
    tags: ['asia', 'adventure', 'photography'],
    readTime: '5 min read',
  },
  {
    id: '2',
    title: 'The Art of Minimalist Design',
    excerpt:
      'Exploring how simplicity and intention can create more impactful and meaningful digital experiences.',
    date: 'June 10, 2024',
    category: 'Design',
    tags: ['design', 'minimalism', 'ux'],
    readTime: '7 min read',
  },
  {
    id: '3',
    title: 'Building Modern Web Applications',
    excerpt:
      'A deep dive into modern web technologies and best practices for creating performant, scalable applications.',
    date: 'June 5, 2024',
    category: 'Development',
    tags: ['web', 'development', 'nextjs'],
    readTime: '10 min read',
  },
  {
    id: '4',
    title: 'Photography Tips for Travel',
    excerpt:
      'Learn how to capture stunning moments during your travels with just a smartphone or basic camera.',
    date: 'May 28, 2024',
    category: 'Photography',
    tags: ['photography', 'travel', 'tips'],
    readTime: '6 min read',
  },
];

const categories = ['All', 'Travel', 'Design', 'Development', 'Photography'];

export default function Posts() {
  return (
    <div className="min-h-screen bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Blog</h1>
          <p className="text-gray-400 text-lg">
            Thoughts, stories, and insights
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 rounded uppercase text-xs font-semibold bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        <div className="space-y-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="border-b border-gray-700 pb-8 hover:bg-gray-900/30 -mx-4 px-4 py-4 rounded transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start gap-4 mb-3">
                <div>
                  <span className="inline-block bg-blue-600/20 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {post.category}
                  </span>
                  <h2 className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">
                    {post.title}
                  </h2>
                </div>
                <span className="text-gray-500 text-sm whitespace-nowrap">
                  {post.readTime}
                </span>
              </div>

              <p className="text-gray-400 mb-4 leading-relaxed">{post.excerpt}</p>

              <div className="flex justify-between items-center">
                <div className="flex gap-2 flex-wrap">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-gray-500 text-xs bg-gray-800/50 px-2 py-1 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <time className="text-gray-500 text-sm">{post.date}</time>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <button className="px-8 py-3 border border-gray-700 text-white rounded hover:bg-gray-900 transition-colors">
            Load More Posts
          </button>
        </div>
      </div>
      </div>
  );
}
