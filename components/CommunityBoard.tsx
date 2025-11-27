import React, { useState, useEffect } from 'react';
import { getCommunityPosts } from '../services/dataService';
import type { CommunityPost } from '../types';

const PostCard: React.FC<{ post: CommunityPost }> = ({ post }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
    <div className="p-4 flex items-center space-x-3">
      <img src={post.user.avatar} alt={post.user.name} className="w-10 h-10 rounded-full" />
      <div>
        <p className="font-semibold text-gray-800">{post.user.name}</p>
      </div>
    </div>
    <img src={post.product.image} alt="Product" className="w-full h-64 object-cover" />
    <div className="p-4 space-y-3">
      <p className="text-gray-600">{post.product.description}</p>
      <div className="flex justify-between items-center text-gray-500 border-t pt-3">
        <div className="flex space-x-4">
          <button className="flex items-center space-x-1 hover:text-red-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
            <span className="text-sm">{post.stats.likes}</span>
          </button>
          <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            <span className="text-sm">{post.stats.comments}</span>
          </button>
          <button className="flex items-center space-x-1 hover:text-yellow-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-3.13L5 18V4z" /></svg>
            <span className="text-sm">{post.stats.bookmarks}</span>
          </button>
        </div>
        <button className="px-3 py-1 text-sm rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors">
          View Product
        </button>
      </div>
    </div>
  </div>
);

const CommunityBoard: React.FC = () => {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      const data = await getCommunityPosts();
      setPosts(data);
      setIsLoading(false);
    };
    fetchPosts();
  }, []);

  return (
    <div className="p-4 space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 px-2">Community Finds</h2>
      {isLoading ? (
        <div className="flex justify-center items-center pt-20">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      ) : (
        posts.map(post => <PostCard key={post.id} post={post} />)
      )}
    </div>
  );
};

export default CommunityBoard;