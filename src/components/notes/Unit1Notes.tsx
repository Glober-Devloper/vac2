import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Globe, Users, Book, Flag } from 'lucide-react';

const Unit1Notes = () => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const sections = [
    {
      id: 'concept-citizenship',
      title: 'The Concept of Citizenship',
      icon: Users,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">What is Citizenship?</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Citizenship refers to the relationship between an individual and a state or country. 
              It involves both rights and responsibilities that connect people to their nation and community.
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
              <h4 className="font-semibold text-blue-900 mb-2">Key Definition:</h4>
              <p className="text-blue-800">
                "Citizenship is a legal status that establishes the relationship between an individual 
                and the state, conferring certain rights, privileges, and duties."
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Elements of Citizenship:</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h5 className="font-semibold text-green-900 mb-2">Rights</h5>
                <ul className="text-green-800 text-sm space-y-1">
                  <li>• Right to vote</li>
                  <li>• Right to equality</li>
                  <li>• Right to freedom of speech</li>
                  <li>• Right to education</li>
                  <li>• Right to protection</li>
                </ul>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h5 className="font-semibold text-orange-900 mb-2">Duties</h5>
                <ul className="text-orange-800 text-sm space-y-1">
                  <li>• Obey laws</li>
                  <li>• Pay taxes</li>
                  <li>• Participate in democracy</li>
                  <li>• Respect others' rights</li>
                  <li>• Protect environment</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Types of Citizenship:</h4>
            <div className="space-y-3">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">1. Legal Citizenship</h5>
                <p className="text-gray-700 text-sm">Formal membership in a state with legal rights and obligations.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">2. Active Citizenship</h5>
                <p className="text-gray-700 text-sm">Engaged participation in civic activities and community life.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">3. Cultural Citizenship</h5>
                <p className="text-gray-700 text-sm">Sense of belonging to a cultural community and shared identity.</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-900 mb-2">Simple Example:</h4>
            <p className="text-yellow-800 text-sm">
              Think of citizenship like being a member of a club. As a member, you get certain benefits 
              (like using club facilities) but you also have responsibilities (like following club rules 
              and paying membership fees).
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'citizenship-education-india',
      title: 'Citizenship Education in India',
      icon: Flag,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Overview of Citizenship Education in India</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Citizenship education in India aims to develop informed, responsible, and participating citizens 
              who understand democratic values and can contribute effectively to society.
            </p>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
              <h4 className="font-semibold text-green-900 mb-2">Constitutional Foundation:</h4>
              <p className="text-green-800">
                The Indian Constitution (Article 51A) outlines fundamental duties that form the basis 
                of citizenship education, emphasizing unity, harmony, and national pride.
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Objectives:</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-3">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <h5 className="font-medium text-blue-900">Democratic Values</h5>
                  <p className="text-blue-800 text-sm">Promote equality, justice, liberty, and fraternity</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <h5 className="font-medium text-purple-900">National Integration</h5>
                  <p className="text-purple-800 text-sm">Foster unity in diversity and national cohesion</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-indigo-50 p-3 rounded-lg">
                  <h5 className="font-medium text-indigo-900">Social Responsibility</h5>
                  <p className="text-indigo-800 text-sm">Develop sense of duty towards society</p>
                </div>
                <div className="bg-teal-50 p-3 rounded-lg">
                  <h5 className="font-medium text-teal-900">Active Participation</h5>
                  <p className="text-teal-800 text-sm">Encourage civic engagement and participation</p>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Educational Approaches:</h4>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">1. Formal Education</h5>
                <p className="text-gray-700 text-sm mb-2">Integration in school curriculum through:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Social Studies and Civics classes</li>
                  <li>• Moral and value education programs</li>
                  <li>• Student government and leadership roles</li>
                  <li>• Community service projects</li>
                </ul>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">2. Non-formal Education</h5>
                <p className="text-gray-700 text-sm mb-2">Community-based programs including:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Adult literacy programs with civic awareness</li>
                  <li>• NGO-led community workshops</li>
                  <li>• Cultural programs promoting national values</li>
                  <li>• Youth clubs and voluntary organizations</li>
                </ul>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h4 className="font-semibold text-orange-900 mb-2">Practical Example:</h4>
              <p className="text-orange-800 text-sm">
                Many schools in India celebrate National Integration Day where students from different 
                states showcase their cultures, promoting understanding and unity while learning about 
                citizenship values through cultural exchange.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'global-citizenship',
      title: 'Global Citizenship & Global Citizenship Education',
      icon: Globe,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Understanding Global Citizenship</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Global citizenship is a concept that transcends national boundaries, emphasizing our shared 
              humanity and collective responsibility for addressing global challenges.
            </p>

            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-6">
              <h4 className="font-semibold text-indigo-900 mb-2">UNESCO Definition:</h4>
              <p className="text-indigo-800">
                "Global citizenship refers to a sense of belonging to a broader community and common humanity, 
                with its inherent rights and responsibilities."
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Core Dimensions of Global Citizenship:</h4>
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h5 className="font-semibold text-blue-900 mb-2">1. Cognitive Dimension</h5>
                <p className="text-blue-800 text-sm mb-2">Knowledge and understanding about:</p>
                <ul className="text-blue-700 text-sm space-y-1 ml-4">
                  <li>• Global issues and their interconnectedness</li>
                  <li>• Different cultures and worldviews</li>
                  <li>• Power structures and inequalities</li>
                  <li>• Sustainable development challenges</li>
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h5 className="font-semibold text-green-900 mb-2">2. Socio-emotional Dimension</h5>
                <p className="text-green-800 text-sm mb-2">Values, attitudes, and social skills:</p>
                <ul className="text-green-700 text-sm space-y-1 ml-4">
                  <li>• Empathy and solidarity with others</li>
                  <li>• Respect for diversity and human rights</li>
                  <li>• Sense of shared responsibility</li>
                  <li>• Appreciation of different perspectives</li>
                </ul>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h5 className="font-semibold text-purple-900 mb-2">3. Behavioral Dimension</h5>
                <p className="text-purple-800 text-sm mb-2">Actions and behaviors:</p>
                <ul className="text-purple-700 text-sm space-y-1 ml-4">
                  <li>• Acting responsibly at local and global levels</li>
                  <li>• Engaging in collaborative problem-solving</li>
                  <li>• Advocating for sustainable practices</li>
                  <li>• Participating in civic activities</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Global Citizenship Education (GCE)</h4>
            <p className="text-gray-700 mb-4">
              Global Citizenship Education is UNESCO's response to contemporary challenges, aiming to 
              empower learners to assume active roles in facing global challenges.
            </p>

            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <h5 className="font-semibold text-gray-900 mb-2">Key Learning Outcomes:</h5>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h6 className="font-medium text-gray-800 mb-1">Knowledge</h6>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Global challenges understanding</li>
                    <li>• Cultural diversity awareness</li>
                    <li>• Rights and responsibilities</li>
                  </ul>
                </div>
                <div>
                  <h6 className="font-medium text-gray-800 mb-1">Skills & Values</h6>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Critical thinking abilities</li>
                    <li>• Intercultural communication</li>
                    <li>• Collaborative problem-solving</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-900 mb-2">Real-world Example:</h4>
              <p className="text-yellow-800 text-sm">
                Climate change demonstrates global citizenship in action: A factory's pollution in one 
                country affects the entire planet. Global citizens understand this connection and take 
                responsibility for environmental protection regardless of their nationality.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'indian-ethos',
      title: 'Global Citizenship in Indian Ethos',
      icon: Book,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Ancient Indian Philosophy and Global Citizenship</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Indian philosophy has long embraced concepts that align with modern global citizenship, 
              emphasizing universal brotherhood, compassion, and interconnectedness of all life.
            </p>

            <div className="bg-saffron-50 border-l-4 border-orange-500 p-4 mb-6">
              <h4 className="font-semibold text-orange-900 mb-2">Core Sanskrit Principle:</h4>
              <p className="text-orange-800 text-lg mb-2 font-medium">
                "वसुधैव कुटुम्बकम्" (Vasudhaiva Kutumbakam)
              </p>
              <p className="text-orange-700 text-sm">
                "The world is one family" - This ancient concept from Upanishads embodies the essence 
                of global citizenship by viewing all humanity as one extended family.
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Indian Philosophical Foundations:</h4>
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-semibold text-blue-900 mb-2">1. Ahimsa (Non-violence)</h5>
                <p className="text-blue-800 text-sm mb-2">
                  The principle of non-violence extends beyond physical harm to include:
                </p>
                <ul className="text-blue-700 text-sm space-y-1 ml-4">
                  <li>• Respect for all living beings</li>
                  <li>• Peaceful conflict resolution</li>
                  <li>• Environmental protection</li>
                  <li>• Social harmony and justice</li>
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h5 className="font-semibold text-green-900 mb-2">2. Sarva Dharma Sambhava (Equal respect for all religions)</h5>
                <p className="text-green-800 text-sm">
                  This concept promotes religious tolerance and understanding, essential for global citizenship 
                  in our diverse world. It teaches that all paths to the divine are valid and deserve respect.
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h5 className="font-semibold text-purple-900 mb-2">3. Seva (Service to others)</h5>
                <p className="text-purple-800 text-sm">
                  The tradition of selfless service emphasizes helping others without expecting anything 
                  in return, fostering global responsibility and compassion.
                </p>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Modern Applications in Global Context:</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Yoga and Mindfulness</h5>
                <p className="text-gray-700 text-sm">
                  Indian practices like yoga promote inner peace and global well-being, 
                  now adopted worldwide for holistic development.
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Ayurveda and Sustainability</h5>
                <p className="text-gray-700 text-sm">
                  Traditional medicine emphasizes harmony with nature, contributing 
                  to global sustainable health practices.
                </p>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Contemporary Examples:</h4>
            <div className="space-y-3 mb-4">
              <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                <h5 className="font-semibold text-indigo-900 mb-2">Mahatma Gandhi's Global Impact</h5>
                <p className="text-indigo-800 text-sm">
                  Gandhi's philosophy of Satyagraha (truth-force) inspired global civil rights movements, 
                  showing how Indian values can address worldwide challenges of justice and equality.
                </p>
              </div>
              
              <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                <h5 className="font-semibold text-teal-900 mb-2">International Day of Yoga</h5>
                <p className="text-teal-800 text-sm">
                  India's proposal for International Yoga Day (June 21) demonstrates how ancient 
                  Indian practices contribute to global health and well-being.
                </p>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h4 className="font-semibold text-orange-900 mb-2">Practical Connection:</h4>
              <p className="text-orange-800 text-sm">
                When Indian IT professionals work globally while maintaining their cultural values, 
                or when Indian classical music is performed internationally, they embody global 
                citizenship rooted in Indian ethos - contributing to the world while staying true to their heritage.
              </p>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Unit I: Introduction to Citizenship</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore the fundamental concepts of citizenship, from basic definitions to global perspectives, 
          with special focus on Indian philosophical foundations.
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section) => {
          const Icon = section.icon;
          const isExpanded = expandedSections.has(section.id);
          
          return (
            <div key={section.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{section.title}</h2>
                    <p className="text-gray-500 text-sm">Click to expand detailed notes</p>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                )}
              </button>
              
              {isExpanded && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  {section.content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8 mt-12">
        <h2 className="text-2xl font-bold mb-4">Unit I Summary</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Key Concepts Learned:</h3>
            <ul className="space-y-2 text-indigo-100">
              <li>• Definition and elements of citizenship</li>
              <li>• Rights and duties of citizens</li>
              <li>• Role of citizenship education in India</li>
              <li>• Global citizenship dimensions</li>
              <li>• Indian philosophical foundations</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Important Terms:</h3>
            <ul className="space-y-2 text-indigo-100">
              <li>• Vasudhaiva Kutumbakam</li>
              <li>• Global Citizenship Education (GCE)</li>
              <li>• Active Citizenship</li>
              <li>• Ahimsa and Seva</li>
              <li>• Democratic Values</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unit1Notes;