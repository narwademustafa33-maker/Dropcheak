import { ProductInsight, CommunityPost, UserEngagementData, Product, TrendingProduct, ChatMessage } from './types';

export const getProductInsights = async (productName: string): Promise<ProductInsight> => {
  // In a real app, this would be an API call.
  console.log(`Fetching insights for: ${productName}`);
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  return {
    name: "Wireless Earbuds",
    activeAds: 12500,
    estimatedSalesVolumeRange: "₹ 499 - ₹ 1999",
    estimatedSalesVolumeValue: "₹ 5.5 CR+",
    sellingPriceRangePercentage: "35-400%",
    competitionScore: 7,
    competitionLevel: "High",
    rating: 4,
    similarProducts: [
      { name: "Wireless Earbuds", category: "Audio Accessories", image: "https://i.ibb.co/b3WfV0H/earbuds.png" },
      { name: "Smart Water Bottle", category: "Health Tech", image: "https://i.ibb.co/qjWMs6d/bottle.png"},
    ],
    trendsData: [
        { name: '0.5', value: 2000 }, { name: '20.11', value: 2200 }, { name: '20.16', value: 3000 },
        { name: '20.10', value: 2800 }, { name: '20.15', value: 3500 }, { name: '20.18', value: 3800 },
        { name: '20.22', value: 4200 },
    ],
  };
};

export const getCommunityPosts = async (): Promise<CommunityPost[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    {
      id: 1, user: { name: 'Rohan Sharma', avatar: 'https://i.pravatar.cc/150?u=rohan' },
      product: { image: 'https://i.ibb.co/b3WfV0H/earbuds.png', description: 'Found these amazing wireless earbuds! Great battery life and sound quality for the price. Definitely a winning product for the Indian market.' },
      stats: { likes: 125, comments: 12, bookmarks: 42 },
    },
    {
      id: 2, user: { name: 'Priya Patel', avatar: 'https://i.pravatar.cc/150?u=priya' },
      product: { image: 'https://i.ibb.co/qjWMs6d/bottle.png', description: 'This smart water bottle is a game-changer. It tracks your intake and reminds you to drink water. Huge potential in the health & fitness niche.' },
      stats: { likes: 230, comments: 25, bookmarks: 88 },
    },
  ];
};

export const getUserEngagementData = async (): Promise<UserEngagementData> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const posts = await getCommunityPosts();
    return {
        avatar: 'https://i.pravatar.cc/150?u=currentuser',
        frequentlySearched: ['Wireless Earbuds', 'Smart Watch', 'Neck Massager'],
        savedProducts: [
            { name: 'Wireless Earbuds', image: 'https://i.ibb.co/b3WfV0H/earbuds.png' },
            { name: 'Smart Water Bottle', image: 'https://i.ibb.co/qjWMs6d/bottle.png' },
            { name: 'Yoga Mat', image: 'https://i.ibb.co/rwsd2g8/fitness.png' },
        ],
        likedPosts: posts.slice(0, 2),
    };
};

const allProducts: Product[] = [
    { id: 1, name: 'Wireless Neck Massager', image: 'https://i.ibb.co/3zd5vj2/trending.png', price: '₹1,299', oldPrice: '₹2,499', rating: 4.5, deal: true },
    { id: 2, name: 'Portable Blender Juicer', image: 'https://i.ibb.co/BfL3Yg6/kitchen.png', price: '₹999', oldPrice: '₹1,999', rating: 4.7 },
    { id: 3, name: 'Smart Watch T500', image: 'https://i.ibb.co/L8N2b2j/electronics.png', price: '₹899', oldPrice: '₹1,500', rating: 4.2 },
    { id: 4, name: 'Air Purifier for Home', image: 'https://i.ibb.co/k80p6yG/smarthome.png', price: '₹4,999', rating: 4.8 },
    { id: 5, name: 'Insulated Water Bottle', image: 'https://i.ibb.co/rwsd2g8/fitness.png', price: '₹699', oldPrice: '₹999', rating: 4.6, deal: true },
    { id: 6, name: 'Bluetooth Earbuds', image: 'https://i.ibb.co/b3WfV0H/earbuds.png', price: '₹499', oldPrice: '₹1,299', rating: 4.1, deal: true },
    { id: 7, name: 'Organic Face Serum', image: 'https://i.ibb.co/GHYyGZ2/beauty.png', price: '₹399', rating: 4.9 },
    { id: 8, name: "Men's Running Shoes", image: 'https://i.ibb.co/51SAyPs/fashion.png', price: '₹1,499', oldPrice: '₹2,999', rating: 4.4 },
    { id: 9, name: 'RC Racing Car Toy', image: 'https://i.ibb.co/YyY1QWq/toys.png', price: '₹799', rating: 4.3 },
    { id: 10, name: 'Laptop Stand', image: 'https://i.ibb.co/k2hGqG6/laptop.png', price: '₹599', oldPrice: '₹999', rating: 4.7 },
];

