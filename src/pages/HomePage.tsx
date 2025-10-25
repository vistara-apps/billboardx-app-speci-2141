import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, DollarSign, Shield, Zap, Star, TrendingUp } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Zap,
      title: 'Instant Payments',
      description: 'Get paid instantly when someone books your billboard with X402 protocol'
    },
    {
      icon: Shield,
      title: 'Proof of Display',
      description: 'Immutable, timestamped proof that your ad ran exactly when and where promised'
    },
    {
      icon: DollarSign,
      title: 'Fiat-to-Crypto Gateway',
      description: 'Book billboard ads with your credit card - no crypto knowledge required'
    },
    {
      icon: MapPin,
      title: 'Location-Based Discovery',
      description: 'Find billboards in your target areas with interactive map search'
    }
  ];

  const stats = [
    { label: 'Billboards Listed', value: '2,847' },
    { label: 'Total Bookings', value: '15,392' },
    { label: 'Average Daily Earnings', value: '$127' },
    { label: 'Proof Verification Rate', value: '99.8%' }
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Rent Physical
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
                Billboards
              </span>
              <br />
              <span className="text-white">with Crypto</span>
            </h1>
            
            <p className="text-xl text-textMuted mb-8 max-w-3xl mx-auto leading-relaxed">
              A web3-native billboard advertising platform that connects advertisers with billboard owners using instant micropayments and on-chain proof-of-display verification.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                to="/discover"
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                Browse Billboards
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link
                to="/list"
                className="px-8 py-4 glass glass-hover text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2"
              >
                List Your Billboard
                <MapPin className="w-5 h-5" />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
              {stats.map((stat, index) => (
                <div key={index} className="glass rounded-xl p-6 text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-textMuted text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Billboard Preview */}
        <div className="relative max-w-4xl mx-auto px-4">
          <div className="glass rounded-2xl p-8 animate-float">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl h-64 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-blue-400/20 animate-gradient"></div>
              <div className="relative text-center text-white">
                <h3 className="text-2xl font-bold mb-2">Your Ad Here</h3>
                <p className="text-purple-200">Times Square Billboard</p>
                <div className="mt-4 flex items-center justify-center gap-2 text-sm">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>4.9 Rating</span>
                  <span>•</span>
                  <span>$299/day</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose BillboardX?
            </h2>
            <p className="text-textMuted text-lg max-w-2xl mx-auto">
              Experience the future of billboard advertising with blockchain technology, instant payments, and verifiable proof-of-display.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="glass glass-hover rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-textMuted text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Discover Billboards
              </h3>
              <p className="text-textMuted">
                Browse available billboards on our interactive map, filter by location, price, and size.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Book & Pay Instantly
              </h3>
              <p className="text-textMuted">
                Select your dates, upload your ad creative, and pay with credit card or crypto using X402 protocol.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Get Verified Proof
              </h3>
              <p className="text-textMuted">
                Receive timestamped photos when your ad goes live, with immutable on-chain verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass rounded-2xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-textMuted text-lg mb-8">
              Join thousands of advertisers and billboard owners using BillboardX for transparent, instant advertising.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/discover"
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                Start Advertising
                <TrendingUp className="w-5 h-5" />
              </Link>
              
              <Link
                to="/list"
                className="px-8 py-4 border border-white/20 text-white rounded-xl font-semibold text-lg hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Earn with Your Billboard
                <DollarSign className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}