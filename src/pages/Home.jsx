// Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, BarChart3, Map, Shield, Zap, Users } from 'lucide-react';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const Home = () => {
  const features = [
    {
      icon: Map,
      title: 'Interactive Field Mapping',
      description: 'Draw and analyze your fields with precision polygon tools and satellite imagery.'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Monitor NDVI, SAVI, NDWI indices and get actionable insights for crop management.'
    },
    {
      icon: Leaf,
      title: 'Soil Health Monitoring',
      description: 'Track soil moisture, nutrients, and health parameters in real-time.'
    },
    {
      icon: Zap,
      title: 'Smart Predictions',
      description: 'AI-powered yield forecasting and crop optimization recommendations.'
    },
    {
      icon: Shield,
      title: 'Weather Protection',
      description: 'Advanced weather monitoring and risk assessment for crop protection.'
    },
    {
      icon: Users,
      title: 'Community Platform',
      description: 'Connect with other farmers and share best practices and insights.'
    }
  ];

  const stats = [
    { label: 'Active Farmers', value: '10,000+' },
    { label: 'Fields Monitored', value: '50,000+' },
    { label: 'Yield Improvement', value: '25%' },
    { label: 'Countries Served', value: '15+' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 to-blue-50 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/974314/pexels-photo-974314.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
            alt="Agricultural field"
            className="w-full h-full object-cover opacity-10"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Revolutionizing{' '}
                  <span className="text-emerald-600">Agriculture</span>{' '}
                  with Technology
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Empower your farming with precision agriculture tools, real-time monitoring, 
                  and AI-driven insights for sustainable and profitable farming.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register">
                  <Button size="lg" icon={ArrowRight} iconPosition="right" className="w-full sm:w-auto">
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/features">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Explore Features
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-emerald-600">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-2xl transform rotate-3 opacity-20" />
              <img
                src="https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Modern farming technology"
                className="relative rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Smart Farming
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive platform provides all the tools and insights you need 
              to optimize your agricultural operations and maximize yields.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} hover className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6">
                    <Icon className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of farmers who are already using Agrispectra to increase 
            their yields and optimize their operations.
          </p>
          <Link to="/register">
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-transparent border-white text-white hover:bg-white hover:text-emerald-600"
            >
              Start Your Free Trial
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
