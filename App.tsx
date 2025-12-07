import React, { useMemo } from 'react';
import { generatePosts } from './utils/generator';
import { PostCard } from './components/PostCard';

const POST_COUNT = 1200;

function App() {
  // Generate posts once on mount
  const posts = useMemo(() => generatePosts(POST_COUNT), []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600 tracking-tight">SocialFeed</h1>
          <div className="hidden sm:block text-sm text-gray-500">
            {POST_COUNT.toLocaleString()} Posts Loaded
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow bg-social-bg p-4">
        <div className="max-w-7xl mx-auto">
          {/* Responsive Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          
          {/* Footer of list */}
          <div className="py-10 text-center text-gray-400">
            <p>You have reached the end of the internet.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;