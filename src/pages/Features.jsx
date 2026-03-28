// Features.jsx
import React from 'react';
import { Map, BarChart3, Droplets, Cloud, Zap, Shield, Users, Camera, TrendingUp, Bell, Download, Settings } from 'lucide-react';
import Card from '../components/UI/Card';

const Features = () => {
  const mainFeatures = [
    {
      icon: Map,
      title: 'Interactive Field Mapping',
      description: 'Create precise field boundaries using our advanced polygon drawing tools with satellite imagery integration.',
      features: ['Satellite imagery overlay', 'GPS-accurate field boundaries', 'Multi-layer visualization', 'Export to various formats']
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics Dashboard',
      description: 'Monitor key vegetation indices and crop health parameters with real-time data visualization.',
      features: ['NDVI, SAVI, NDWI monitoring', 'Historical trend analysis', 'Predictive modeling', 'Custom reporting']
    },
    {
      icon: Droplets,
      title: 'Soil & Moisture Analysis',
      description: 'Track soil health, moisture levels, and nutrient content across your fields.',
      features: ['Soil composition analysis', 'Moisture level monitoring', 'Nutrient mapping', 'pH level tracking']
    },
    {
      icon: Cloud,
      title: 'Weather Intelligence',
      description: 'Advanced weather forecasting and climate monitoring tailored for agricultural needs.',
      features: ['Hyperlocal weather data', '14-day forecasting', 'Frost alerts', 'Precipitation tracking']
    }
  ];

  const additionalFeatures = [
    { icon: Zap, title: 'Yield Prediction', description: 'AI-powered yield forecasting using satellite data and weather patterns.' },
    { icon: Shield, title: 'Risk Assessment', description: 'Identify potential crop risks and receive early warning alerts.' },
    { icon: Users, title: 'Team Collaboration', description: 'Share insights and coordinate with your farming team.' },
    { icon: Camera, title: 'Drone Integration', description: 'Import and analyze drone imagery for detailed field inspection.' },
    { icon: TrendingUp, title: 'Performance Tracking', description: 'Monitor farm performance with comprehensive analytics.' },
    { icon: Bell, title: 'Smart Notifications', description: 'Receive alerts for critical field conditions and recommendations.' },
    { icon: Download, title: 'Data Export', description: 'Export your data in multiple formats for external analysis.' },
    { icon: Settings, title: 'Custom Workflows', description: 'Create automated workflows based on field conditions.' }
  ];

  const screenshots = [
    {
      title: 'Field Mapping Interface',
      image: 'https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Intuitive map interface with polygon drawing tools'
    },
    {
      title: 'Analytics Dashboard',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Comprehensive data visualization and reporting'
    },
    {
      title: 'Mobile Application',
      image: 'https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Field access on mobile devices with offline support'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Powerful Features for Modern Farming
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the comprehensive suite of tools and technologies that make Agrispectra 
            the leading platform for precision agriculture and smart farming solutions.
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {mainFeatures.map((feature, index) => {
              const Icon = feature.icon;
              const isEven = index % 2 === 0;

              return (
                <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                  <div className={isEven ? 'lg:col-start-1' : 'lg:col-start-2'}>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6">
                      <Icon className="h-8 w-8 text-emerald-600" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-6">{feature.description}</p>
                    <ul className="space-y-3">
                      {feature.features.map((item, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={isEven ? 'lg:col-start-2' : 'lg:col-start-1'}>
                    <div className="relative">
                      <img
                        src={`https://images.pexels.com/photos/${index % 2 === 0 ? '1595108' : '2132250'}/pexels-photo-${index % 2 === 0 ? '1595108' : '2132250'}.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop`}
                        alt={feature.title}
                        className="rounded-2xl shadow-2xl w-full"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-blue-600/20 rounded-2xl" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Additional Capabilities
            </h2>
            <p className="text-xl text-gray-600">
              Explore more features that make farming smarter and more efficient
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} hover className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-lg mb-4">
                    <Icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Platform Screenshots
            </h2>
            <p className="text-xl text-gray-600">
              See Agrispectra in action with these interface previews
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {screenshots.map((screenshot, index) => (
              <Card key={index} hover>
                <img
                  src={screenshot.image}
                  alt={screenshot.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{screenshot.title}</h3>
                <p className="text-gray-600 text-sm">{screenshot.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Experience These Features Today
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Start your free trial and discover how Agrispectra can transform your farming operations 
            with cutting-edge technology and actionable insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/register"
              className="px-8 py-3 bg-white text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-colors duration-200"
            >
              Start Free Trial
            </a>
            <a
              href="/map"
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-emerald-600 transition-colors duration-200"
            >
              Try Map Planner
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
