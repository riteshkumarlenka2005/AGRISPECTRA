// About.jsx
import React from 'react';
import { Users, Target, Award, Globe } from 'lucide-react';
import Card from '../components/UI/Card';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Precision Agriculture',
      description:
        'We leverage cutting-edge technology to provide precise, data-driven insights that help farmers make informed decisions and optimize their operations.',
    },
    {
      icon: Globe,
      title: 'Sustainability',
      description:
        'Our mission is to promote sustainable farming practices that protect the environment while maximizing agricultural productivity and profitability.',
    },
    {
      icon: Users,
      title: 'Community',
      description:
        'We believe in the power of community and collaboration, connecting farmers worldwide to share knowledge and best practices.',
    },
    {
      icon: Award,
      title: 'Innovation',
      description:
        'We continuously innovate and develop new technologies to stay at the forefront of agricultural advancement and farmer empowerment.',
    },
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'CEO & Co-Founder',
      image:
        'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop',
      bio: 'Agricultural scientist with 15+ years of experience in precision farming and sustainable agriculture.',
    },
    {
      name: 'Mark Rodriguez',
      role: 'CTO & Co-Founder',
      image:
        'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop',
      bio: 'Software engineer and data scientist specializing in satellite imagery analysis and machine learning.',
    },
    {
      name: 'Emily Chen',
      role: 'Head of Product',
      image:
        'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop',
      bio: 'Product strategist with expertise in user experience and agricultural technology solutions.',
    },
    {
      name: 'James Wilson',
      role: 'Lead Agriculturalist',
      image:
        'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop',
      bio: 'Third-generation farmer and agricultural consultant with deep field experience and crop management expertise.',
    },
  ];

  const stats = [
    { label: 'Years of Experience', value: '8+' },
    { label: 'Farmers Served', value: '10,000+' },
    { label: 'Countries', value: '15+' },
    { label: 'Research Papers', value: '50+' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Empowering Farmers with Technology
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Agrispectra is pioneering the future of agriculture through innovative technology solutions that help farmers optimize their operations, increase yields, and promote sustainable farming practices.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold text-emerald-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                We're on a mission to revolutionize agriculture by providing farmers with powerful, accessible technology that enables precision farming, sustainable practices, and data-driven decision making.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Through our platform, we aim to bridge the gap between traditional farming knowledge and modern technology, creating a more productive, sustainable, and profitable agricultural ecosystem for farmers worldwide.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Modern agriculture technology"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} hover className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6">
                    <Icon className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The experts behind Agrispectra's innovation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} hover className="text-center">
                <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-emerald-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Farm?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of farmers who are already using Agrispectra to optimize their operations and increase their yields.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/register"
              className="px-8 py-3 bg-white text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-colors duration-200"
            >
              Start Free Trial
            </a>
            <a
              href="/contact"
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-emerald-600 transition-colors duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
