import React, { useState, useEffect } from 'react';
import { getUserEngagementData } from '../services/dataService';
import type { UserEngagementData, CommunityPost } from '../types';
import { useAuth } from '../src/context/AuthContext';

const MiniPostCard: React.FC<{ post: CommunityPost }> = ({ post }) => (
    <div className="bg-gray-50 rounded-xl p-3 flex items-start space-x-3 border border-gray-200">
        <img src={post.product.image} alt="Product" className="w-16 h-16 rounded-lg object-cover" />
        <div className="flex-1">
            <p className="text-sm text-gray-700 line-clamp-2">{post.product.description}</p>
            <p className="text-xs text-gray-500 mt-1">by {post.user.name}</p>
        </div>
    </div>
);

const ProfileInfoRow: React.FC<{ label: string; value: string | undefined }> = ({ label, value }) => (
  <div className="flex justify-between items-center py-3 border-b border-gray-100">
    <span className="text-sm text-gray-500">{label}</span>
    <span className="font-semibold text-gray-800 text-right">{value}</span>
  </div>
);

const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const [engagementData, setEngagementData] = useState<UserEngagementData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEngagementData = async () => {
      setIsLoading(true);
      try {
        const data = await getUserEngagementData();
        setEngagementData(data);
      } catch (error) {
        console.error("Failed to fetch engagement data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEngagementData();
  }, []);

  if (!user) {
    return null; // Should be handled by router, but as a safeguard.
  }

  return (
    <div className="p-4 space-y-8 text-gray-800">
      <div className="flex flex-col items-center space-y-2">
        <img src={engagementData?.avatar} alt={user.fullName} className="w-24 h-24 rounded-full border-4 border-white shadow-lg" />
        <h2 className="text-2xl font-bold">{user.fullName}</h2>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold mb-2 px-2">Your Details</h3>
        <ProfileInfoRow label="Email" value={user.email} />
        <ProfileInfoRow label="Phone" value={user.phone} />
        <ProfileInfoRow label="Store Name" value={user.storeName} />
        <ProfileInfoRow label="Experience" value={user.experience} />
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center pt-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-400"></div>
        </div>
      ) : engagementData && (
        <>
          <div>
            <h3 className="text-lg font-semibold mb-3">Saved Products</h3>
            <div className="grid grid-cols-3 gap-3">
              {engagementData.savedProducts.map(product => (
                <div key={product.name} className="bg-white p-2 rounded-xl border border-gray-200 shadow-sm">
                  <img src={product.image} alt={product.name} className="w-full h-20 object-cover rounded-lg" />
                  <p className="text-xs text-center mt-2 text-gray-600 truncate">{product.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Liked Posts</h3>
            <div className="space-y-4">
              {engagementData.likedPosts.map(post => <MiniPostCard key={post.id} post={post} />)}
            </div>
          </div>
        </>
      )}

      <div className="pt-4">
        <button 
          onClick={logout}
          className="w-full px-4 py-3 rounded-xl bg-red-500 text-white font-semibold shadow-md hover:bg-red-600 active:scale-[.98] transition-all"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;