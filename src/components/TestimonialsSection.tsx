import { ArrowLeft, Star, Quote, MapPin } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const navigate = useNavigate();
  const testimonials = [
    {
      id: 1,
      name: "A. Dlamini",
      role: "Happy Homeowner",
      project: "Complete home renovation project",
      location: "Johannesburg South",
      rating: 5,
      testimonial: "Umbono transformed our home with incredible detail and professionalism. Highly recommended! They brought our vision to life with exceptional craftsmanship and eco-conscious practices. The attention to sustainability while maintaining quality was outstanding.",
      avatar: "AD",
      color: "green"
    },
    {
      id: 2,
      name: "N. Mokoena",
      role: "Satisfied Client",
      project: "Waterproofing & tiling project",
      location: "Gauteng",
      rating: 5,
      testimonial: "Reliable, affordable, and eco-conscious. They brought our vision to life with outstanding attention to detail and sustainable practices. The team was professional throughout the entire process.",
      avatar: "NM",
      color: "teal"
    },
    {
      id: 3,
      name: "S. Mbeki",
      role: "Commercial Client",
      project: "Office renovation & green upgrades",
      location: "Sandton",
      rating: 5,
      testimonial: "Umbono delivered an exceptional commercial renovation that exceeded our expectations. Their commitment to sustainability and quality craftsmanship is unmatched. Our employees love the new eco-friendly workspace.",
      avatar: "SM",
      color: "blue"
    },
    {
      id: 4,
      name: "T. Nkomo",
      role: "Property Developer",
      project: "Multi-unit residential complex",
      location: "Pretoria",
      rating: 5,
      testimonial: "Working with Umbono was a game-changer for our development project. Their innovative approach to sustainable construction and community empowerment made this project truly special. Highly professional team.",
      avatar: "TN",
      color: "green"
    },
    {
      id: 5,
      name: "L. Sithole",
      role: "Homeowner",
      project: "Kitchen & bathroom renovation",
      location: "Soweto",
      rating: 5,
      testimonial: "From start to finish, Umbono provided excellent service. They listened to our needs, stayed within budget, and delivered beautiful results using eco-friendly materials. We couldn't be happier with our new space.",
      avatar: "LS",
      color: "teal"
    },
    {
      id: 6,
      name: "M. Van Der Merwe",
      role: "Restaurant Owner",
      project: "Restaurant fit-out & design",
      location: "Cape Town",
      rating: 5,
      testimonial: "Umbono created the perfect atmosphere for our restaurant. Their understanding of sustainable design principles and attention to detail resulted in a space that our customers absolutely love. Outstanding work!",
      avatar: "MV",
      color: "blue"
    }
  ];

  const getAvatarColor = (color) => {
    const colors = {
      green: "bg-green-500 text-white",
      teal: "bg-teal-500 text-white",
      blue: "bg-blue-500 text-white"
    };
    return colors[color] || colors.green;
  };

  const getBorderColor = (color) => {
    const colors = {
      green: "border-l-green-500",
      teal: "border-l-teal-500",
      blue: "border-l-blue-500"
    };
    return colors[color] || colors.green;
  };

  return (
    <div id="testimonials" className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-teal-600 to-green-500 text-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Client Testimonials</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Hear what our satisfied clients have to say about their experience with Umbono Eco-Developments
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-8 border-b">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-teal-600 mb-2">150+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600 mb-2">98%</div>
              <div className="text-gray-600">Would Recommend</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600 mb-2">100%</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Testimonial */}
      <div className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Featured Client Story</h2>
            <p className="text-gray-600">Spotlight on our recent successful project</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className={`bg-white rounded-lg shadow-xl border-l-4 ${getBorderColor(testimonials[activeTestimonial].color)} p-8 relative`}>
              <Quote className="absolute top-4 right-4 w-8 h-8 text-gray-300" />
              
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                  <div className={`w-20 h-20 rounded-full ${getAvatarColor(testimonials[activeTestimonial].color)} flex items-center justify-center text-2xl font-bold shadow-lg`}>
                    {testimonials[activeTestimonial].avatar}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                    "{testimonials[activeTestimonial].testimonial}"
                  </blockquote>
                  
                  <div className="border-t pt-4">
                    <h4 className="font-bold text-lg text-gray-900">{testimonials[activeTestimonial].name}</h4>
                    <p className="text-teal-600 font-medium">{testimonials[activeTestimonial].role}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span>{testimonials[activeTestimonial].project}</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{testimonials[activeTestimonial].location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Testimonials Grid with Scroll */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">What Our Clients Say</h2>
            <p className="text-gray-600">Browse through all our client testimonials</p>
          </div>

          {/* Testimonials Grid with Custom Scrollbar */}
          <div className="max-h-[800px] overflow-y-auto pr-4 custom-scrollbar">
            <div className="grid gap-6">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id}
                  className={`bg-white rounded-lg shadow-lg border-l-4 ${getBorderColor(testimonial.color)} p-6 hover:shadow-xl transition-all duration-300 cursor-pointer ${
                    activeTestimonial === index ? 'ring-2 ring-teal-200' : ''
                  }`}
                  onClick={() => setActiveTestimonial(index)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 rounded-full ${getAvatarColor(testimonial.color)} flex items-center justify-center text-lg font-bold flex-shrink-0`}>
                      {testimonial.avatar}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-bold text-lg text-gray-900">{testimonial.name}</h4>
                          <p className="text-teal-600 font-medium text-sm">{testimonial.role}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      
                      <blockquote className="text-gray-700 mb-3 italic">
                        "{testimonial.testimonial}"
                      </blockquote>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="font-medium">{testimonial.project}</span>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{testimonial.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-600 via-teal-600 to-green-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4">Ready to Join Our Happy Clients?</h2>
          <p className="text-xl opacity-90 mb-8">
            Experience the same quality and professionalism that our clients rave about.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={()=> navigate('/quote')} className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Estimate your project
            </button>
            {/* <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-teal-600 transition-colors duration-200">
              Contact Us Today
            </button> */}
          </div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #0891b2, #059669);
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #0e7490, #047857);
        }
        
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #0891b2 #f1f5f9;
        }
      `}</style>
    </div>
  );
};

export default Testimonials;