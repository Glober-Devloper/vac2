import React from 'react';
import { BookOpen, Users, Globe, Award, TrendingUp, Clock, CheckCircle } from 'lucide-react';

const HomePage = () => {
  const stats = [
    { label: 'Study Units', value: '3', icon: BookOpen },
    { label: 'Practice Questions', value: '200+', icon: CheckCircle },
    { label: 'Topics Covered', value: '12', icon: Globe },
    { label: 'Study Hours', value: '30', icon: Clock },
  ];

  const units = [
    {
      title: 'Unit I: Introduction',
      duration: '10 Hours',
      topics: [
        'The concept of Citizenship',
        'Citizenship Education in India',
        'Global Citizenship & Global Citizenship Education',
        'Global Citizenship in Indian ethos'
      ],
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Unit II: Attributes & Aims',
      duration: '10 Hours',
      topics: [
        'Attributes and Aims of Global Citizenship Education',
        'Problem solving skills and critical thinking',
        'Knowledge and multi-culturalism',
        'Value inculcation and accountability'
      ],
      color: 'from-indigo-500 to-purple-600'
    },
    {
      title: 'Unit III: Global Systems',
      duration: '10 Hours',
      topics: [
        'Global governance systems and Human Rights',
        'Equality, Dignity and Justice',
        'Peace and non-violence in conflict resolution',
        'Environmental awareness and UN SDGs'
      ],
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full mb-6">
          <Globe className="h-5 w-5" />
          <span className="font-medium">Global Citizenship Education</span>
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Master Global Citizenship with
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent block">
            Comprehensive Study Materials
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
          Complete ebook with detailed notes, practical examples, and 200+ practice questions 
          covering all aspects of Global Citizenship Education according to your syllabus.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
            Start Learning
          </button>
          <button className="border-2 border-indigo-200 text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-all duration-200">
            View Sample
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 text-center border border-indigo-100 hover:shadow-lg transition-all duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl mb-4">
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          );
        })}
      </section>

      {/* Course Units */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Course Structure</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Three comprehensive units covering all aspects of Global Citizenship Education
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {units.map((unit, index) => (
            <div key={index} className="bg-white/70 backdrop-blur-sm rounded-2xl overflow-hidden border border-indigo-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className={`bg-gradient-to-r ${unit.color} p-6 text-white`}>
                <h3 className="text-xl font-bold mb-2">{unit.title}</h3>
                <div className="flex items-center space-x-2 text-white/90">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">{unit.duration}</span>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {unit.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm leading-relaxed">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Our Platform?</h2>
          <p className="text-xl text-indigo-100">
            Everything you need to excel in Global Citizenship Education
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: BookOpen,
              title: 'Detailed Notes',
              description: 'Comprehensive study materials with examples and explanations'
            },
            {
              icon: CheckCircle,
              title: '200+ MCQs',
              description: 'Extensive practice questions with detailed solutions'
            },
            {
              icon: TrendingUp,
              title: 'Progress Tracking',
              description: 'Monitor your learning progress and identify weak areas'
            },
            {
              icon: Users,
              title: 'Easy Language',
              description: 'Complex concepts explained in simple, easy-to-understand language'
            }
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-indigo-100 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Start Guide */}
      <section className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-indigo-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Start Guide</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: '1',
              title: 'Read Study Notes',
              description: 'Start with comprehensive notes for each unit'
            },
            {
              step: '2',
              title: 'Practice MCQs',
              description: 'Test your knowledge with practice questions'
            },
            {
              step: '3',
              title: 'Track Progress',
              description: 'Monitor your learning and identify areas for improvement'
            }
          ].map((step, index) => (
            <div key={index} className="flex space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                {step.step}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;