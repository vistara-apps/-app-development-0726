import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, ShoppingBag, DollarSign, Star, Eye, Zap } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 1247,
    activeRecommendations: 89,
    conversionRate: 23.5,
    revenue: 45280,
    avgRating: 4.8,
    impressions: 15672
  });

  const [recentActivity] = useState([
    { id: 1, user: 'Alice Chen', action: 'Scanned QR', product: 'Wireless Headphones', time: '2 min ago' },
    { id: 2, user: 'Bob Smith', action: 'Purchased', product: 'Smart Watch', time: '5 min ago' },
    { id: 3, user: 'Carol Davis', action: 'Viewed Offer', product: 'Bluetooth Speaker', time: '8 min ago' },
    { id: 4, user: 'David Wilson', action: 'AI Recommendation', product: 'Phone Case', time: '12 min ago' },
  ]);

  const [chartData] = useState([
    { name: 'Mon', value: 120 },
    { name: 'Tue', value: 180 },
    { name: 'Wed', value: 160 },
    { name: 'Thu', value: 220 },
    { name: 'Fri', value: 280 },
    { name: 'Sat', value: 350 },
    { name: 'Sun', value: 290 },
  ]);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="gradient-bg rounded-xl p-6 glass-effect">
        <h2 className="text-3xl font-bold mb-2">Welcome to RetailRune</h2>
        <p className="text-text-secondary text-lg">
          Your AI-powered retail analytics dashboard. Track customer engagement and boost sales with personalized experiences.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          change="+12%"
          icon={Users}
          color="from-blue-500 to-purple-600"
        />
        <StatCard
          title="Active Recommendations"
          value={stats.activeRecommendations}
          change="+8%"
          icon={Star}
          color="from-yellow-500 to-orange-600"
        />
        <StatCard
          title="Conversion Rate"
          value={`${stats.conversionRate}%`}
          change="+2.3%"
          icon={TrendingUp}
          color="from-green-500 to-teal-600"
        />
        <StatCard
          title="Revenue"
          value={`$${stats.revenue.toLocaleString()}`}
          change="+18%"
          icon={DollarSign}
          color="from-emerald-500 to-green-600"
        />
        <StatCard
          title="Avg Rating"
          value={stats.avgRating}
          change="+0.2"
          icon={Star}
          color="from-pink-500 to-rose-600"
        />
        <StatCard
          title="Impressions"
          value={stats.impressions.toLocaleString()}
          change="+25%"
          icon={Eye}
          color="from-purple-500 to-indigo-600"
        />
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Performance Chart */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-surface/50">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <BarChart className="w-5 h-5 mr-2 text-accent" />
            Weekly Performance
          </h3>
          <div className="space-y-3">
            {chartData.map((day, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-text-secondary w-10">{day.name}</span>
                <div className="flex-1 mx-4 bg-surface rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-700"
                    style={{ width: `${(day.value / 350) * 100}%` }}
                  />
                </div>
                <span className="text-text-primary font-medium w-12 text-right">{day.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-surface/50">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-accent" />
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 p-3 bg-surface/30 rounded-lg">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <div className="flex-1">
                  <p className="text-text-primary font-medium">{activity.user}</p>
                  <p className="text-text-secondary text-sm">
                    {activity.action}: {activity.product}
                  </p>
                </div>
                <span className="text-text-secondary text-xs">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-surface/50">
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickActionButton
            title="Create Campaign"
            description="Launch new recommendation campaign"
            icon={Star}
            onClick={() => console.log('Create campaign')}
          />
          <QuickActionButton
            title="View Analytics"
            description="Detailed performance metrics"
            icon={TrendingUp}
            onClick={() => console.log('View analytics')}
          />
          <QuickActionButton
            title="Manage Products"
            description="Update product catalog"
            icon={ShoppingBag}
            onClick={() => console.log('Manage products')}
          />
          <QuickActionButton
            title="Send Offers"
            description="Create personalized offers"
            icon={DollarSign}
            onClick={() => console.log('Send offers')}
          />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, change, icon: Icon, color }) => (
  <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-surface/50 hover:bg-surface/70 transition-all duration-300 group">
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 bg-gradient-to-r ${color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <span className="text-green-400 text-sm font-medium">{change}</span>
    </div>
    <h3 className="text-text-secondary text-sm mb-1">{title}</h3>
    <p className="text-2xl font-bold text-text-primary">{value}</p>
  </div>
);

const QuickActionButton = ({ title, description, icon: Icon, onClick }) => (
  <button
    onClick={onClick}
    className="p-4 bg-surface/30 rounded-lg border border-surface/50 hover:bg-surface/50 hover:border-primary/50 transition-all duration-300 text-left group"
  >
    <Icon className="w-8 h-8 text-accent mb-2 group-hover:scale-110 transition-transform" />
    <h4 className="font-medium text-text-primary mb-1">{title}</h4>
    <p className="text-sm text-text-secondary">{description}</p>
  </button>
);

const BarChart = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 9l4 4l4-4" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export default Dashboard;