import React, { useState } from 'react';
import { BarChart3, DollarSign, MapPin, Eye, Calendar, Upload, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Spent', value: '$2,847', icon: DollarSign, color: 'text-green-400' },
    { label: 'Active Campaigns', value: '3', icon: Eye, color: 'text-blue-400' },
    { label: 'Billboards Owned', value: '2', icon: MapPin, color: 'text-purple-400' },
    { label: 'Total Earnings', value: '$1,293', icon: BarChart3, color: 'text-cyan-400' }
  ];

  const activeCampaigns = [
    {
      id: 1,
      billboard: 'Times Square Premium',
      location: 'New York, NY',
      startDate: '2024-01-15',
      endDate: '2024-01-22',
      spent: 299,
      status: 'live',
      proofSubmitted: true
    },
    {
      id: 2,
      billboard: 'Sunset Strip Digital',
      location: 'Los Angeles, CA',
      startDate: '2024-01-20',
      endDate: '2024-01-27',
      spent: 199,
      status: 'pending',
      proofSubmitted: false
    }
  ];

  const ownedBillboards = [
    {
      id: 1,
      title: 'Downtown Digital Billboard',
      location: 'Chicago, IL',
      price: 149,
      monthlyEarnings: 892,
      totalBookings: 18,
      rating: 4.8,
      status: 'active'
    },
    {
      id: 2,
      title: 'Highway Billboard',
      location: 'Miami, FL',
      price: 89,
      monthlyEarnings: 401,
      totalBookings: 12,
      rating: 4.6,
      status: 'booked'
    }
  ];

  const proofRequests = [
    {
      id: 1,
      campaign: 'Tech Product Launch',
      billboard: 'Downtown Digital Billboard',
      startDate: '2024-01-15',
      daysRemaining: 2,
      urgent: true
    }
  ];

  const getStatusBadge = (status) => {
    const styles = {
      live: 'bg-green-500/20 text-green-400 border-green-500/30',
      pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      completed: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
      active: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      booked: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Dashboard
          </h1>
          <p className="text-textMuted">
            Manage your billboard campaigns and listings
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                <span className={`text-2xl font-bold ${stat.color}`}>
                  {stat.value}
                </span>
              </div>
              <div className="text-textMuted text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="glass rounded-xl mb-8">
          <div className="flex border-b border-border">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'campaigns', label: 'My Campaigns' },
              { id: 'billboards', label: 'My Billboards' },
              { id: 'proofs', label: 'Proof Requests' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium transition-all ${
                  activeTab === tab.id
                    ? 'text-white border-b-2 border-primary'
                    : 'text-textMuted hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-surface rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <div>
                        <div className="text-white text-sm">Payment received from Tech Corp campaign</div>
                        <div className="text-textMuted text-xs">2 hours ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-surface rounded-lg">
                      <Upload className="w-5 h-5 text-blue-400" />
                      <div>
                        <div className="text-white text-sm">Proof of display submitted for Downtown Billboard</div>
                        <div className="text-textMuted text-xs">5 hours ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-surface rounded-lg">
                      <Calendar className="w-5 h-5 text-purple-400" />
                      <div>
                        <div className="text-white text-sm">New booking confirmed for Highway Billboard</div>
                        <div className="text-textMuted text-xs">1 day ago</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Campaigns Tab */}
            {activeTab === 'campaigns' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Active Campaigns</h3>
                <div className="space-y-4">
                  {activeCampaigns.map((campaign) => (
                    <div key={campaign.id} className="bg-surface rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-white font-medium">{campaign.billboard}</h4>
                        {getStatusBadge(campaign.status)}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="text-textMuted">Location</div>
                          <div className="text-white">{campaign.location}</div>
                        </div>
                        <div>
                          <div className="text-textMuted">Duration</div>
                          <div className="text-white">{campaign.startDate} - {campaign.endDate}</div>
                        </div>
                        <div>
                          <div className="text-textMuted">Spent</div>
                          <div className="text-white">${campaign.spent}</div>
                        </div>
                        <div>
                          <div className="text-textMuted">Proof Status</div>
                          <div className="flex items-center gap-1">
                            {campaign.proofSubmitted ? (
                              <>
                                <CheckCircle className="w-4 h-4 text-green-400" />
                                <span className="text-green-400">Verified</span>
                              </>
                            ) : (
                              <>
                                <Clock className="w-4 h-4 text-yellow-400" />
                                <span className="text-yellow-400">Pending</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Billboards Tab */}
            {activeTab === 'billboards' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">My Billboards</h3>
                  <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300">
                    Add New Billboard
                  </button>
                </div>
                <div className="space-y-4">
                  {ownedBillboards.map((billboard) => (
                    <div key={billboard.id} className="bg-surface rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-white font-medium">{billboard.title}</h4>
                        {getStatusBadge(billboard.status)}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                        <div>
                          <div className="text-textMuted">Location</div>
                          <div className="text-white">{billboard.location}</div>
                        </div>
                        <div>
                          <div className="text-textMuted">Daily Rate</div>
                          <div className="text-white">${billboard.price}</div>
                        </div>
                        <div>
                          <div className="text-textMuted">Monthly Earnings</div>
                          <div className="text-green-400">${billboard.monthlyEarnings}</div>
                        </div>
                        <div>
                          <div className="text-textMuted">Total Bookings</div>
                          <div className="text-white">{billboard.totalBookings}</div>
                        </div>
                        <div>
                          <div className="text-textMuted">Rating</div>
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-400">★</span>
                            <span className="text-white">{billboard.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Proof Requests Tab */}
            {activeTab === 'proofs' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Proof of Display Requests</h3>
                <div className="space-y-4">
                  {proofRequests.map((request) => (
                    <div key={request.id} className="bg-surface rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-white font-medium">{request.campaign}</h4>
                        {request.urgent && (
                          <div className="flex items-center gap-1 text-red-400">
                            <AlertTriangle className="w-4 h-4" />
                            <span className="text-sm">Urgent</span>
                          </div>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <div className="text-textMuted">Billboard</div>
                          <div className="text-white">{request.billboard}</div>
                        </div>
                        <div>
                          <div className="text-textMuted">Start Date</div>
                          <div className="text-white">{request.startDate}</div>
                        </div>
                        <div>
                          <div className="text-textMuted">Days Remaining</div>
                          <div className="text-yellow-400">{request.daysRemaining} days</div>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300">
                        Submit Proof
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}