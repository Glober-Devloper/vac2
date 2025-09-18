import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Target, Lightbulb, Globe, Award } from 'lucide-react';

const Unit2Notes = () => {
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
      id: 'attributes-aims',
      title: 'Attributes and Aims of Global Citizenship Education',
      icon: Target,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Core Attributes of Global Citizenship Education</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Global Citizenship Education (GCE) is characterized by specific attributes that help learners 
              develop into responsible global citizens capable of addressing complex global challenges.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <h4 className="font-semibold text-blue-900 mb-2">Definition of GCE:</h4>
              <p className="text-blue-800">
                "A transformative educational approach that opens opportunities for learners to develop 
                knowledge, skills, and values they need for the 21st century."
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Attributes:</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h5 className="font-semibold text-green-900 mb-2">1. Transformative</h5>
                  <p className="text-green-800 text-sm">
                    Goes beyond knowledge transfer to transform learners' worldviews and inspire action.
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <h5 className="font-semibold text-purple-900 mb-2">2. Interdisciplinary</h5>
                  <p className="text-purple-800 text-sm">
                    Integrates multiple subjects and perspectives for holistic understanding.
                  </p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                  <h5 className="font-semibold text-indigo-900 mb-2">3. Participatory</h5>
                  <p className="text-indigo-800 text-sm">
                    Encourages active learner engagement through interactive methods.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                  <h5 className="font-semibold text-teal-900 mb-2">4. Rights-based</h5>
                  <p className="text-teal-800 text-sm">
                    Founded on human rights principles and social justice.
                  </p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <h5 className="font-semibold text-orange-900 mb-2">5. Contextual</h5>
                  <p className="text-orange-800 text-sm">
                    Adapts to local contexts while maintaining global perspectives.
                  </p>
                </div>
                <div className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                  <h5 className="font-semibold text-pink-900 mb-2">6. Action-oriented</h5>
                  <p className="text-pink-800 text-sm">
                    Motivates learners to take concrete steps for positive change.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Primary Aims of GCE:</h4>
            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">1. Develop Global Consciousness</h5>
                <p className="text-gray-700 text-sm mb-2">Help learners understand global interconnectedness:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Recognition of global challenges and opportunities</li>
                  <li>• Understanding of interdependence among nations</li>
                  <li>• Awareness of local-global connections</li>
                  <li>• Appreciation of diversity and commonalities</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">2. Foster Critical Thinking</h5>
                <p className="text-gray-700 text-sm mb-2">Enable learners to analyze complex issues:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Question assumptions and biases</li>
                  <li>• Evaluate multiple perspectives</li>
                  <li>• Analyze cause-effect relationships</li>
                  <li>• Make informed decisions</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">3. Promote Active Citizenship</h5>
                <p className="text-gray-700 text-sm mb-2">Encourage responsible participation:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Local and global civic engagement</li>
                  <li>• Advocacy for social justice</li>
                  <li>• Collaboration across differences</li>
                  <li>• Sustainable lifestyle choices</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-900 mb-2">Practical Example:</h4>
              <p className="text-yellow-800 text-sm">
                A GCE program might study climate change by examining local environmental impacts, 
                understanding global causes, analyzing different countries' responses, and developing 
                action plans for both individual and community-level changes.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'problem-solving',
      title: 'Problem Solving, Critical Thinking and Creativity',
      icon: Lightbulb,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">21st Century Skills for Global Citizens</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              In our interconnected world, global citizens need advanced cognitive skills to navigate 
              complex challenges and contribute to solutions that benefit humanity.
            </p>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Problem-Solving Skills</h4>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
              <p className="text-blue-800">
                Problem-solving is the process of identifying issues, analyzing causes, generating solutions, 
                and implementing effective strategies to address challenges.
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h5 className="font-semibold text-gray-900 mb-3">Problem-Solving Process:</h5>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <div>
                      <h6 className="font-medium text-gray-900">Identify the Problem</h6>
                      <p className="text-gray-600 text-sm">Clearly define what needs to be solved</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <div>
                      <h6 className="font-medium text-gray-900">Gather Information</h6>
                      <p className="text-gray-600 text-sm">Collect relevant data and perspectives</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                    <div>
                      <h6 className="font-medium text-gray-900">Generate Solutions</h6>
                      <p className="text-gray-600 text-sm">Brainstorm multiple possible approaches</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                    <div>
                      <h6 className="font-medium text-gray-900">Evaluate Options</h6>
                      <p className="text-gray-600 text-sm">Assess pros and cons of each solution</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-bold">5</div>
                    <div>
                      <h6 className="font-medium text-gray-900">Implement Solution</h6>
                      <p className="text-gray-600 text-sm">Put the best option into action</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center text-sm font-bold">6</div>
                    <div>
                      <h6 className="font-medium text-gray-900">Evaluate Results</h6>
                      <p className="text-gray-600 text-sm">Assess effectiveness and adjust</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Critical Thinking</h4>
            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
              <p className="text-green-800">
                Critical thinking is the ability to analyze information objectively, evaluate arguments, 
                and make reasoned judgments based on evidence and logic.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-gray-900 mb-3">Elements of Critical Thinking:</h5>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Analysis - Breaking down complex information</li>
                  <li>• Evaluation - Judging credibility and quality</li>
                  <li>• Inference - Drawing logical conclusions</li>
                  <li>• Interpretation - Understanding meaning</li>
                  <li>• Explanation - Communicating reasoning</li>
                  <li>• Self-regulation - Monitoring own thinking</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-gray-900 mb-3">Critical Thinking Skills:</h5>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Questioning assumptions</li>
                  <li>• Identifying bias and prejudice</li>
                  <li>• Recognizing logical fallacies</li>
                  <li>• Evaluating evidence quality</li>
                  <li>• Considering alternative viewpoints</li>
                  <li>• Making informed decisions</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Creativity in Solution Generation</h4>
            <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-4">
              <p className="text-purple-800">
                Creativity involves generating novel and useful ideas to address challenges in 
                innovative ways, essential for solving complex global problems.
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Creative Thinking Techniques:</h5>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Brainstorming</h6>
                    <p className="text-gray-600 text-sm">Generate many ideas without judgment</p>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Mind Mapping</h6>
                    <p className="text-gray-600 text-sm">Visual representation of connections</p>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Lateral Thinking</h6>
                    <p className="text-gray-600 text-sm">Approach problems from new angles</p>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-800 mb-1">Design Thinking</h6>
                    <p className="text-gray-600 text-sm">Human-centered problem solving</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h4 className="font-semibold text-orange-900 mb-2">Real-world Application:</h4>
              <p className="text-orange-800 text-sm mb-2">
                <strong>Global Challenge:</strong> Plastic pollution in oceans
              </p>
              <p className="text-orange-800 text-sm">
                <strong>Solution Process:</strong> Students research the problem, analyze causes (consumption patterns, 
                waste management), think critically about existing solutions, and creatively develop innovative 
                approaches like biodegradable alternatives or community recycling programs.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'multiculturalism',
      title: 'Knowledge and Multi-culturalism',
      icon: Globe,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Understanding Multi-culturalism in Global Context</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Multi-culturalism recognizes, respects, and values the diversity of cultures within society, 
              promoting equal participation and mutual understanding across different cultural groups.
            </p>

            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-6">
              <h4 className="font-semibold text-indigo-900 mb-2">Definition:</h4>
              <p className="text-indigo-800">
                "Multi-culturalism is the co-existence of diverse cultures, where culture includes racial, 
                religious, or cultural groups and is manifested in customary behaviors, cultural assumptions 
                and values, patterns of thinking, and communicative styles."
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Types of Knowledge in Multi-cultural Context:</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h5 className="font-semibold text-blue-900 mb-2">1. Cultural Knowledge</h5>
                  <ul className="text-blue-800 text-sm space-y-1">
                    <li>• Traditions and customs</li>
                    <li>• Languages and communication styles</li>
                    <li>• Religious and spiritual practices</li>
                    <li>• Arts, literature, and music</li>
                  </ul>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h5 className="font-semibold text-green-900 mb-2">2. Social Knowledge</h5>
                  <ul className="text-green-800 text-sm space-y-1">
                    <li>• Social structures and hierarchies</li>
                    <li>• Family systems and relationships</li>
                    <li>• Community organization patterns</li>
                    <li>• Conflict resolution methods</li>
                  </ul>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <h5 className="font-semibold text-purple-900 mb-2">3. Historical Knowledge</h5>
                  <ul className="text-purple-800 text-sm space-y-1">
                    <li>• Migration patterns and diaspora</li>
                    <li>• Colonial and post-colonial experiences</li>
                    <li>• Struggles for rights and recognition</li>
                    <li>• Contributions to global civilization</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <h5 className="font-semibold text-orange-900 mb-2">4. Contemporary Knowledge</h5>
                  <ul className="text-orange-800 text-sm space-y-1">
                    <li>• Current challenges and opportunities</li>
                    <li>• Integration and adaptation strategies</li>
                    <li>• Cross-cultural innovations</li>
                    <li>• Global cultural exchanges</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Benefits of Multi-cultural Knowledge:</h4>
            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Individual Benefits</h5>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Enhanced cognitive flexibility</li>
                    <li>• Improved problem-solving abilities</li>
                    <li>• Greater empathy and understanding</li>
                    <li>• Expanded worldview and perspectives</li>
                  </ul>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Better communication skills</li>
                    <li>• Increased creativity and innovation</li>
                    <li>• Reduced prejudice and bias</li>
                    <li>• Enhanced global competence</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Societal Benefits</h5>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Social cohesion and harmony</li>
                    <li>• Economic growth and innovation</li>
                    <li>• Cultural enrichment and diversity</li>
                    <li>• Peaceful conflict resolution</li>
                  </ul>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Democratic participation</li>
                    <li>• Global competitiveness</li>
                    <li>• Sustainable development</li>
                    <li>• Human rights protection</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Challenges in Multi-cultural Societies:</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h5 className="font-semibold text-red-900 mb-2">Potential Challenges</h5>
                <ul className="text-red-800 text-sm space-y-1">
                  <li>• Communication barriers</li>
                  <li>• Cultural misunderstandings</li>
                  <li>• Integration difficulties</li>
                  <li>• Identity conflicts</li>
                  <li>• Discrimination and prejudice</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h5 className="font-semibold text-green-900 mb-2">Solutions & Strategies</h5>
                <ul className="text-green-800 text-sm space-y-1">
                  <li>• Inter-cultural dialogue programs</li>
                  <li>• Cultural competency training</li>
                  <li>• Inclusive policies and practices</li>
                  <li>• Celebration of diversity</li>
                  <li>• Educational reforms</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-900 mb-2">India as a Multi-cultural Example:</h4>
              <p className="text-yellow-800 text-sm">
                India exemplifies successful multi-culturalism with its "Unity in Diversity" philosophy. 
                The country accommodates hundreds of languages, multiple religions, and diverse cultural 
                practices while maintaining national unity. This model demonstrates how different cultures 
                can coexist and enrich each other while contributing to a shared national identity.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'value-inculcation',
      title: 'Value Inculcation and Accountability of Knowledge',
      icon: Award,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Value Inculcation in Global Citizenship Education</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Value inculcation involves the systematic development of moral principles, ethical standards, 
              and positive attitudes that guide behavior and decision-making in global citizenship.
            </p>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
              <h4 className="font-semibold text-green-900 mb-2">Purpose of Value Inculcation:</h4>
              <p className="text-green-800">
                "To develop individuals who not only possess knowledge and skills but also demonstrate 
                ethical behavior, social responsibility, and commitment to human welfare."
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Core Values for Global Citizens:</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h5 className="font-semibold text-blue-900 mb-2">Universal Values</h5>
                  <ul className="text-blue-800 text-sm space-y-1">
                    <li>• Respect for human dignity</li>
                    <li>• Equality and non-discrimination</li>
                    <li>• Justice and fairness</li>
                    <li>• Peace and non-violence</li>
                    <li>• Compassion and empathy</li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <h5 className="font-semibold text-purple-900 mb-2">Democratic Values</h5>
                  <ul className="text-purple-800 text-sm space-y-1">
                    <li>• Freedom of expression</li>
                    <li>• Participation and inclusion</li>
                    <li>• Accountability and transparency</li>
                    <li>• Rule of law</li>
                    <li>• Civic responsibility</li>
                  </ul>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                  <h5 className="font-semibold text-teal-900 mb-2">Environmental Values</h5>
                  <ul className="text-teal-800 text-sm space-y-1">
                    <li>• Sustainability and stewardship</li>
                    <li>• Conservation of resources</li>
                    <li>• Respect for nature</li>
                    <li>• Intergenerational responsibility</li>
                    <li>• Ecological consciousness</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <h5 className="font-semibold text-orange-900 mb-2">Social Values</h5>
                  <ul className="text-orange-800 text-sm space-y-1">
                    <li>• Cooperation and collaboration</li>
                    <li>• Cultural appreciation</li>
                    <li>• Social justice</li>
                    <li>• Community service</li>
                    <li>• Global solidarity</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Methods of Value Inculcation:</h4>
            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">1. Experiential Learning</h5>
                <p className="text-gray-700 text-sm mb-2">Learning through direct experience and reflection:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Community service projects</li>
                  <li>• Cultural exchange programs</li>
                  <li>• Environmental conservation activities</li>
                  <li>• Volunteer work with NGOs</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">2. Role Modeling</h5>
                <p className="text-gray-700 text-sm mb-2">Learning through observing and emulating positive examples:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Teachers demonstrating values in action</li>
                  <li>• Study of historical and contemporary heroes</li>
                  <li>• Peer leadership opportunities</li>
                  <li>• Community leader interactions</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">3. Reflective Practices</h5>
                <p className="text-gray-700 text-sm mb-2">Encouraging self-examination and critical thinking:</p>
                <ul className="text-gray-600 text-sm space-y-1 ml-4">
                  <li>• Journaling and self-assessment</li>
                  <li>• Group discussions and debates</li>
                  <li>• Case study analysis</li>
                  <li>• Moral dilemma exploration</li>
                </ul>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">Accountability of Knowledge</h4>
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-4">
              <p className="text-indigo-800">
                Accountability of knowledge refers to the responsible use of knowledge for the benefit 
                of humanity, recognizing that knowledge comes with moral obligations and social responsibility.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-gray-900 mb-3">Principles of Knowledge Accountability:</h5>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Use knowledge for positive impact</li>
                  <li>• Consider consequences of actions</li>
                  <li>• Share knowledge for common good</li>
                  <li>• Respect intellectual property</li>
                  <li>• Acknowledge sources and limitations</li>
                  <li>• Prevent misuse of information</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h5 className="font-semibold text-gray-900 mb-3">Ways to Demonstrate Accountability:</h5>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Evidence-based decision making</li>
                  <li>• Ethical research practices</li>
                  <li>• Transparent communication</li>
                  <li>• Continuous learning and updating</li>
                  <li>• Mentoring and teaching others</li>
                  <li>• Addressing misinformation</li>
                </ul>
              </div>
            </div>

            <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
              <h4 className="font-semibold text-pink-900 mb-2">Integrated Example:</h4>
              <p className="text-pink-800 text-sm mb-2">
                <strong>Scenario:</strong> A student learns about water scarcity issues globally.
              </p>
              <p className="text-pink-800 text-sm">
                <strong>Value-based Response:</strong> The student not only understands the technical aspects 
                but also develops empathy for affected communities, takes responsibility by conserving water, 
                educates others about the issue, and advocates for sustainable water policies. This demonstrates 
                how knowledge accountability transforms information into positive action guided by values.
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
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Unit II: Attributes and Aims of Global Citizenship Education</h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Explore the essential characteristics, objectives, and methods of Global Citizenship Education, 
          including skill development, multi-cultural understanding, and value-based learning.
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
        <h2 className="text-2xl font-bold mb-4">Unit II Summary</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Key Learning Outcomes:</h3>
            <ul className="space-y-2 text-indigo-100">
              <li>• Understanding GCE attributes and aims</li>
              <li>• Developing problem-solving and critical thinking</li>
              <li>• Appreciating multi-cultural knowledge</li>
              <li>• Inculcating values and accountability</li>
              <li>• Applying creativity in solution generation</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Essential Skills Developed:</h3>
            <ul className="space-y-2 text-indigo-100">
              <li>• Critical analysis and evaluation</li>
              <li>• Creative problem-solving</li>
              <li>• Cultural competency</li>
              <li>• Ethical decision-making</li>
              <li>• Collaborative thinking</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unit2Notes;