import React, { useState } from 'react';
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";

const Quote = () => {
  const { toast } = useToast();

  const [quoteData, setQuoteData] = useState({
    clientName: '',
    email: '',
    projectLocation: '',
    quoteDate: new Date().toLocaleDateString(),
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    projectTitle: '',
    services: [
      { name: 'Kitchen Renovation (Eco-friendly materials)', price: 0 },
      { name: 'Bathroom Renovation (Water-saving fixtures)', price: 0 },
      { name: 'Living Room Makeover (Sustainable flooring)', price: 0 },
      { name: 'Rainwater Harvesting System', price: 0 },
    ]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const totalAmount = quoteData.services.reduce((sum, service) => sum + service.price, 0);

  const formatPrice = (price) => {
    return `R ${price.toLocaleString()}`;
  };

  const validateForm = () => {
    const errors = [];

    if (!quoteData.clientName.trim()) {
      errors.push('Client name is required');
    }

    if (!quoteData.email.trim()) {
      errors.push('Email address is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quoteData.email)) {
      errors.push('Please enter a valid email address');
    }

    if (!quoteData.projectLocation.trim()) {
      errors.push('Project location is required');
    }

    if (!quoteData.projectTitle.trim()) {
      errors.push('Project title is required');
    }

    const validServices = quoteData.services.filter(service =>
      service.name.trim() && service.price > 0
    );

    if (validServices.length === 0) {
      errors.push('At least one service with a price is required');
    }

    return errors;
  };

  const handleSubmitQuote = async () => {
    const SERVICE_ID = "service_113fdxb";
    const TEMPLATE_ID = "template_u75dd7j";
    const PUBLIC_KEY = "jm2xMBhwTlmrlcVTz";

    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      toast({
        title: "Form Incomplete",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('');

    const totalAmount = quoteData.services.reduce((sum, service) => sum + service.price, 0);

    const formattedServices = quoteData.services
      .filter(service => service.name && service.price > 0)
      .map(service => `${service.name}: R${service.price.toFixed(2)}`)
      .join('\n');

    const emailPayload = {
      client_name: quoteData.clientName,
      email: quoteData.email,
      project_location: quoteData.projectLocation,
      quote_date: quoteData.quoteDate,
      valid_until: quoteData.validUntil,
      project_title: quoteData.projectTitle,
      services: formattedServices,
      total_amount: `R ${totalAmount.toLocaleString()}`,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, emailPayload, PUBLIC_KEY);

      setSubmitStatus('success');
      toast({
        title: "Quote submitted",
        description: "We will contact you within 24 hours.",
        variant: "default",
      });

      setQuoteData({
        clientName: '',
        email: '',
        projectLocation: '',
        quoteDate: new Date().toLocaleDateString(),
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        projectTitle: '',
        services: [
          { name: 'Kitchen Renovation (Eco-friendly materials)', price: 0 },
          { name: 'Bathroom Renovation (Water-saving fixtures)', price: 0 },
          { name: 'Living Room Makeover (Sustainable flooring)', price: 0 },
          { name: 'Rainwater Harvesting System', price: 0 },
        ]
      });

    } catch (error) {
      console.error('EmailJS quote submission error:', error);
      setSubmitStatus('error');
      toast({
        title: "Submission failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateService = (index, field, value) => {
    const updatedServices = [...quoteData.services];
    if (field === 'price') {
      updatedServices[index] = { ...updatedServices[index], [field]: parseFloat(value) || 0 };
    } else {
      updatedServices[index] = { ...updatedServices[index], [field]: value };
    }
    setQuoteData({ ...quoteData, services: updatedServices });
  };

  const addService = () => {
    setQuoteData({
      ...quoteData,
      services: [...quoteData.services, { name: '', price: 0 }]
    });
  };

  const removeService = (index) => {
    if (quoteData.services.length > 1) {
      const updatedServices = quoteData.services.filter((_, i) => i !== index);
      setQuoteData({ ...quoteData, services: updatedServices });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-teal-600 to-green-500 p-6">

      {/* Quote Controls */}
      <div className="max-w-4xl mx-auto mb-6">
        <div className="bg-white rounded-2xl p-6 shadow-xl">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-4 items-center">
              <button
                onClick={() => window.history.back()}
                className="px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-200 flex items-center gap-2"
              >
                <span>←</span>
                Go Back
              </button>
            </div>
            <div className="flex gap-4 items-center">
              <button
                onClick={() => window.print()}
                className="bg-gray-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-200 flex items-center gap-2"
              >
                <span>🖨️</span>
                Print Estimate
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Document */}
      <div id="quote-container" className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-teal-600 to-green-500 text-white py-12 text-center">
          <div className="w-16 h-16 bg-white rounded-xl mx-auto mb-6 flex items-center justify-center text-2xl font-bold text-blue-600">
            🏡
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Umbono Eco-Developments</h1>
          <p className="text-lg opacity-90">Sustainable Construction & Community Empowerment</p>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-10">Project Estimate</h2>

          {/* Client Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 p-8 bg-gray-50 rounded-2xl">
            <div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Client Name <span className="text-red-500">*</span>
              </h3>
              <input
                type="text"
                placeholder="Enter your full name"
                value={quoteData.clientName}
                onChange={(e) => setQuoteData({ ...quoteData, clientName: e.target.value })}
                className="w-full text-lg font-medium text-gray-900 border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                required
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Email Address <span className="text-red-500">*</span>
              </h3>
              <input
                type="email"
                placeholder="Enter your email address"
                value={quoteData.email}
                onChange={(e) => setQuoteData({ ...quoteData, email: e.target.value })}
                className="w-full text-lg font-medium text-gray-900 border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                required
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Project Location <span className="text-red-500">*</span>
              </h3>
              <input
                type="text"
                placeholder="Enter project address"
                value={quoteData.projectLocation}
                onChange={(e) => setQuoteData({ ...quoteData, projectLocation: e.target.value })}
                className="w-full text-lg font-medium text-gray-900 border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                required
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Estimate Date</h3>
              <p className="text-lg font-medium text-gray-900 bg-white px-4 py-3 rounded-lg border-2 border-gray-200">{quoteData.quoteDate}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Valid Until</h3>
              <p className="text-lg font-medium text-gray-900 bg-white px-4 py-3 rounded-lg border-2 border-gray-200">{quoteData.validUntil}</p>
            </div>
          </div>

          {/* Project Details */}
          <div className="mb-10">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Project Title <span className="text-red-500">*</span>
              </h3>
              <input
                type="text"
                placeholder="Enter your project title (e.g., Complete Home Renovation)"
                value={quoteData.projectTitle}
                onChange={(e) => setQuoteData({ ...quoteData, projectTitle: e.target.value })}
                className="w-full text-xl font-semibold text-gray-800 border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                required
              />
            </div>

            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Services & Your Estimates</h3>
              <button
                type="button"
                onClick={addService}
                className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-200 text-sm"
              >
                + Add Service
              </button>
            </div>

            <div className="space-y-4">
              {quoteData.services.map((service, index) => (
                <div key={index} className="p-6 bg-gray-50 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-center gap-4 mb-3">
                    <input
                      type="text"
                      placeholder="Enter service description"
                      value={service.name}
                      onChange={(e) => updateService(index, 'name', e.target.value)}
                      className="flex-1 text-gray-800 font-semibold bg-white border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    />
                    {quoteData.services.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeService(index)}
                        className="text-red-500 hover:text-red-700 font-bold text-xl px-2"
                        title="Remove service"
                      >
                        ×
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600 font-medium">Your Estimate:</span>
                    <span className="text-lg font-bold text-gray-700">R</span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0"
                      value={service.price || ''}
                      onChange={(e) => updateService(index, 'price', e.target.value)}
                      className="text-green-600 font-bold text-lg bg-white border-2 border-gray-300 rounded-lg px-4 py-2 w-40 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total Section */}
          <div className="bg-gradient-to-r from-blue-600 via-teal-600 to-green-500 text-white p-8 rounded-2xl text-center mb-8">
            <div className="text-xl mb-3 opacity-90">Total Estimated Investment</div>
            <div className="text-4xl md:text-5xl font-bold">{formatPrice(totalAmount)}</div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 p-6 rounded-2xl mb-8 border-l-4 border-blue-500">
            <h3 className="text-lg font-bold text-blue-800 mb-3">How to use this estimator:</h3>
            <ul className="space-y-2 text-blue-700">
              <li className="flex items-start">
                <span className="text-blue-500 font-bold mr-3 mt-1">1.</span>
                <span>Fill in your personal details and project information</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 font-bold mr-3 mt-1">2.</span>
                <span>Add or modify services you're interested in</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 font-bold mr-3 mt-1">3.</span>
                <span>Enter your budget estimates for each service</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 font-bold mr-3 mt-1">4.</span>
                <span>Submit your estimate for a detailed consultation</span>
              </li>
            </ul>
          </div>

          {/* Terms & Conditions */}
          <div className="bg-gray-50 p-8 rounded-2xl mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Our Commitment</h3>
            <ul className="space-y-3 text-gray-600">
              {[
                'Free detailed consultation based on your estimates',
                'All materials sourced sustainably with eco-certifications',
                'Transparent pricing with no hidden costs',
                '2-year warranty on all workmanship',
                'Daily progress updates and clear communication',
                'Community empowerment through local supplier partnerships'
              ].map((term, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 font-bold mr-3 mt-1">•</span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Submit Estimate Button */}
          <div className="text-center mb-8">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleSubmitQuote}
              className={`px-12 py-4 rounded-full text-lg font-semibold transition-all duration-200 transform hover:-translate-y-1 ${isSubmitting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 via-teal-600 to-green-500 hover:shadow-lg'
                } text-white`}
            >
              {isSubmitting ? 'Submitting...' : 'Submit My Estimate'}
            </button>

            {submitStatus === 'success' && (
              <p className="text-green-600 font-semibold mt-4">✓ Quote submitted successfully!</p>
            )}

            {submitStatus === 'error' && (
              <p className="text-red-600 font-semibold mt-4">✗ Submission failed. Please try again.</p>
            )}
          </div>

          {/* Footer */}
          <div className="text-center pt-8 border-t-2 border-gray-200">
            <div className="flex flex-wrap justify-center gap-8 mb-5 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center text-white text-xs">@</div>
                <span>info@umbonoeco.co.za</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center text-white text-xs">📞</div>
                <span>+27 00 000 0000</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center text-white text-xs">📍</div>
                <span>Johannesburg South, South Africa</span>
              </div>
            </div>
            <div className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Umbono Eco-Developments. All rights reserved. <br />
              Transform your space with sustainable, professional construction.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;