export const getHomepageSections = async (): Promise<{ title: string; products: Product[] }[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
        { title: "Trending Now", products: [...allProducts].sort(() => 0.5 - Math.random()).slice(0, 6) },
        { title: "Best Selling Products", products: [...allProducts].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 6) },
        { title: "Today's Deals", products: allProducts.filter(p => p.deal).slice(0, 6) },
        { title: "Popular in Electronics", products: [allProducts[2], allProducts[5], allProducts[3], allProducts[9]] },
        { title: "Under ₹500 Deals", products: allProducts.filter(p => parseInt(p.price.replace('₹', '').replace(',', '')) < 500) },
        { title: "Best Rated", products: [...allProducts].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 6) },
    ];
};

export const getTrendingProducts = async (): Promise<TrendingProduct[]> => {
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  return [
    { rank: 1, name: 'Wireless Neck Massager', category: 'Health & Wellness', searchVolume: '150K+', profitRange: '₹500-₹800', competition: 'High' },
    { rank: 2, name: 'Portable Blender Juicer', category: 'Kitchen Appliances', searchVolume: '120K+', profitRange: '₹300-₹600', competition: 'Medium' },
    { rank: 3, name: 'Smart Watch T500', category: 'Electronics', searchVolume: '200K+', profitRange: '₹400-₹700', competition: 'High' },
    { rank: 4, name: 'Bluetooth Earbuds', category: 'Audio Accessories', searchVolume: '300K+', profitRange: '₹200-₹500', competition: 'High' },
    { rank: 5, name: 'Air Purifier for Home', category: 'Home Appliances', searchVolume: '80K+', profitRange: '₹1000-₹1500', competition: 'Medium' },
    { rank: 6, name: 'Insulated Water Bottle', category: 'Fitness Accessories', searchVolume: '95K+', profitRange: '₹150-₹300', competition: 'Low' },
  ];
};

export const getBotResponse = async (message: string, image?: File): Promise<ChatMessage> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const lowerCaseMessage = message.toLowerCase();

    if (image) {
        return {
            id: Date.now(), sender: 'bot',
            text: "Based on the image you sent, here are some similar trending products I found:",
            suggestions: [allProducts[2], allProducts[5], allProducts[0]],
            quickReplies: ["Tell me more", "What's trending?", "Under ₹500"]
        };
    }

    if (lowerCaseMessage.includes("gadgets") && lowerCaseMessage.includes("500")) {
        return {
            id: Date.now(), sender: 'bot',
            text: "Great choice! Here are some of the best gadgets you can find under ₹500. They are all highly rated and popular.",
            suggestions: [allProducts[6], allProducts[5]],
            quickReplies: ["Show trending", "Alternatives", "Best Rated"]
        };
    }

    if (lowerCaseMessage.includes("trending")) {
        return {
            id: Date.now(), sender: 'bot',
            text: "Here are some of the hottest products trending in India right now!",
            suggestions: (await getHomepageSections())[0].products,
            quickReplies: ["Best Sellers", "Today's Deals", "Popular in Electronics"]
        };
    }
    
    if (lowerCaseMessage.includes("fashion")) {
        return {
            id: Date.now(), sender: 'bot',
            text: "Here are some top picks from our fashion category.",
            suggestions: [allProducts[7]],
            quickReplies: ["Men's Fashion", "Women's Fashion", "Accessories"]
        };
    }
    
    return {
        id: Date.now(), sender: 'bot',
        text: "I'm sorry, I couldn't find specific results for that. How about checking out some of our popular categories? Or you can ask me about trending products!",
        quickReplies: ["Trending", "Best Gadgets", "Fashion", "Home Needs"]
    };
};