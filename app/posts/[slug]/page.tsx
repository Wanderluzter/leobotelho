//Página do post individual, usando slug para identificar o post específico
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  readTime: string;
}

const blogPosts: Record<string, BlogPost> = {
  '1': {
    id: '1',
    title: 'Exploring the Hidden Gems of Southeast Asia',
    content: `Discover the lesser-known destinations that offer authentic experiences and breathtaking views away from the tourist crowds.

Southeast Asia is a region rich with culture, history, and natural beauty. While popular destinations like Bangkok and Bali attract millions of visitors annually, there are hidden gems waiting to be discovered.

In this journey, we'll explore remote islands, hidden temples, and local markets that showcase the true essence of Southeast Asia. From the mountains of northern Vietnam to the pristine beaches of southern Thailand, these destinations offer unforgettable experiences.

The key to discovering these hidden gems is to venture beyond the well-trodden tourist paths. Connect with locals, try traditional cuisines, and immerse yourself in the local culture. Your journey will be richer for it.

Whether you're a seasoned traveler or embarking on your first adventure, Southeast Asia's hidden gems await your discovery.`,
    date: 'June 15, 2024',
    author: 'Your Name',
    category: 'Travel',
    tags: ['asia', 'adventure', 'photography'],
    readTime: '5 min read',
  },
  '2': {
    id: '2',
    title: 'The Art of Minimalist Design',
    content: `Exploring how simplicity and intention can create more impactful and meaningful digital experiences.

Minimalism in design is more than just an aesthetic choice. It's a philosophy that prioritizes clarity, functionality, and user experience above all else.

The core principles of minimalist design include:
- Removing unnecessary elements
- Focusing on typography and spacing
- Using a limited color palette
- Prioritizing user needs over decoration

When applied thoughtfully, minimalist design can dramatically improve the usability and impact of your digital products. It helps users focus on what matters most and creates a sense of elegance and sophistication.

Learn how to implement these principles in your next project and watch as your designs become more effective and memorable.`,
    date: 'June 10, 2024',
    author: 'Your Name',
    category: 'Design',
    tags: ['design', 'minimalism', 'ux'],
    readTime: '7 min read',
  },
};

export default function Post({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];

  if (!post) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Link
            href="/posts"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition-colors"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <Link
          href="/posts"
          className="inline-block mb-12 text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2"
        >
          ← Back to Blog
        </Link>

        {/* Post Header */}
        <article>
          {/* Metadata */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
              <span>•</span>
              <span>{post.author}</span>
            </div>

            <h1 className="text-5xl font-bold text-white mb-4">{post.title}</h1>

            <div className="flex gap-2">
              <span className="inline-block bg-blue-600/20 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">
                {post.category}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-12 rounded-lg overflow-hidden bg-gray-800 h-96 flex items-center justify-center">
            <span className="text-gray-500 text-lg">{post.title}</span>
          </div>

          {/* Content */}
          <div className="prose prose-invert max-w-none mb-12">
            {post.content.split('\n\n').map((paragraph, idx) => (
              <p
                key={idx}
                className={`${
                  paragraph.startsWith('-') ? 'list-item' : ''
                } text-gray-300 text-lg leading-relaxed mb-6`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Tags */}
          <div className="border-t border-gray-700 pt-8 pb-8">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-800 text-gray-300 text-sm px-3 py-1 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Author Info */}
          <div className="bg-gray-800 rounded-lg p-6 mb-12">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center">
                <span className="text-gray-500 text-2xl">👤</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">{post.author}</h3>
                <p className="text-gray-400 text-sm">
                  Writer and explorer sharing stories and insights
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <Link
              href="/posts"
              className="inline-block bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded transition-colors border border-gray-700"
            >
              ← Back to Blog
            </Link>
            <a
              href="#"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded transition-colors"
            >
              Share Post →
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
