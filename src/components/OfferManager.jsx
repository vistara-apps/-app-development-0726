import React, { useState } from 'react';
import { Gift, Send, Clock, CheckCircle, X, Plus, Target } from 'lucide-react';

const OfferManager = () => {
  const [offers, setOffers] = useState([
    {
      id: 1,
      title: '20% Off Wireless Headphones',
      description: 'Special discount for audio enthusiasts',
      discount: 20,
      type: 'percentage',
      validUntil: '2024-02-15',
      status: 'active',
      targetCustomer: 'Sarah Johnson',
      sent: true,
      redeemed: false
    },
    {
      id: 2,
      title: '$50 Off Smart Watch',
      description: 'Perfect for your fitness goals',
      discount: 50,
      type: 'fixed',
      validUntil: '2024-02-20',
      status: 'active',
      targetCustomer: 'Mike Chen',
      sent: true,
      redeemed: true
    },
    {
      id: 3,
      title: 'Free Shipping on Accessories',
      description: 'Complete your look with free delivery',
      discount: 0,
      type: 'shipping',
      validUntil: '2024-02-10',
      status: 'expired',
      targetCustomer: 'Emma Davis',
      sent: true,
      redeemed: false
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newOffer, setNewOffer] = useState({
    title: '',
    description: '',
    discount: '',
    type: 'percentage',
    validUntil: '',
    targetCustomer: ''
  });

  const createOffer = () => {
    const offer = {
      id: offers.length + 1,
      ...newOffer,
      status: 'draft',
      sent: false,
      redeemed: false
    };
    setOffers([offer, ...offers]);
    setNewOffer({
      title: '',
      description: '',
      discount: '',
      type: 'percentage',
      validUntil: '',
      targetCustomer: ''
    });
    setShowCreateForm(false);
  };

  const sendOffer = (offerId) => {
    setOffers(offers.map(offer => 
      offer.id === offerId 
        ? { ...offer, status: 'active', sent: true }
        : offer
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400';
      case 'draft': return 'text-yellow-400';
      case 'expired': return 'text-red-400';
      default: return 'text-text-secondary';
    }
  };

  const getStatusIcon = (offer) => {
    if (offer.redeemed) return <CheckCircle className="w-4 h-4 text-green-400" />;
    if (offer.sent) return <Send className="w-4 h-4 text-blue-400" />;
    return <Clock className="w-4 h-4 text-yellow-400" />;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-2">Offer Manager</h2>
          <p className="text-text-secondary text-lg">
            Create and manage personalized offers for your customers
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Create Offer</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Offers"
          value={offers.length}
          icon={Gift}
          color="from-blue-500 to-purple-600"
        />
        <StatCard
          title="Active Offers"
          value={offers.filter(o => o.status === 'active').length}
          icon={Target}
          color="from-green-500 to-teal-600"
        />
        <StatCard
          title="Sent Today"
          value={offers.filter(o => o.sent).length}
          icon={Send}
          color="from-yellow-500 to-orange-600"
        />
        <StatCard
          title="Redeemed"
          value={offers.filter(o => o.redeemed).length}
          icon={CheckCircle}
          color="from-emerald-500 to-green-600"
        />
      </div>

      {/* Create Offer Form */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface/90 backdrop-blur-sm rounded-xl p-6 border border-surface/50 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Create New Offer</h3>
              <button
                onClick={() => setShowCreateForm(false)}
                className="p-2 hover:bg-surface/50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={newOffer.title}
                  onChange={(e) => setNewOffer({...newOffer, title: e.target.value})}
                  className="w-full px-3 py-2 bg-surface/50 border border-surface/50 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="Enter offer title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={newOffer.description}
                  onChange={(e) => setNewOffer({...newOffer, description: e.target.value})}
                  className="w-full px-3 py-2 bg-surface/50 border border-surface/50 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="Describe the offer"
                  rows="3"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Type</label>
                  <select
                    value={newOffer.type}
                    onChange={(e) => setNewOffer({...newOffer, type: e.target.value})}
                    className="w-full px-3 py-2 bg-surface/50 border border-surface/50 rounded-lg focus:border-primary focus:outline-none"
                  >
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                    <option value="shipping">Free Shipping</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {newOffer.type === 'percentage' ? 'Percentage' : 'Amount'}
                  </label>
                  <input
                    type="number"
                    value={newOffer.discount}
                    onChange={(e) => setNewOffer({...newOffer, discount: e.target.value})}
                    className="w-full px-3 py-2 bg-surface/50 border border-surface/50 rounded-lg focus:border-primary focus:outline-none"
                    placeholder={newOffer.type === 'percentage' ? '20' : '50'}
                    disabled={newOffer.type === 'shipping'}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Valid Until</label>
                <input
                  type="date"
                  value={newOffer.validUntil}
                  onChange={(e) => setNewOffer({...newOffer, validUntil: e.target.value})}
                  className="w-full px-3 py-2 bg-surface/50 border border-surface/50 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Target Customer</label>
                <input
                  type="text"
                  value={newOffer.targetCustomer}
                  onChange={(e) => setNewOffer({...newOffer, targetCustomer: e.target.value})}
                  className="w-full px-3 py-2 bg-surface/50 border border-surface/50 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="Customer name or ID"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={createOffer}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                Create Offer
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 bg-surface/50 border border-surface/50 text-text-primary rounded-lg hover:bg-surface/70 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Offers List */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Active Offers</h3>
        
        {offers.length === 0 ? (
          <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-8 border border-surface/50 text-center">
            <Gift className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h4 className="text-lg font-semibold mb-2">No offers yet</h4>
            <p className="text-text-secondary">Create your first personalized offer to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {offers.map((offer) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                onSend={() => sendOffer(offer.id)}
                getStatusColor={getStatusColor}
                getStatusIcon={getStatusIcon}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-4 border border-surface/50">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-text-secondary text-sm">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <div className={`w-10 h-10 bg-gradient-to-r ${color} rounded-lg flex items-center justify-center`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
    </div>
  </div>
);

const OfferCard = ({ offer, onSend, getStatusColor, getStatusIcon }) => (
  <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-surface/50 hover:bg-surface/70 transition-all duration-300">
    <div className="flex items-start justify-between mb-4">
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-2">
          <h4 className="font-semibold">{offer.title}</h4>
          <span className={`text-sm font-medium ${getStatusColor(offer.status)}`}>
            {offer.status.toUpperCase()}
          </span>
          {getStatusIcon(offer)}
        </div>
        <p className="text-text-secondary text-sm mb-2">{offer.description}</p>
        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <span>Target: {offer.targetCustomer}</span>
          <span>Valid until: {offer.validUntil}</span>
        </div>
      </div>
      
      <div className="text-right">
        <div className="text-2xl font-bold text-accent mb-2">
          {offer.type === 'percentage' ? `${offer.discount}%` : 
           offer.type === 'fixed' ? `$${offer.discount}` : 'FREE'}
        </div>
        {offer.status === 'draft' && (
          <button
            onClick={onSend}
            className="px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all duration-300 flex items-center space-x-1"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        )}
      </div>
    </div>
    
    {offer.redeemed && (
      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 flex items-center space-x-2">
        <CheckCircle className="w-4 h-4 text-green-400" />
        <span className="text-green-400 text-sm font-medium">Offer redeemed successfully!</span>
      </div>
    )}
  </div>
);

export default OfferManager;