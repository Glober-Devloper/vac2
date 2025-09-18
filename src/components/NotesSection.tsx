import React, { useState } from 'react';
import { BookOpen, Clock, Users, Globe, Award, ChevronRight, ChevronDown, Search } from 'lucide-react';
import Unit1Notes from './notes/Unit1Notes';
import Unit2Notes from './notes/Unit2Notes';
import Unit3Notes from './notes/Unit3Notes';

interface NotesSectionProps {
  searchQuery: string;
}

const NotesSection = ({ searchQuery }: NotesSectionProps) => {
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());

  const units = [
    {
      id: 1,
      title: 'Unit I: Introduction to Citizenship',
      duration: '10 Hours',
      color: 'from-blue-500 to-indigo-600',
      topics: [
        'The Concept of Citizenship',
        'Citizenship Education in India',
        'Global Citizenship & Global Citizenship Education',
        'Global Citizenship embedded in Indian ethos'
      ],
      component: Unit1Notes
    },
    {
      id: 2,
      title: 'Unit II: Attributes and Aims',
      duration: '10 Hours',
      color: 'from-indigo-500 to-purple-600',
      topics: [
        'Attributes and Aims of Global Citizenship Education',
        'Problem solving skills, critical thinking and creativity',
        'Knowledge and multi-culturalism',
        'Value inculcation and accountability of knowledge'
      ],
      component: Unit2Notes
    },
    {
      id: 3,
      title: 'Unit III: Global Systems and Sustainability',
      duration: '10 Hours',
      color: 'from-purple-500 to-pink-600',
      topics: [
        'Global governance systems and Human Rights education',
        'Equality, Non-discrimination, Dignity and Justice',
        'Peace and non-violence in conflict resolution',
        'Environmental awareness and UN Sustainable Development Goals'
      ],
      component: Unit3Notes
    }
  ];

  const toggleTopic = (topicId: string) => {
    const newExpandedTopics = new Set(expandedTopics);
    if (newExpandedTopics.has(topicId)) {
      newExpandedTopics.delete(topicId);
    } else {
      newExpandedTopics.add(topicId);
    }
    setExpandedTopics(newExpandedTopics);
  };

  const renderUnitContent = () => {
    if (selectedUnit === null) return null;
    const unit = units.find(u => u.id === selectedUnit);
    if (!unit) return null;
    const Component = unit.component;
    return <Component />;
  };

  return (
    <div className="max-w-7xl mx-auto">
      {selectedUnit === null ? (
        <div>
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Study Notes</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive detailed notes for Global Citizenship Education with examples, 
              explanations, and key concepts for thorough understanding.
            </p>
          </div>

          {/* Search Results Info */}
          {searchQuery && (
            <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-800">
                <Search className="inline h-4 w-4 mr-2" />
                Search results for: "<strong>{searchQuery}</strong>"
              </p>
            </div>
          )}

          {/* Units Grid */}
          <div className="space-y-6">
            {units.map((unit) => (
              <div 
                key={unit.id} 
                className="bg-white/70 backdrop-blur-sm rounded-2xl border border-indigo-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${unit.color} p-6 text-white`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{unit.title}</h2>
                      <div className="flex items-center space-x-4 text-white/90">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{unit.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <BookOpen className="h-4 w-4" />
                          <span className="text-sm">{unit.topics.length} Topics</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedUnit(unit.id)}
                      className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-lg font-medium transition-all duration-200"
                    >
                      Start Reading
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Topics Covered:</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {unit.topics.map((topic, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-6 h-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <span className="text-gray-700 text-sm">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Study Tips */}
          <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">Study Tips for Success</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: BookOpen,
                  title: 'Read Systematically',
                  tip: 'Go through each unit sequentially for better understanding and concept building'
                },
                {
                  icon: Users,
                  title: 'Take Notes',
                  tip: 'Write down key points and examples while reading for better retention'
                },
                {
                  icon: Award,
                  title: 'Practice Regularly',
                  tip: 'Test yourself with MCQs after completing each unit to assess your progress'
                }
              ].map((tip, index) => {
                const Icon = tip.icon;
                return (
                  <div key={index} className="text-center">
                    <Icon className="h-12 w-12 mx-auto mb-4 text-white/90" />
                    <h3 className="text-lg font-semibold mb-2">{tip.title}</h3>
                    <p className="text-indigo-100 text-sm">{tip.tip}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div>
          {/* Back Navigation */}
          <div className="mb-6">
            <button
              onClick={() => setSelectedUnit(null)}
              className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 font-medium"
            >
              <ChevronRight className="h-4 w-4 transform rotate-180" />
              <span>Back to Units</span>
            </button>
          </div>

          {/* Unit Content */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-indigo-100 overflow-hidden">
            <div className={`bg-gradient-to-r ${units.find(u => u.id === selectedUnit)?.color} p-6 text-white`}>
              <h1 className="text-3xl font-bold">{units.find(u => u.id === selectedUnit)?.title}</h1>
              <p className="text-white/90 mt-2">Detailed study notes with examples and explanations</p>
            </div>
            
            <div className="p-8">
              {renderUnitContent()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesSection;