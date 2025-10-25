import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, DollarSign, MapPin, Star, Upload, ArrowLeft, CreditCard, Wallet } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function BookingPage() {
  const { id } = useParams();
  const [selectedDates, setSelectedDates] = useState({ start: '', end: '' });
  const [adCreative, setAdCreative] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('fiat');
  const [isBooking, setIsBooking] = useState(false);
  const { createSession } = usePaymentContext();

  // Mock billboard data - in real app, fetch by ID
  const billboard = {
    id: 1,
    title: 'Times Square Premium Billboard',
    location: 'New York, NY',
    address: '1564 Broadway, New York, NY 10036',
    price: 299,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop',
    size: '48x14 ft',
    views: '2.5M/month',
    description: 'Premium digital billboard in the heart of Times Square. High visibility location with millions of daily impressions from tourists and locals.',
    owner: {
      name: 'NYC Outdoor Media',
      rating: 4.8,
      totalBillboards: 23
    }
  };

  const calculateDays = () => {
    if (!selectedDates.start || !selectedDates.end) return 0;
    const start = new Date(selectedDates.start);
    const end = new Date(selectedDates.end);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const totalCost = calculateDays() * billboard.price;

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAdCreative(file);
    }
  };

  const handleBooking = async () => {
    setIsBooking(true);
    try {
      if (paymentMethod === 'crypto') {
        await createSession();
      } else {
        // Simulate fiat payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
      
      // Show success message
      alert('Booking confirmed! You will receive proof-of-display when your ad goes live.');
    } catch (error) {
      alert('Booking failed. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="pt-8 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link 
          to="/discover"
          className="flex items-center gap-2 text-textMuted hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Discover
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Billboard Details */}
          <div>
            <div className="glass rounded-xl overflow-hidden mb-6">
              <img
                src={billboard.image}
                alt={billboard.title}
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="glass rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-2xl font-bold text-white">{billboard.title}</h1>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-white">{billboard.rating}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-textMuted mb-4">
                <MapPin className="w-4 h-4" />
                <span>{billboard.address}</span>
              </div>

              <p className="text-textMuted mb-6 leading-relaxed">
                {billboard.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-surface rounded-lg p-4">
                  <div className="text-textMuted text-sm mb-1">Size</div>
                  <div className="text-white font-semibold">{billboard.size}</div>
                </div>
                <div className="bg-surface rounded-lg p-4">
                  <div className="text-textMuted text-sm mb-1">Monthly Views</div>
                  <div className="text-white font-semibold">{billboard.views}</div>
                </div>
                <div className="bg-surface rounded-lg p-4">
                  <div className="text-textMuted text-sm mb-1">Daily Rate</div>
                  <div className="text-green-400 font-semibold">${billboard.price}</div>
                </div>
                <div className="bg-surface rounded-lg p-4">
                  <div className="text-textMuted text-sm mb-1">Owner Rating</div>
                  <div className="text-white font-semibold">{billboard.owner.rating}/5</div>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="text-white font-semibold mb-2">Billboard Owner</h3>
                <div className="flex items-center justify-between">
                  <span className="text-textMuted">{billboard.owner.name}</span>
                  <span className="text-sm text-textMuted">{billboard.owner.totalBillboards} billboards</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Book This Billboard</h2>

            {/* Date Selection */}
            <div className="mb-6">
              <label className="block text-white font-medium mb-3">
                <Calendar className="w-4 h-4 inline mr-2" />
                Campaign Dates
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-textMuted text-sm mb-2">Start Date</label>
                  <input
                    type="date"
                    value={selectedDates.start}
                    onChange={(e) => setSelectedDates({ ...selectedDates, start: e.target.value })}
                    className="w-full px-3 py-2 bg-surface rounded-lg border border-border text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-textMuted text-sm mb-2">End Date</label>
                  <input
                    type="date"
                    value={selectedDates.end}
                    onChange={(e) => setSelectedDates({ ...selectedDates, end: e.target.value })}
                    className="w-full px-3 py-2 bg-surface rounded-lg border border-border text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Ad Creative Upload */}
            <div className="mb-6">
              <label className="block text-white font-medium mb-3">
                <Upload className="w-4 h-4 inline mr-2" />
                Upload Ad Creative
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  {adCreative ? (
                    <div className="text-white">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-green-400" />
                      <p>{adCreative.name}</p>
                      <p className="text-textMuted text-sm">Click to change</p>
                    </div>
                  ) : (
                    <div className="text-textMuted">
                      <Upload className="w-8 h-8 mx-auto mb-2" />
                      <p>Click to upload your ad creative</p>
                      <p className="text-sm">Supports images and videos</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mb-6">
              <label className="block text-white font-medium mb-3">Payment Method</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setPaymentMethod('fiat')}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                    paymentMethod === 'fiat'
                      ? 'border-primary bg-primary/10 text-white'
                      : 'border-border text-textMuted hover:border-textMuted'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  Credit Card
                </button>
                <button
                  onClick={() => setPaymentMethod('crypto')}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                    paymentMethod === 'crypto'
                      ? 'border-primary bg-primary/10 text-white'
                      : 'border-border text-textMuted hover:border-textMuted'
                  }`}
                >
                  <Wallet className="w-4 h-4" />
                  Crypto (X402)
                </button>
              </div>
            </div>

            {/* Cost Summary */}
            <div className="bg-surface rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-textMuted">Campaign Duration</span>
                <span className="text-white">{calculateDays()} days</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-textMuted">Daily Rate</span>
                <span className="text-white">${billboard.price}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-textMuted">Platform Fee (15%)</span>
                <span className="text-white">${Math.round(totalCost * 0.15)}</span>
              </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold">Total Cost</span>
                  <span className="text-white font-bold text-lg">
                    ${Math.round(totalCost * 1.15)}
                  </span>
                </div>
              </div>
            </div>

            {/* Book Button */}
            <button
              onClick={handleBooking}
              disabled={!selectedDates.start || !selectedDates.end || !adCreative || isBooking}
              className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isBooking ? 'Processing...' : `Book for $${Math.round(totalCost * 1.15)}`}
            </button>

            <p className="text-textMuted text-sm text-center mt-4">
              You'll receive proof-of-display verification when your ad goes live
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}