// import { useRouter } from 'next/router';
import { ArrowLeft, Hammer, Leaf, Users, Award, Heart, Building, TreePine } from 'lucide-react';
import { useNavigate } from "react-router-dom";

const About = () => {
  const router = { back: () => window.history.back() };
  const navigate = useNavigate();

  const stats = [
    { number: '150+', label: 'Projects Completed' },
    { number: '25+', label: 'Skilled Professionals' },
    { number: '8+', label: 'Years Experience' },
    { number: '500+', label: 'Happy Clients' }
  ];

  const values = [
    {
      icon: <Leaf className="w-8 h-8 text-teal-600" />,
      title: 'Sustainability',
      description: 'We prioritize eco-conscious practices and materials to minimize environmental impact while maximizing efficiency.'
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: 'Community Empowerment',
      description: 'We believe in upskilling local youth and empowering communities through development and training opportunities.'
    },
    {
      icon: <Building className="w-8 h-8 text-green-600" />,
      title: 'Quality Construction',
      description: 'Premium construction services that blend traditional craftsmanship with modern, innovative building techniques.'
    },
    {
      icon: <Award className="w-8 h-8 text-teal-700" />,
      title: 'Excellence',
      description: 'We maintain the highest standards in every project, ensuring exceptional results that stand the test of time.'
    }
  ];

  const services = [
    {
      title: 'Residential Construction',
      description: 'Custom homes built with sustainable materials and energy-efficient designs.',
      icon: <Building className="w-6 h-6" />
    },
    {
      title: 'Commercial Projects',
      description: 'Professional commercial spaces designed for functionality and environmental responsibility.',
      icon: <Hammer className="w-6 h-6" />
    },
    {
      title: 'Eco-Renovations',
      description: 'Transform existing spaces with eco-friendly upgrades and sustainable improvements.',
      icon: <TreePine className="w-6 h-6" />
    },
    {
      title: 'Green Building Consulting',
      description: 'Expert guidance on sustainable building practices and environmental certifications.',
      icon: <Leaf className="w-6 h-6" />
    }
  ];

  const team = [
    {
      name: 'Thabo Mthembu',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      description: 'Visionary leader committed to sustainable construction practices'
    },
    {
      name: 'Nomsa Dlamini',
      role: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
      description: 'Expert in eco-friendly project management and community development'
    },
    {
      name: 'Sipho Khumalo',
      role: 'Lead Architect',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      description: 'Innovative designer specializing in sustainable architecture'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-teal-600 to-green-500 text-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Umbono Eco-Developments</h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto leading-relaxed">
            A premium construction and home improvement company committed to sustainability, 
            community empowerment, and cutting-edge design.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-teal-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Umbono Eco-Developments is revolutionizing traditional construction by fusing natural 
                aesthetics with high-end, eco-conscious practices. We're committed to creating sustainable 
                spaces that not only meet today's needs but preserve tomorrow's possibilities.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our mission extends beyond construction – we're empowering local youth through upskilling 
                and development programs, creating a ripple effect of positive change in our communities.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Every project we undertake reflects our commitment to environmental responsibility, 
                community empowerment, and exceptional craftsmanship.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Umbono?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Sustainable materials and eco-friendly practices</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Community-focused development approach</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Premium quality with cutting-edge design</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Local youth empowerment and skills development</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Transparent communication and project management</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide our construction practices and shape our commitment to sustainable development.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Do</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From residential homes to commercial spaces, we deliver sustainable construction solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-teal-600">
                    {service.icon}
                  </div>
                  <h3 className="font-bold text-gray-900">{service.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experienced professionals dedicated to sustainable construction and community development.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-teal-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Location & Contact CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-600 via-teal-600 to-green-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Sustainably?</h2>
          <p className="text-xl opacity-90 mb-2">
            Transform your space with professional, eco-conscious construction.
          </p>
          <p className="text-lg opacity-80 mb-8">
            Based in Johannesburg South, South Africa
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={()=> navigate('/quote')} className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Estimate your project
            </button>
            {/* <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-teal-600 transition-colors duration-200">
              View Our Work
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;