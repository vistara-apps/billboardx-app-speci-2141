import React, { useState } from 'react';
import { Upload, MapPin, DollarSign, Ruler, Calendar, ArrowRight } from 'lucide-react';

export default function ListBillboardPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    address: '',
    coordinates: { lat: '', lng: '' },
    width: '',
    height: '',
    pricePerDay: '',
    description: '',
    photos: [],
    availability: 'available'
  });

  const steps = [
    { number: 1, title: 'Basic Info', description: 'Billboard details and location' },
    { number: 2, title: 'Photos', description: 'Upload billboard photos' },
    { number: 3, title: 'Pricing', description: 'Set your daily rate' },
    { number: 4, title: 'Review', description: 'Review and publish' }
  ];

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, photos: files });
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Simulate billboard listing submission
    alert('Billboard listed successfully! It will go live immediately.');
  };

  return (
    <div className="pt-8 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            List Your <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Billboard</span>
          </h1>
          <p className="text-textMuted text-lg max-w-2xl mx-auto">
            Start earning in 5 minutes. No contracts, no middlemen, no waiting for approval.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="glass rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    currentStep >= step.number
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                      : 'bg-surface text-textMuted'
                  }`}>
                    {step.number}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <div className={`font-medium ${
                      currentStep >= step.number ? 'text-white' : 'text-textMuted'
                    }`}>
                      {step.title}
                    </div>
                    <div className="text-textMuted text-sm">{step.description}</div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-px mx-4 ${
                    currentStep > step.number ? 'bg-primary' : 'bg-border'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="glass rounded-xl p-8">
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-6">Basic Information</h2>
              
              <div>
                <label className="block text-white font-medium mb-2">Billboard Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., Downtown Digital Billboard"
                  className="w-full px-4 py-3 bg-surface rounded-lg border border-border text-white placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Address
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter billboard address"
                  className="w-full px-4 py-3 bg-surface rounded-lg border border-border text-white placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-medium mb-2">
                    <Ruler className="w-4 h-4 inline mr-2" />
                    Width (feet)
                  </label>
                  <input
                    type="number"
                    value={formData.width}
                    onChange={(e) => handleInputChange('width', e.target.value)}
                    placeholder="48"
                    className="w-full px-4 py-3 bg-surface rounded-lg border border-border text-white placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Height (feet)</label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={(e) => handleInputChange('height', e.target.value)}
                    placeholder="14"
                    className="w-full px-4 py-3 bg-surface rounded-lg border border-border text-white placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe your billboard location, visibility, and audience"
                  rows={4}
                  className="w-full px-4 py-3 bg-surface rounded-lg border border-border text-white placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          )}

          {/* Step 2: Photos */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-6">Upload Photos</h2>
              
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="photo-upload"
                />
                <label htmlFor="photo-upload" className="cursor-pointer">
                  {formData.photos.length > 0 ? (
                    <div className="text-white">
                      <Upload className="w-12 h-12 mx-auto mb-4 text-green-400" />
                      <p className="text-lg">{formData.photos.length} photo(s) uploaded</p>
                      <p className="text-textMuted">Click to add more photos</p>
                    </div>
                  ) : (
                    <div className="text-textMuted">
                      <Upload className="w-12 h-12 mx-auto mb-4" />
                      <p className="text-lg">Click to upload billboard photos</p>
                      <p>Upload clear photos showing your billboard from different angles</p>
                    </div>
                  )}
                </label>
              </div>

              <div className="bg-surface rounded-lg p-4">
                <h3 className="text-white font-medium mb-2">Photo Tips</h3>
                <ul className="text-textMuted text-sm space-y-1">
                  <li>• Include photos from street level showing visibility</li>
                  <li>• Take photos during day and night if it's illuminated</li>
                  <li>• Show the surrounding area and landmarks</li>
                  <li>• Ensure photos are high quality and well-lit</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 3: Pricing */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-6">Set Your Price</h2>
              
              <div>
                <label className="block text-white font-medium mb-2">
                  <DollarSign className="w-4 h-4 inline mr-2" />
                  Daily Rate (USD)
                </label>
                <input
                  type="number"
                  value={formData.pricePerDay}
                  onChange={(e) => handleInputChange('pricePerDay', e.target.value)}
                  placeholder="299"
                  className="w-full px-4 py-3 bg-surface rounded-lg border border-border text-white placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary text-lg"
                />
                <p className="text-textMuted text-sm mt-2">
                  AI suggests $150-250/day based on your location and size
                </p>
              </div>

              <div className="bg-surface rounded-lg p-4">
                <h3 className="text-white font-medium mb-3">Pricing Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-textMuted">Your earnings (80%)</span>
                    <span className="text-white">${Math.round(formData.pricePerDay * 0.8) || 0}/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Platform fee (15%)</span>
                    <span className="text-white">${Math.round(formData.pricePerDay * 0.15) || 0}/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Validator reward (5%)</span>
                    <span className="text-white">${Math.round(formData.pricePerDay * 0.05) || 0}/day</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Availability
                </label>
                <select
                  value={formData.availability}
                  onChange={(e) => handleInputChange('availability', e.target.value)}
                  className="w-full px-4 py-3 bg-surface rounded-lg border border-border text-white focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="available">Available Now</option>
                  <option value="next-week">Available Next Week</option>
                  <option value="next-month">Available Next Month</option>
                  <option value="seasonal">Seasonal Availability</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-6">Review Your Listing</h2>
              
              <div className="bg-surface rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">{formData.title}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-textMuted text-sm">Location</div>
                    <div className="text-white">{formData.address}</div>
                  </div>
                  <div>
                    <div className="text-textMuted text-sm">Size</div>
                    <div className="text-white">{formData.width}x{formData.height} ft</div>
                  </div>
                  <div>
                    <div className="text-textMuted text-sm">Daily Rate</div>
                    <div className="text-green-400 font-semibold">${formData.pricePerDay}</div>
                  </div>
                  <div>
                    <div className="text-textMuted text-sm">Your Daily Earnings</div>
                    <div className="text-green-400 font-semibold">${Math.round(formData.pricePerDay * 0.8)}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-textMuted text-sm mb-1">Description</div>
                  <div className="text-white">{formData.description}</div>
                </div>

                <div>
                  <div className="text-textMuted text-sm mb-1">Photos</div>
                  <div className="text-white">{formData.photos.length} photo(s) uploaded</div>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">Ready to Go Live!</h4>
                <p className="text-textMuted text-sm">
                  Your billboard will be listed immediately and available for booking. You'll receive instant payments when advertisers book your billboard.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            {currentStep > 1 && (
              <button
                onClick={handlePrevious}
                className="px-6 py-3 glass glass-hover text-white rounded-lg font-medium"
              >
                Previous
              </button>
            )}
            
            <div className="ml-auto">
              {currentStep < 4 ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                >
                  Publish Billboard
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}