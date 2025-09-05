import React, { useState } from 'react';
import { Star, ShoppingBag, Heart, Share, Zap, TrendingUp } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ProductRecommender = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const { createSession } = usePaymentContext();
  const [hasPaid, setHasPaid] = useState(false);

  const mockCustomers = [
    { id: 1, name: 'Sarah Johnson', preferences: ['Electronics', 'Audio'], location: 'Electronics Section' },
    { id: 2, name: 'Mike Chen', preferences: ['Sports', 'Fitness'], location: 'Sports Department' },
    { id: 3, name: 'Emma Davis', preferences: ['Fashion', 'Accessories'], location: 'Clothing Section' }
  ];

  const mockProducts = [
    {
      id: 1,
      name: 'Wireless Noise-Cancelling Headphones',
      price: 299.99,
      rating: 4.8,
      category: 'Electronics',
      image: '🎧',
      description: 'Premium wireless headphones with active noise cancellation',
      aiReason: 'Based on your recent audio purchases and preference for high-quality electronics'
    },
    {
      id: 2,
      name: 'Smart Fitness Tracker',
      price: 199.99,
      rating: 4.6,
      category: 'Fitness',
      image: '⌚',
      description: 'Advanced fitness tracking with heart rate monitoring',
      aiReason: 'Perfect for your active lifestyle and health monitoring goals'
    },
    {
      id: 3,
      name: 'Minimalist Leather Wallet',
      price: 89.99,
      rating: 4.9,
      category: 'Accessories',
      image: '👛',
      description: 'Sleek leather wallet with RFID protection',
      aiReason: 'Matches your preference for minimalist, high-quality accessories'
    }
  ];

  const generateRecommendations = async () => {
    if (!selectedCustomer) return;
    
    setIsGenerating(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Filter products based on customer preferences
    const relevantProducts = mockProducts.filter(product => 
      selectedCustomer.preferences.some(pref => 
        product.category.toLowerCase().includes(pref.toLowerCase()) ||
        product.name.toLowerCase().includes(pref.toLowerCase())
      )
    );
    
    setRecommendations(relevantProducts.slice(0, 3));
    setIsGenerating(false);
  };

  const handlePremiumRecommendation = async () => {
    try {
      await createSession();
      setHasPaid(true);
      // Generate premium recommendations
      generateRecommendations();
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">AI Product Recommender</h2>
        <p className="text-text-secondary text-lg">
          Generate personalized product recommendations powered by AI
        </p>
      </div>

      {/* Customer Selection */}
      <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-surface/50">
        <h3 className="text-xl font-semibold mb-4">Select Customer</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockCustomers.map((customer) => (
            <button
              key={customer.id}
              onClick={() => setSelectedCustomer(customer)}
              className={`p-4 rounded-lg border transition-all duration-300 text-left ${
                selectedCustomer?.id === customer.id
                  ? 'border-primary bg-primary/10'
                  : 'border-surface/50 bg-surface/30 hover:bg-surface/50'
              }`}
            >
              <h4 className="font-semibold">{customer.name}</h4>
              <p className="text-text-secondary text-sm mb-2">{customer.location}</p>
              <div className="flex flex-wrap gap-1">
                {customer.preferences.map((pref, index) => (
                  <span key={index} className="px-2 py-1 bg-accent/20 text-accent text-xs rounded">
                    {pref}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Generate Recommendations */}
      <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-surface/50">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">Generate AI Recommendations</h3>
            <p className="text-text-secondary">
              {selectedCustomer 
                ? `Create personalized recommendations for ${selectedCustomer.name}`
                : 'Select a customer to generate recommendations'
              }
            </p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={generateRecommendations}
              disabled={!selectedCustomer || isGenerating}
              className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <Zap className="w-5 h-5" />
              <span>{isGenerating ? 'Generating...' : 'Generate (Free)'}</span>
            </button>
            <button
              onClick={handlePremiumRecommendation}
              disabled={!selectedCustomer || isGenerating}
              className="px-6 py-3 bg-gradient-to-r from-accent to-yellow-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <Star className="w-5 h-5" />
              <span>Premium ($0.001)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {isGenerating && (
        <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-8 border border-surface/50 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-lg font-semibold">AI is analyzing customer data...</span>
          </div>
          <p className="text-text-secondary">Generating personalized recommendations</p>
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-6 animate-slide-up">
          <h3 className="text-2xl font-semibold flex items-center">
            <Star className="w-6 h-6 mr-2 text-accent" />
            Personalized Recommendations
            {hasPaid && (
              <span className="ml-2 px-2 py-1 bg-accent/20 text-accent text-xs rounded">
                PREMIUM
              </span>
            )}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((product) => (
              <ProductCard key={product.id} product={product} isPremium={hasPaid} />
            ))}
          </div>
        </div>
      )}

      {/* How It Works */}
      <div className="bg-surface/30 rounded-lg p-6 border border-surface/50">
        <h4 className="font-semibold mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-accent" />
          How AI Recommendations Work
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-text-secondary">
          <div className="bg-surface/30 rounded-lg p-4">
            <h5 className="font-medium text-text-primary mb-2">1. Data Analysis</h5>
            <p>AI analyzes customer purchase history, preferences, and browsing behavior</p>
          </div>
          <div className="bg-surface/30 rounded-lg p-4">
            <h5 className="font-medium text-text-primary mb-2">2. Pattern Recognition</h5>
            <p>Machine learning identifies patterns and similarities with other customers</p>
          </div>
          <div className="bg-surface/30 rounded-lg p-4">
            <h5 className="font-medium text-text-primary mb-2">3. Personalization</h5>
            <p>Generates tailored product suggestions with explanations and reasoning</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product, isPremium }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-surface/50 hover:bg-surface/70 transition-all duration-300 group">
      {/* Product Image */}
      <div className="text-center mb-4">
        <div className="w-16 h-16 text-4xl mx-auto mb-3 group-hover:scale-110 transition-transform">
          {product.image}
        </div>
        <div className="flex items-center justify-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-400'
              }`}
            />
          ))}
          <span className="text-text-secondary text-sm ml-1">({product.rating})</span>
        </div>
      </div>

      {/* Product Info */}
      <h4 className="font-semibold mb-2 group-hover:text-accent transition-colors">
        {product.name}
      </h4>
      <p className="text-text-secondary text-sm mb-3">{product.description}</p>
      
      {/* AI Reasoning */}
      {isPremium && (
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 mb-4">
          <h5 className="text-accent font-medium text-sm mb-1">AI Insight</h5>
          <p className="text-text-secondary text-xs">{product.aiReason}</p>
        </div>
      )}

      {/* Price and Actions */}
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-accent">${product.price}</span>
        <div className="flex space-x-2">
          <button
            onClick={() => setLiked(!liked)}
            className={`p-2 rounded-lg transition-colors ${
              liked ? 'bg-red-500/20 text-red-400' : 'bg-surface/50 text-text-secondary hover:text-red-400'
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          </button>
          <button className="p-2 rounded-lg bg-surface/50 text-text-secondary hover:text-accent transition-colors">
            <Share className="w-4 h-4" />
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center space-x-1">
            <ShoppingBag className="w-4 h-4" />
            <span>Buy</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductRecommender;