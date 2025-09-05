import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { QrCode, ShoppingBag, TrendingUp, Users, Zap, Star, Gift, BarChart3 } from 'lucide-react';
import Dashboard from './components/Dashboard';
import QRScanner from './components/QRScanner';
import ProductRecommender from './components/ProductRecommender';
import OfferManager from './components/OfferManager';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isScanning, setIsScanning] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Header */}
      <header className="border-b border-surface/50 bg-surface/30 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold">RetailRune</h1>
              </div>
              <span className="text-sm text-text-secondary hidden sm:inline">
                Personalized Shopping Experiences
              </span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-surface/20 border-b border-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto py-3">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === 'dashboard' 
                  ? 'bg-primary text-white' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('scanner')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === 'scanner' 
                  ? 'bg-primary text-white' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>QR Scanner</span>
            </button>
            <button
              onClick={() => setActiveTab('recommender')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === 'recommender' 
                  ? 'bg-primary text-white' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
              }`}
            >
              <Star className="w-4 h-4" />
              <span>AI Recommender</span>
            </button>
            <button
              onClick={() => setActiveTab('offers')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === 'offers' 
                  ? 'bg-primary text-white' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
              }`}
            >
              <Gift className="w-4 h-4" />
              <span>Offers</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'scanner' && <QRScanner />}
        {activeTab === 'recommender' && <ProductRecommender />}
        {activeTab === 'offers' && <OfferManager />}
      </main>

      {/* Quick Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsScanning(!isScanning)}
          className="w-14 h-14 bg-gradient-to-r from-primary to-accent rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        >
          <QrCode className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
}

export default App;