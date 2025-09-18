import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Shield, Heart, Leaf, Globe } from 'lucide-react';

const Unit3Notes = () => {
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
      id: 'global-governance',
      title: 'Global Governance Systems and Human Rights Education',
      icon: Shield,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Understanding Global Governance</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Global governance refers to the complex system of institutions, processes, and norms 
              that govern international affairs and address global challenges affecting humanity.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <h4 className="font-semibold text-blue-900 mb-2">Definition:</h4>
              <p className="text-blue-800">
                "Global governance encompasses the formal and informal institutions, mechanisms, relationships, 
                and processes between and among states, markets, citizens and organizations that address 
                global challenges."
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Components of Global Governance:</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h5 className="font-semibold text-green-900 mb-2">International Organizations</h5>
                  <ul className="text-green-800 text-sm space-y-1">
                    <li>• United Nations (UN)</li>
                    <li>• World Bank</li>
                    <li>• International Monetary Fund (IMF)</li>
                    <li>• World Health Organization (WHO)</li>
                    <li>• International Criminal Court (ICC)</li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <h5 className="font-semibold text-purple-900 mb-2">International Law</h5>
                  <ul className="text-purple-800 text-sm space-y-1">
                    <li>• Treaties and conventions</li>
                    <li>• Customary international law</li>
                    <li>• International humanitarian law</li>
                    <li>• Human rights law</li>
                    <li>• Environmental law</li>
                  </ul>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                  <h5 className="font-semibold text-indigo-900 mb-2">Non-State Actors</h5>
                  <ul className="text-indigo-800 text-sm space-y-1">
                    <li>• Non-governmental organizations (NGOs)</li>
                    <li>• Multinational corporations</li>
                    <li>• Civil society organizations</li>
                    <li>• Academic institutions</li>
                    <li>• Religious organizations</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <h5 className="font-semibold text-orange-900 mb-2">Governance Mechanisms</h5>
                  <ul className="text-orange-800 text-sm space-y-1">
                    <li>• Diplomatic negotiations</li>
                    <li>• Economic sanctions</li>
                    <li>• Peacekeeping operations</li>
                    <li>• International monitoring</li>
                    <li>• Capacity building programs</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Human Rights Education</h4>
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
              <h4 className="font-semibold text-red-900 mb-2">UN Definition of Human Rights Education:</h4>
              <p className="text-red-800">
                "Education, training, and information aimed at building a universal culture of human rights 
                through the sharing of knowledge, imparting of skills, and molding of attitudes."
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Fundamental Human Rights Categories:</h5>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h6 className="font-medium text-gray-800 mb-2">Civil & Political Rights</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Right to life</li>
                      <li>• Freedom of speech</li>
                      <li>• Right to fair trial</li>
                      <li>• Freedom of assembly</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-2">Economic & Social Rights</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Right to education</li>
                      <li>• Right to healthcare</li>
                      <li>• Right to work</li>
                      <li>• Right to housing</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-2">Cultural Rights</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Right to culture</li>
                      <li>• Language rights</li>
                      <li>• Religious freedom</li>
                      <li>• Cultural participation</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Objectives of Human Rights Education:</h5>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Develop understanding of human rights principles</li>
                    <li>• Foster respect for human dignity</li>
                    <li>• Promote tolerance and non-discrimination</li>
                    <li>• Encourage active participation in democracy</li>
                  </ul>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Build capacity to defend rights</li>
                    <li>• Create culture of human rights</li>
                    <li>• Prevent human rights violations</li>
                    <li>• Empower individuals and communities</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-900 mb-2">Contemporary Example:</h4>
              <p className="text-yellow-800 text-sm">
                The COVID-19 pandemic demonstrated the importance of global governance and human rights education. 
                International organizations coordinated vaccine distribution efforts, while human rights education 
                helped communities understand their rights to healthcare and information, even during emergencies.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'equality-justice',
      title: 'Equality, Non-discrimination, Dignity and Justice',
      icon: Heart,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Core Principles of Human Dignity and Justice</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              These fundamental principles form the cornerstone of global citizenship, ensuring that all 
              individuals are treated with respect, fairness, and have equal opportunities to thrive.
            </p>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Equality</h4>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
              <h4 className="font-semibold text-blue-900 mb-2">Definition:</h4>
              <p className="text-blue-800">
                "Equality means that all human beings are born free and equal in dignity and rights, 
                regardless of race, gender, religion, nationality, or social status."
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-gray-900 mb-3">Types of Equality:</h5>
                <div className="space-y-3">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <h6 className="font-medium text-green-900">Legal Equality</h6>
                    <p className="text-green-800 text-sm">Equal treatment under the law</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <h6 className="font-medium text-purple-900">Social Equality</h6>
                    <p className="text-purple-800 text-sm">Equal social status and opportunities</p>
                  </div>
                  <div className="bg-indigo-50 p-3 rounded-lg">
                    <h6 className="font-medium text-indigo-900">Economic Equality</h6>
                    <p className="text-indigo-800 text-sm">Fair distribution of resources</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-gray-900 mb-3">Equality in Practice:</h5>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Equal access to education</li>
                  <li>• Equal employment opportunities</li>
                  <li>• Equal political participation</li>
                  <li>• Equal healthcare access</li>
                  <li>• Equal protection of rights</li>
                  <li>• Equal justice in courts</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Non-discrimination</h4>
            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
              <h4 className="font-semibold text-green-900 mb-2">Principle:</h4>
              <p className="text-green-800">
                "Non-discrimination means that no one should be treated unfairly or denied rights 
                based on characteristics such as race, gender, age, disability, religion, or sexual orientation."
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Forms of Discrimination to Address:</h5>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h6 className="font-medium text-gray-800 mb-2">Direct Discrimination</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Explicit exclusion or different treatment</li>
                      <li>• Openly biased policies</li>
                      <li>• Deliberate prejudicial actions</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-2">Indirect Discrimination</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Policies that appear neutral but disadvantage groups</li>
                      <li>• Structural barriers</li>
                      <li>• Unconscious bias in systems</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Strategies to Combat Discrimination:</h5>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Legal Measures</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Anti-discrimination laws</li>
                      <li>• Equal opportunity policies</li>
                      <li>• Hate crime legislation</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Educational Initiatives</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Diversity training</li>
                      <li>• Awareness campaigns</li>
                      <li>• Inclusive curricula</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Social Actions</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Community dialogues</li>
                      <li>• Cultural celebrations</li>
                      <li>• Advocacy movements</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Human Dignity</h4>
            <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-4">
              <h4 className="font-semibold text-purple-900 mb-2">Concept:</h4>
              <p className="text-purple-800">
                "Human dignity is the inherent worth of every human being, regardless of their circumstances, 
                achievements, or characteristics. It is the foundation of all human rights."
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6">
              <h5 className="font-semibold text-gray-900 mb-3">Elements of Human Dignity:</h5>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Respect for individual autonomy</li>
                  <li>• Recognition of inherent worth</li>
                  <li>• Protection from degrading treatment</li>
                  <li>• Right to self-determination</li>
                </ul>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Access to basic needs</li>
                  <li>• Opportunity for personal development</li>
                  <li>• Participation in community life</li>
                  <li>• Freedom from humiliation</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Justice</h4>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-4">
              <h4 className="font-semibold text-orange-900 mb-2">Justice Defined:</h4>
              <p className="text-orange-800">
                "Justice encompasses fairness, equality, and the protection of rights through 
                appropriate legal and social institutions and processes."
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Types of Justice:</h5>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h6 className="font-medium text-gray-800 mb-2">Distributive Justice</h6>
                    <p className="text-gray-600 text-sm mb-2">Fair allocation of resources and opportunities</p>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Equal access to education</li>
                      <li>• Fair distribution of wealth</li>
                      <li>• Equitable healthcare access</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-2">Procedural Justice</h6>
                    <p className="text-gray-600 text-sm mb-2">Fair processes and procedures</p>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Impartial legal proceedings</li>
                      <li>• Transparent decision-making</li>
                      <li>• Due process protection</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
              <h4 className="font-semibold text-teal-900 mb-2">Real-world Application:</h4>
              <p className="text-teal-800 text-sm">
                The Black Lives Matter movement exemplifies these principles in action: addressing systemic 
                discrimination, demanding equality in police treatment, asserting human dignity for all people, 
                and seeking justice through legal and social reform. This demonstrates how global citizens 
                can work together to uphold these fundamental values.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'peace-nonviolence',
      title: 'Peace and Non-violence in Conflict Resolution',
      icon: Heart,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Understanding Peace and Non-violence</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Peace and non-violence are essential principles for global citizenship, providing frameworks 
              for resolving conflicts constructively and building harmonious communities.
            </p>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Concept of Peace</h4>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <h4 className="font-semibold text-blue-900 mb-2">Peace Defined:</h4>
              <p className="text-blue-800">
                "Peace is not merely the absence of war, but the presence of justice, equality, 
                and conditions that allow all people to live with dignity and security."
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h5 className="font-semibold text-green-900 mb-2">Negative Peace</h5>
                <p className="text-green-800 text-sm mb-2">Absence of direct violence and conflict:</p>
                <ul className="text-green-700 text-sm space-y-1">
                  <li>• Cessation of armed conflicts</li>
                  <li>• End of physical violence</li>
                  <li>• Absence of war</li>
                  <li>• Stopping immediate hostilities</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h5 className="font-semibold text-purple-900 mb-2">Positive Peace</h5>
                <p className="text-purple-800 text-sm mb-2">Presence of conditions for human flourishing:</p>
                <ul className="text-purple-700 text-sm space-y-1">
                  <li>• Social justice and equality</li>
                  <li>• Economic opportunities</li>
                  <li>• Respect for human rights</li>
                  <li>• Environmental sustainability</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Non-violence Principles</h4>
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-4">
              <h4 className="font-semibold text-indigo-900 mb-2">Gandhi's Definition:</h4>
              <p className="text-indigo-800">
                "Non-violence (Ahimsa) is not passive resistance, but active resistance to evil 
                through love, truth, and moral force rather than physical force."
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Core Principles of Non-violence:</h5>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <h6 className="font-medium text-gray-900">Respect for Life</h6>
                      <p className="text-gray-600 text-sm">Valuing all living beings and their dignity</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <h6 className="font-medium text-gray-900">Truth and Honesty</h6>
                      <p className="text-gray-600 text-sm">Commitment to truth in all interactions</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <h6 className="font-medium text-gray-900">Compassion</h6>
                      <p className="text-gray-600 text-sm">Understanding and empathy for others</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <h6 className="font-medium text-gray-900">Justice</h6>
                      <p className="text-gray-600 text-sm">Working for fair treatment of all people</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <h6 className="font-medium text-gray-900">Self-discipline</h6>
                      <p className="text-gray-600 text-sm">Controlling one's own actions and responses</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <h6 className="font-medium text-gray-900">Courage</h6>
                      <p className="text-gray-600 text-sm">Bravery to stand for what is right</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Conflict Resolution Strategies</h4>
            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">1. Mediation</h5>
                <p className="text-gray-700 text-sm mb-2">Neutral third party helps conflicting parties reach agreement:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Facilitates communication between parties</li>
                  <li>• Helps identify common interests</li>
                  <li>• Generates mutually acceptable solutions</li>
                  <li>• Preserves relationships</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">2. Negotiation</h5>
                <p className="text-gray-700 text-sm mb-2">Direct discussion between parties to reach compromise:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Focus on interests, not positions</li>
                  <li>• Create win-win solutions</li>
                  <li>• Separate people from problems</li>
                  <li>• Use objective criteria for decisions</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">3. Dialogue and Communication</h5>
                <p className="text-gray-700 text-sm mb-2">Building understanding through open conversation:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Active listening to all perspectives</li>
                  <li>• Creating safe spaces for expression</li>
                  <li>• Building empathy and understanding</li>
                  <li>• Addressing underlying causes</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">4. Restorative Justice</h5>
                <p className="text-gray-700 text-sm mb-2">Healing-focused approach to addressing harm:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Acknowledging harm and responsibility</li>
                  <li>• Making amends to those affected</li>
                  <li>• Preventing future occurrences</li>
                  <li>• Rebuilding community relationships</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Peace-building Initiatives</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-gray-900 mb-3">Individual Level:</h5>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Developing emotional intelligence</li>
                  <li>• Practicing mindfulness and self-reflection</li>
                  <li>• Learning conflict resolution skills</li>
                  <li>• Cultivating empathy and compassion</li>
                  <li>• Choosing non-violent responses</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-gray-900 mb-3">Community Level:</h5>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Inter-faith and inter-cultural dialogue</li>
                  <li>• Peace education programs</li>
                  <li>• Community mediation centers</li>
                  <li>• Youth peace initiatives</li>
                  <li>• Cultural exchange programs</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-900 mb-2">Historical Example:</h4>
              <p className="text-yellow-800 text-sm">
                Nelson Mandela's approach to ending apartheid in South Africa exemplifies non-violent 
                conflict resolution. Instead of seeking revenge, he promoted truth and reconciliation, 
                bringing together former enemies to build a peaceful, democratic society. This demonstrates 
                how non-violence can transform entire nations.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'environment-sdgs',
      title: 'Environmental Awareness and UN Sustainable Development Goals',
      icon: Leaf,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Environmental Awareness for Global Citizens</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Environmental awareness is crucial for global citizenship as environmental challenges are inherently 
              global and require collective action for sustainable solutions.
            </p>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
              <h4 className="font-semibold text-green-900 mb-2">Environmental Awareness Defined:</h4>
              <p className="text-green-800">
                "Understanding the natural environment and the impact of human activities on it, along with 
                developing the knowledge, skills, and commitment to address environmental challenges."
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Environmental Issues</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-4">
                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h5 className="font-semibold text-red-900 mb-2">Climate Change</h5>
                  <ul className="text-red-800 text-sm space-y-1">
                    <li>• Global warming and temperature rise</li>
                    <li>• Extreme weather events</li>
                    <li>• Sea level rise</li>
                    <li>• Arctic ice melting</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <h5 className="font-semibold text-orange-900 mb-2">Pollution</h5>
                  <ul className="text-orange-800 text-sm space-y-1">
                    <li>• Air pollution and smog</li>
                    <li>• Water contamination</li>
                    <li>• Plastic pollution in oceans</li>
                    <li>• Toxic waste disposal</li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <h5 className="font-semibold text-purple-900 mb-2">Resource Depletion</h5>
                  <ul className="text-purple-800 text-sm space-y-1">
                    <li>• Deforestation and habitat loss</li>
                    <li>• Freshwater scarcity</li>
                    <li>• Soil degradation</li>
                    <li>• Overfishing and mining</li>
                  </ul>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h5 className="font-semibold text-blue-900 mb-2">Biodiversity Loss</h5>
                  <ul className="text-blue-800 text-sm space-y-1">
                    <li>• Species extinction</li>
                    <li>• Ecosystem destruction</li>
                    <li>• Loss of genetic diversity</li>
                    <li>• Disrupted food chains</li>
                  </ul>
                </div>
                <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                  <h5 className="font-semibold text-teal-900 mb-2">Urban Environmental Issues</h5>
                  <ul className="text-teal-800 text-sm space-y-1">
                    <li>• Urban sprawl</li>
                    <li>• Waste management challenges</li>
                    <li>• Heat island effects</li>
                    <li>• Noise pollution</li>
                  </ul>
                </div>
                <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                  <h5 className="font-semibold text-indigo-900 mb-2">Agricultural Challenges</h5>
                  <ul className="text-indigo-800 text-sm space-y-1">
                    <li>• Pesticide and fertilizer overuse</li>
                    <li>• Monoculture farming</li>
                    <li>• Soil erosion</li>
                    <li>• Water-intensive crops</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">UN Sustainable Development Goals (SDGs)</h4>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <h4 className="font-semibold text-blue-900 mb-2">SDGs Overview:</h4>
              <p className="text-blue-800">
                "The 17 Sustainable Development Goals adopted by UN member states in 2015 provide a 
                blueprint for peace and prosperity for people and the planet by 2030."
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-3">The 17 SDGs:</h5>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2 text-sm">
                  {[
                    "1. No Poverty",
                    "2. Zero Hunger", 
                    "3. Good Health and Well-being",
                    "4. Quality Education",
                    "5. Gender Equality",
                    "6. Clean Water and Sanitation",
                    "7. Affordable and Clean Energy",
                    "8. Decent Work and Economic Growth",
                    "9. Industry, Innovation and Infrastructure",
                    "10. Reduced Inequalities",
                    "11. Sustainable Cities and Communities",
                    "12. Responsible Consumption and Production",
                    "13. Climate Action",
                    "14. Life Below Water",
                    "15. Life on Land",
                    "16. Peace, Justice and Strong Institutions",
                    "17. Partnerships for the Goals"
                  ].map((goal, index) => (
                    <div key={index} className="bg-white p-2 rounded border border-gray-200">
                      <span className="text-gray-700">{goal}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Environmental SDGs in Detail</h4>
            <div className="space-y-4 mb-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-green-900 mb-2">SDG 13: Climate Action</h5>
                <p className="text-gray-700 text-sm mb-2">Take urgent action to combat climate change and its impacts</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Targets include:</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Strengthen resilience to climate hazards</li>
                      <li>• Integrate climate measures into policies</li>
                      <li>• Improve education on climate change</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Individual Actions:</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Reduce energy consumption</li>
                      <li>• Use sustainable transportation</li>
                      <li>• Support renewable energy</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-blue-900 mb-2">SDG 14: Life Below Water</h5>
                <p className="text-gray-700 text-sm mb-2">Conserve and sustainably use oceans, seas and marine resources</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Key Challenges:</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Ocean acidification</li>
                      <li>• Marine pollution</li>
                      <li>• Overfishing</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Solutions:</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Reduce plastic use</li>
                      <li>• Support sustainable fishing</li>
                      <li>• Protect marine ecosystems</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-green-900 mb-2">SDG 15: Life on Land</h5>
                <p className="text-gray-700 text-sm mb-2">Protect, restore and promote sustainable use of terrestrial ecosystems</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Focus Areas:</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Forest conservation</li>
                      <li>• Combat desertification</li>
                      <li>• Halt biodiversity loss</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Actions:</h6>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Plant trees and restore forests</li>
                      <li>• Support sustainable agriculture</li>
                      <li>• Protect endangered species</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Implementing SDGs: Global to Local Action</h4>
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Global Level</h5>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• International agreements</li>
                    <li>• Technology transfer</li>
                    <li>• Financial cooperation</li>
                    <li>• Knowledge sharing</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">National Level</h5>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Policy integration</li>
                    <li>• Resource allocation</li>
                    <li>• Monitoring systems</li>
                    <li>• Public awareness campaigns</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Individual Level</h5>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Sustainable lifestyle choices</li>
                    <li>• Community participation</li>
                    <li>• Advocacy and education</li>
                    <li>• Responsible consumption</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
              <h4 className="font-semibold text-emerald-900 mb-2">Success Story:</h4>
              <p className="text-emerald-800 text-sm">
                Costa Rica demonstrates how environmental awareness can drive national policy. The country 
                reversed deforestation, now generates 99% of electricity from renewable sources, and has 
                become a global leader in eco-tourism. This shows how environmental consciousness can create 
                both ecological and economic benefits, contributing to multiple SDGs simultaneously.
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
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Unit III: Global Systems and Sustainability</h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Explore global governance frameworks, human rights principles, conflict resolution strategies, 
          and environmental sustainability through the UN Sustainable Development Goals.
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

      {/* SDG Visual Summary */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-8 mt-12">
        <h2 className="text-2xl font-bold mb-4">2030 Agenda: Transforming Our World</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Global Challenges Addressed:</h3>
            <ul className="space-y-2 text-green-100">
              <li>• Poverty and hunger elimination</li>
              <li>• Quality education and healthcare for all</li>
              <li>• Gender equality and social inclusion</li>
              <li>• Climate action and environmental protection</li>
              <li>• Peace, justice and strong institutions</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Key Principles:</h3>
            <ul className="space-y-2 text-green-100">
              <li>• Leave no one behind</li>
              <li>• Integrated and indivisible goals</li>
              <li>• Partnership and collaboration</li>
              <li>• Accountability and transparency</li>
              <li>• Sustainable development for all</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Unit Summary */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-4">Unit III Summary</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Core Concepts Mastered:</h3>
            <ul className="space-y-2 text-indigo-100">
              <li>• Global governance systems and structures</li>
              <li>• Human rights education principles</li>
              <li>• Equality, dignity, and justice frameworks</li>
              <li>• Peace and non-violent conflict resolution</li>
              <li>• Environmental awareness and sustainability</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Global Action Framework:</h3>
            <ul className="space-y-2 text-indigo-100">
              <li>• UN Sustainable Development Goals (17 SDGs)</li>
              <li>• International cooperation mechanisms</li>
              <li>• Rights-based approach to development</li>
              <li>• Environmental stewardship principles</li>
              <li>• Peaceful coexistence strategies</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unit3Notes;