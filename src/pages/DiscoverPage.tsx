import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, MapPin, Star, DollarSign, Calendar, Eye } from 'lucide-react';

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const billboards = [
    {
      id: 1,
      title: 'Times Square Premium Billboard',
      location: 'New York, NY',
      price: 299,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=250&fit=crop',
      size: '48x14 ft',
      views: '2.5M/month',
      availability: 'Available Now'
    },
    {
      id: 2,
      title: 'Sunset Strip Digital Display',
      location: 'Los Angeles, CA',
      price: 199,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1520637836862-4d197d17c13a?w=400&h=250&fit=crop',
      size: '32x10 ft',
      views: '1.8M/month',
      availability: 'Next Week'
    },
    {
      id: 3,
      title: 'Downtown Digital Billboard',
      location: 'Chicago, IL',
      price: 149,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=250&fit=crop',
      size: '24x8 ft',
      views: '900K/month',
      availability: 'Available Now'
    },
    {
      id: 4,
      title: 'Highway Billboard',
      location: 'Miami, FL',
      price: 89,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop',
      size: '20x6 ft',
      views: '500K/month',
      availability: 'Tomorrow'
    },
    {
      id: 5,
      title: 'Tech District LED Wall',
      location: 'San Francisco, CA',
      price: 249,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=250&fit=crop',
      size: '40x12 ft',
      views: '1.2M/month',
      availability: 'Available Now'
    },
    {
      id: 6,
      title: 'Airport Terminal Display',
      location: 'Seattle, WA',
      price: 179,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop',
      size: '28x9 ft',
      views: '800K/month',
      availability: 'Next Month'
    }
  ];

  const filters = [
    { value: 'all', label: 'All Billboards' },
    { value: 'digital', label: 'Digital Only' },
    { value: 'traditional', label: 'Traditional' },
    { value: 'premium', label: 'Premium Locations' },
    { value: 'budget', label: 'Budget Friendly' }
  ];

  const filteredBillboards = billboards.filter(billboard => {
    const matchesSearch = billboard.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         billboard.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'premium') return matchesSearch && billboard.price > 200;
    if (selectedFilter === 'budget') return matchesSearch && billboard.price < 150;
    
    return matchesSearch;
  });

  return (
    <div className="pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Discover <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Billboards</span>
          </h1>
          <p className="text-textMuted text-lg max-w-2xl mx-auto">
            Find the perfect billboard location for your advertising campaign. Browse by location, price, and audience reach.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="glass rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-textMuted absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by location or billboard name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-surface rounded-lg border border-border text-white placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div className="flex items-center gap-4">
              <Filter className="w-5 h-5 text-textMuted" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-3 bg-surface rounded-lg border border-border text-white focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {filters.map(filter => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-textMuted">
            Found {filteredBillboards.length} billboard{filteredBillboards.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Billboard Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBillboards.map((billboard) => (
            <div key={billboard.id} className="glass glass-hover rounded-xl overflow-hidden">
              <div className="relative">
                <img
                  src={billboard.image}
                  alt={billboard.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1 text-sm text-white">
                  {billboard.availability}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white leading-tight">
                    {billboard.title}
                  </h3>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm text-white">{billboard.rating}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 text-textMuted mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{billboard.location}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-xs text-textMuted">Size</div>
                    <div className="text-sm text-white">{billboard.size}</div>
                  </div>
                  <div>
                    <div className="text-xs text-textMuted">Monthly Views</div>
                    <div className="text-sm text-white flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {billboard.views}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4 text-green-400" />
                    <span className="text-lg font-semibold text-white">
                      ${billboard.price}
                    </span>
                    <span className="text-sm text-textMuted">/day</span>
                  </div>
                  
                  <Link
                    to={`/booking/${billboard.id}`}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map View Toggle */}
        <div className="text-center mt-12">
          <button className="px-6 py-3 glass glass-hover text-white rounded-lg font-medium flex items-center gap-2 mx-auto">
            <MapPin className="w-5 h-5" />
            View on Map
          </button>
        </div>
      </div>
    </div>
  );
}