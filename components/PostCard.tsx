import React from 'react';
import { PostData } from '../utils/generator';
import { AdUnit } from './AdUnit';

interface PostCardProps {
  post: PostData;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col mb-4 break-inside-avoid">
      {/* Post Header */}
      <div className="p-4 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold">
          {post.author[0]}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 text-sm">{post.author}</h3>
          <p className="text-xs text-gray-500">{post.timestamp} • <span className="text-gray-400">Public</span></p>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-4">
        <p className="text-gray-800 text-base whitespace-pre-line leading-relaxed">
          {post.caption}
        </p>
      </div>

      {/* Ad Container */}
      <AdUnit />
      
      {/* Post Footer Actions */}
      <div className="px-4 py-2 border-t border-gray-100 flex justify-between items-center text-gray-500">
        <button className="flex items-center space-x-1 hover:bg-gray-50 px-4 py-2 rounded-md transition text-sm font-medium">
            <span>Like</span>
        </button>
        <button className="flex items-center space-x-1 hover:bg-gray-50 px-4 py-2 rounded-md transition text-sm font-medium">
            <span>Comment</span>
        </button>
        <button className="flex items-center space-x-1 hover:bg-gray-50 px-4 py-2 rounded-md transition text-sm font-medium">
            <span>Share</span>
        </button>
      </div>
    </div>
  );
};