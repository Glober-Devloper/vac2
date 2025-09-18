import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, Award, RotateCcw, TrendingUp } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  unit: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const ExamPrep = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [testMode, setTestMode] = useState<'practice' | 'timed' | null>(null);

  const questions: Question[] = [
    // Unit I Questions
    {
      id: 1,
      question: "What does 'Vasudhaiva Kutumbakam' mean in the context of global citizenship?",
      options: [
        "The world is divided into nations",
        "The world is one family",
        "Every country is independent",
        "Global trade is important"
      ],
      correctAnswer: 1,
      explanation: "'Vasudhaiva Kutumbakam' is an ancient Sanskrit phrase meaning 'The world is one family.' This concept from the Upanishads embodies the essence of global citizenship by viewing all humanity as one extended family, emphasizing unity and shared responsibility.",
      unit: "Unit I",
      difficulty: 'easy'
    },
    {
      id: 2,
      question: "Which of the following is NOT a component of legal citizenship?",
      options: [
        "Right to vote",
        "Duty to pay taxes", 
        "Freedom of movement",
        "Personal preferences in food"
      ],
      correctAnswer: 3,
      explanation: "Personal preferences in food are individual choices and not related to legal citizenship. Legal citizenship involves formal rights (like voting, freedom of movement) and duties (like paying taxes) that establish the relationship between an individual and the state.",
      unit: "Unit I",
      difficulty: 'easy'
    },
    {
      id: 3,
      question: "According to UNESCO, which dimension of Global Citizenship Education focuses on 'values, attitudes, and social skills'?",
      options: [
        "Cognitive dimension",
        "Socio-emotional dimension", 
        "Behavioral dimension",
        "Cultural dimension"
      ],
      correctAnswer: 1,
      explanation: "The socio-emotional dimension of Global Citizenship Education focuses on values, attitudes, and social skills such as empathy, solidarity, respect for diversity, and appreciation of different perspectives.",
      unit: "Unit I",
      difficulty: 'medium'
    },
    {
      id: 4,
      question: "What is the primary difference between 'Active Citizenship' and 'Legal Citizenship'?",
      options: [
        "Active citizenship involves paying more taxes",
        "Legal citizenship is only for adults",
        "Active citizenship involves engaged participation in civic activities", 
        "There is no difference between them"
      ],
      correctAnswer: 2,
      explanation: "Active citizenship goes beyond legal status and involves engaged participation in civic activities and community life. While legal citizenship establishes formal membership in a state, active citizenship emphasizes actual involvement in democratic processes and community development.",
      unit: "Unit I",
      difficulty: 'medium'
    },
    {
      id: 5,
      question: "Which Indian philosophical principle emphasizes non-violence and is fundamental to global citizenship?",
      options: [
        "Dharma",
        "Karma",
        "Ahimsa",
        "Moksha"
      ],
      correctAnswer: 2,
      explanation: "Ahimsa (non-violence) is a core principle of Indian philosophy that extends beyond physical harm to include respect for all living beings, peaceful conflict resolution, environmental protection, and social harmony - all essential for global citizenship.",
      unit: "Unit I",
      difficulty: 'medium'
    },

    // Unit II Questions
    {
      id: 6,
      question: "Which of the following is a key attribute of Global Citizenship Education?",
      options: [
        "Focuses only on local issues",
        "Is transformative and interdisciplinary",
        "Excludes cultural perspectives",
        "Avoids controversial topics"
      ],
      correctAnswer: 1,
      explanation: "Global Citizenship Education is transformative (changing worldviews), interdisciplinary (integrating multiple subjects), participatory, rights-based, contextual, and action-oriented. It does not avoid global issues or exclude cultural perspectives.",
      unit: "Unit II",
      difficulty: 'easy'
    },
    {
      id: 7,
      question: "In the problem-solving process, what comes after 'gathering information'?",
      options: [
        "Implement solution",
        "Identify the problem",
        "Generate solutions",
        "Evaluate results"
      ],
      correctAnswer: 2,
      explanation: "The problem-solving process follows this sequence: 1) Identify the problem, 2) Gather information, 3) Generate solutions, 4) Evaluate options, 5) Implement solution, 6) Evaluate results. After gathering information, the next step is to generate multiple possible solutions.",
      unit: "Unit II",
      difficulty: 'easy'
    },
    {
      id: 8,
      question: "Critical thinking involves all of the following EXCEPT:",
      options: [
        "Analyzing information objectively",
        "Accepting information without question",
        "Evaluating arguments based on evidence",
        "Making reasoned judgments"
      ],
      correctAnswer: 1,
      explanation: "Critical thinking involves objective analysis, evidence-based evaluation, and reasoned judgment. It specifically requires questioning information rather than accepting it without examination. Critical thinkers challenge assumptions and seek evidence.",
      unit: "Unit II",
      difficulty: 'medium'
    },
    {
      id: 9,
      question: "Multi-culturalism in global citizenship education promotes:",
      options: [
        "Dominance of one culture over others",
        "Segregation of different cultural groups",
        "Recognition and respect for cultural diversity",
        "Elimination of cultural differences"
      ],
      correctAnswer: 2,
      explanation: "Multi-culturalism promotes recognition, respect, and valuing of cultural diversity. It encourages equal participation and mutual understanding across different cultural groups while maintaining the richness of diverse cultural traditions.",
      unit: "Unit II",
      difficulty: 'medium'
    },
    {
      id: 10,
      question: "Which method of value inculcation involves learning through direct experience and reflection?",
      options: [
        "Theoretical learning",
        "Experiential learning",
        "Memorization",
        "Passive observation"
      ],
      correctAnswer: 1,
      explanation: "Experiential learning involves learning through direct experience and reflection, such as community service projects, cultural exchange programs, and volunteer work. This hands-on approach helps internalize values more effectively than theoretical learning alone.",
      unit: "Unit II",
      difficulty: 'easy'
    },

    // Unit III Questions
    {
      id: 11,
      question: "Which organization is primarily responsible for maintaining international peace and security?",
      options: [
        "World Bank",
        "International Monetary Fund",
        "United Nations",
        "World Health Organization"
      ],
      correctAnswer: 2,
      explanation: "The United Nations (UN) is the primary international organization responsible for maintaining international peace and security. It provides a forum for international cooperation and conflict resolution among nations.",
      unit: "Unit III",
      difficulty: 'easy'
    },
    {
      id: 12,
      question: "Human Rights Education aims to achieve all of the following EXCEPT:",
      options: [
        "Build a universal culture of human rights",
        "Promote intolerance and discrimination",
        "Share knowledge about rights and responsibilities",
        "Mold attitudes toward respecting human dignity"
      ],
      correctAnswer: 1,
      explanation: "Human Rights Education specifically works against intolerance and discrimination. Its goals include building a universal culture of human rights, sharing knowledge about rights and responsibilities, and developing attitudes that respect human dignity.",
      unit: "Unit III",
      difficulty: 'easy'
    },
    {
      id: 13,
      question: "What is the difference between 'negative peace' and 'positive peace'?",
      options: [
        "Negative peace is bad, positive peace is good",
        "Negative peace is absence of conflict, positive peace includes justice and equality",
        "Negative peace lasts longer than positive peace",
        "There is no real difference between them"
      ],
      correctAnswer: 1,
      explanation: "Negative peace refers to the mere absence of direct violence and conflict, while positive peace includes the presence of justice, equality, human rights, and conditions that allow people to live with dignity and security.",
      unit: "Unit III",
      difficulty: 'medium'
    },
    {
      id: 14,
      question: "How many Sustainable Development Goals (SDGs) were adopted by the UN in 2015?",
      options: [
        "15 goals",
        "17 goals",
        "20 goals",
        "25 goals"
      ],
      correctAnswer: 1,
      explanation: "The United Nations adopted 17 Sustainable Development Goals (SDGs) in 2015 as part of the 2030 Agenda for Sustainable Development. These goals provide a blueprint for peace and prosperity for people and the planet.",
      unit: "Unit III",
      difficulty: 'easy'
    },
    {
      id: 15,
      question: "Which SDG specifically focuses on 'Climate Action'?",
      options: [
        "SDG 12",
        "SDG 13",
        "SDG 14",
        "SDG 15"
      ],
      correctAnswer: 1,
      explanation: "SDG 13 focuses on 'Climate Action' - taking urgent action to combat climate change and its impacts. SDG 12 is about responsible consumption, SDG 14 is about life below water, and SDG 15 is about life on land.",
      unit: "Unit III",
      difficulty: 'easy'
    },

    // Additional challenging questions
    {
      id: 16,
      question: "Which approach to conflict resolution focuses on healing and making amends rather than punishment?",
      options: [
        "Retributive justice",
        "Restorative justice",
        "Distributive justice",
        "Procedural justice"
      ],
      correctAnswer: 1,
      explanation: "Restorative justice focuses on healing, acknowledging harm and responsibility, making amends to those affected, preventing future occurrences, and rebuilding community relationships rather than simply punishing wrongdoers.",
      unit: "Unit III",
      difficulty: 'medium'
    },
    {
      id: 17,
      question: "In the context of knowledge accountability, what does it mean to 'use knowledge for positive impact'?",
      options: [
        "Only sharing knowledge with friends",
        "Using knowledge to gain personal advantage",
        "Applying knowledge to benefit humanity and society",
        "Keeping knowledge secret from others"
      ],
      correctAnswer: 2,
      explanation: "Knowledge accountability means using knowledge responsibly for the benefit of humanity and society. This includes considering the consequences of actions, sharing knowledge for the common good, and preventing the misuse of information.",
      unit: "Unit II",
      difficulty: 'hard'
    },
    {
      id: 18,
      question: "According to Gandhi's philosophy, Satyagraha means:",
      options: [
        "Passive resistance",
        "Violence for a good cause",
        "Truth-force or holding firmly to truth",
        "Political revolution"
      ],
      correctAnswer: 2,
      explanation: "Satyagraha, developed by Mahatma Gandhi, means 'truth-force' or 'holding firmly to truth.' It is not passive resistance but active resistance to injustice through non-violent means, based on truth, love, and moral force.",
      unit: "Unit I",
      difficulty: 'hard'
    },
    {
      id: 19,
      question: "Which of the following best describes 'procedural justice'?",
      options: [
        "Fair distribution of resources",
        "Equal outcomes for all people",
        "Fair processes and procedures in decision-making",
        "Punishment fitting the crime"
      ],
      correctAnswer: 2,
      explanation: "Procedural justice refers to the fairness of the processes and procedures used in decision-making, including impartial legal proceedings, transparent decision-making, and due process protection, regardless of outcomes.",
      unit: "Unit III",
      difficulty: 'hard'
    },
    {
      id: 20,
      question: "The concept of 'Unity in Diversity' in India demonstrates:",
      options: [
        "All cultures should become the same",
        "Different cultures cannot coexist",
        "Successful multi-culturalism with shared national identity",
        "Cultural differences cause problems"
      ],
      correctAnswer: 2,
      explanation: "India's 'Unity in Diversity' philosophy demonstrates successful multi-culturalism where different cultures coexist and enrich each other while contributing to a shared national identity, accommodating hundreds of languages, multiple religions, and diverse cultural practices.",
      unit: "Unit II",
      difficulty: 'hard'
    },

    // More practice questions across all units
    {
      id: 21,
      question: "The primary purpose of citizenship education in India is to:",
      options: [
        "Teach only about Indian history",
        "Develop informed, responsible, participating citizens",
        "Focus exclusively on academic achievement",
        "Promote competition among students"
      ],
      correctAnswer: 1,
      explanation: "Citizenship education in India aims to develop informed, responsible, and participating citizens who understand democratic values and can contribute effectively to society, promoting unity, harmony, and national pride.",
      unit: "Unit I",
      difficulty: 'medium'
    },
    {
      id: 22,
      question: "Which creative thinking technique involves approaching problems from new and different angles?",
      options: [
        "Brainstorming",
        "Mind mapping",
        "Lateral thinking",
        "Linear thinking"
      ],
      correctAnswer: 2,
      explanation: "Lateral thinking, coined by Edward de Bono, involves approaching problems from new and different angles, breaking away from traditional logical thinking patterns to find creative solutions.",
      unit: "Unit II",
      difficulty: 'medium'
    },
    {
      id: 23,
      question: "Which type of citizenship involves a sense of belonging to a cultural community?",
      options: [
        "Legal citizenship",
        "Active citizenship",
        "Cultural citizenship",
        "Economic citizenship"
      ],
      correctAnswer: 2,
      explanation: "Cultural citizenship refers to the sense of belonging to a cultural community and shared identity, involving cultural practices, traditions, language, and collective memory that bind people together.",
      unit: "Unit I",
      difficulty: 'medium'
    },
    {
      id: 24,
      question: "Environmental awareness in global citizenship involves understanding:",
      options: [
        "Only local environmental issues",
        "The impact of human activities on the natural environment",
        "Economic benefits of industrialization only",
        "Political aspects of environmental policies only"
      ],
      correctAnswer: 1,
      explanation: "Environmental awareness involves understanding the natural environment and the impact of human activities on it, along with developing knowledge, skills, and commitment to address environmental challenges at local and global levels.",
      unit: "Unit III",
      difficulty: 'easy'
    },
    {
      id: 25,
      question: "The mediation process in conflict resolution involves:",
      options: [
        "Imposing solutions on conflicting parties",
        "A neutral third party helping parties reach agreement",
        "Avoiding the conflict altogether",
        "Taking sides in the dispute"
      ],
      correctAnswer: 1,
      explanation: "Mediation involves a neutral third party helping conflicting parties reach agreement by facilitating communication, identifying common interests, and generating mutually acceptable solutions while preserving relationships.",
      unit: "Unit III",
      difficulty: 'medium'
    }
  ];

  // Filter questions based on selected unit and difficulty
  const getFilteredQuestions = () => {
    let filtered = [...questions];
    
    if (selectedUnit) {
      filtered = filtered.filter(q => q.unit === selectedUnit);
    }
    
    if (selectedDifficulty) {
      filtered = filtered.filter(q => q.difficulty === selectedDifficulty);
    }
    
    return filtered;
  };

  const filteredQuestions = getFilteredQuestions();
  const currentQuestion = filteredQuestions[currentQuestionIndex];

  // Timer effect
  useEffect(() => {
    if (timerActive && timeRemaining > 0) {
      const timer = setTimeout(() => setTimeRemaining(timeRemaining - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timerActive && timeRemaining === 0) {
      handleSubmit();
    }
  }, [timerActive, timeRemaining]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResults) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: answerIndex
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
    setTimerActive(false);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setTimerActive(false);
    setTimeRemaining(0);
    setTestMode(null);
  };

  const startTest = (mode: 'practice' | 'timed') => {
    setTestMode(mode);
    if (mode === 'timed') {
      setTimeRemaining(filteredQuestions.length * 60); // 1 minute per question
      setTimerActive(true);
    }
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
  };

  const calculateScore = () => {
    const answered = filteredQuestions.filter(q => selectedAnswers[q.id] !== undefined);
    const correct = answered.filter(q => selectedAnswers[q.id] === q.correctAnswer);
    return {
      total: filteredQuestions.length,
      answered: answered.length,
      correct: correct.length,
      percentage: answered.length > 0 ? Math.round((correct.length / answered.length) * 100) : 0
    };
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!testMode) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Exam Preparation</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Test your knowledge with our comprehensive question bank covering all units 
            of Global Citizenship Education.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-indigo-100 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Customize Your Practice</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Unit</label>
              <select 
                value={selectedUnit || ''} 
                onChange={(e) => setSelectedUnit(e.target.value || null)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Units</option>
                <option value="Unit I">Unit I: Introduction</option>
                <option value="Unit II">Unit II: Attributes & Aims</option>
                <option value="Unit III">Unit III: Global Systems</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Difficulty</label>
              <select 
                value={selectedDifficulty || ''} 
                onChange={(e) => setSelectedDifficulty(e.target.value || null)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Levels</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
            <p className="text-indigo-800">
              <strong>{filteredQuestions.length} questions</strong> available with your current selection
            </p>
          </div>
        </div>

        {/* Test Mode Selection */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-indigo-100 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Practice Mode</h3>
            <p className="text-gray-600 mb-6">
              Take your time to understand each question. No time pressure, 
              with detailed explanations after each answer.
            </p>
            <button
              onClick={() => startTest('practice')}
              className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Start Practice
            </button>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-indigo-100 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Timed Test</h3>
            <p className="text-gray-600 mb-6">
              Simulate exam conditions with time pressure. 
              1 minute per question with final results at the end.
            </p>
            <button
              onClick={() => startTest('timed')}
              className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Start Timed Test
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8 mt-12">
          <h2 className="text-2xl font-bold mb-6">Question Bank Statistics</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">25</div>
              <div className="text-indigo-100">Total Questions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">3</div>
              <div className="text-indigo-100">Units Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">3</div>
              <div className="text-indigo-100">Difficulty Levels</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">100%</div>
              <div className="text-indigo-100">With Explanations</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const score = calculateScore();
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-indigo-100">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Test Results</h1>
            <p className="text-lg text-gray-600">Here's how you performed</p>
          </div>

          {/* Score Summary */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">{score.correct}</div>
              <div className="text-sm text-gray-600">Correct</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">{score.answered - score.correct}</div>
              <div className="text-sm text-gray-600">Incorrect</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">{score.total - score.answered}</div>
              <div className="text-sm text-gray-600">Unanswered</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="text-2xl font-bold text-indigo-600 mb-1">{score.percentage}%</div>
              <div className="text-sm text-gray-600">Score</div>
            </div>
          </div>

          {/* Performance Message */}
          <div className={`p-6 rounded-xl mb-8 ${
            score.percentage >= 80 ? 'bg-green-50 border border-green-200' :
            score.percentage >= 60 ? 'bg-yellow-50 border border-yellow-200' :
            'bg-red-50 border border-red-200'
          }`}>
            <p className={`text-center text-lg font-medium ${
              score.percentage >= 80 ? 'text-green-900' :
              score.percentage >= 60 ? 'text-yellow-900' :
              'text-red-900'
            }`}>
              {score.percentage >= 80 ? 'Excellent! You have a strong understanding of Global Citizenship Education.' :
               score.percentage >= 60 ? 'Good work! Review the topics you missed to improve further.' :
               'Keep studying! Focus on the concepts you found challenging and try again.'}
            </p>
          </div>

          {/* Detailed Results */}
          <div className="space-y-4 mb-8">
            <h2 className="text-xl font-bold text-gray-900">Question Review</h2>
            {filteredQuestions.map((question, index) => {
              const userAnswer = selectedAnswers[question.id];
              const isCorrect = userAnswer === question.correctAnswer;
              const wasAnswered = userAnswer !== undefined;
              
              return (
                <div key={question.id} className="bg-white p-6 rounded-xl border border-gray-200">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {wasAnswered ? (
                        isCorrect ? (
                          <CheckCircle className="h-6 w-6 text-green-500" />
                        ) : (
                          <XCircle className="h-6 w-6 text-red-500" />
                        )
                      ) : (
                        <div className="h-6 w-6 rounded-full bg-gray-300" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-2">
                        Question {index + 1}: {question.question}
                      </h3>
                      <div className="space-y-1 mb-3">
                        {question.options.map((option, optionIndex) => (
                          <div 
                            key={optionIndex} 
                            className={`p-2 rounded text-sm ${
                              optionIndex === question.correctAnswer ? 'bg-green-100 text-green-800' :
                              optionIndex === userAnswer && userAnswer !== question.correctAnswer ? 'bg-red-100 text-red-800' :
                              'text-gray-700'
                            }`}
                          >
                            {String.fromCharCode(65 + optionIndex)}. {option}
                            {optionIndex === question.correctAnswer && ' ✓'}
                            {optionIndex === userAnswer && userAnswer !== question.correctAnswer && ' ✗'}
                          </div>
                        ))}
                      </div>
                      <div className="bg-blue-50 p-3 rounded text-sm text-blue-800">
                        <strong>Explanation:</strong> {question.explanation}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={handleRestart}
              className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-indigo-100 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {testMode === 'timed' ? 'Timed Test' : 'Practice Mode'}
            </h1>
            <p className="text-gray-600">
              Question {currentQuestionIndex + 1} of {filteredQuestions.length}
            </p>
          </div>
          {testMode === 'timed' && (
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-orange-600" />
              <span className={`text-lg font-bold ${timeRemaining < 300 ? 'text-red-600' : 'text-orange-600'}`}>
                {formatTime(timeRemaining)}
              </span>
            </div>
          )}
        </div>
        
        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div 
            className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / filteredQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-indigo-100 mb-6">
        <div className="flex items-start space-x-3 mb-6">
          <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
            {currentQuestionIndex + 1}
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-2 py-1 rounded">
                {currentQuestion.unit}
              </span>
              <span className={`text-sm font-medium px-2 py-1 rounded ${
                currentQuestion.difficulty === 'easy' ? 'text-green-600 bg-green-100' :
                currentQuestion.difficulty === 'medium' ? 'text-yellow-600 bg-yellow-100' :
                'text-red-600 bg-red-100'
              }`}>
                {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
              </span>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 leading-relaxed">
              {currentQuestion.question}
            </h2>
          </div>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                selectedAnswers[currentQuestion.id] === index
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                  : 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                  selectedAnswers[currentQuestion.id] === index
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-gray-400 text-gray-400'
                }`}>
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="flex-1">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Show explanation in practice mode after answering */}
        {testMode === 'practice' && selectedAnswers[currentQuestion.id] !== undefined && (
          <div className={`mt-6 p-4 rounded-lg border-2 ${
            selectedAnswers[currentQuestion.id] === currentQuestion.correctAnswer
              ? 'border-green-200 bg-green-50'
              : 'border-red-200 bg-red-50'
          }`}>
            <div className="flex items-center space-x-2 mb-2">
              {selectedAnswers[currentQuestion.id] === currentQuestion.correctAnswer ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <span className={`font-semibold ${
                selectedAnswers[currentQuestion.id] === currentQuestion.correctAnswer
                  ? 'text-green-900'
                  : 'text-red-900'
              }`}>
                {selectedAnswers[currentQuestion.id] === currentQuestion.correctAnswer ? 'Correct!' : 'Incorrect'}
              </span>
            </div>
            <p className={`text-sm ${
              selectedAnswers[currentQuestion.id] === currentQuestion.correctAnswer
                ? 'text-green-800'
                : 'text-red-800'
            }`}>
              <strong>Explanation:</strong> {currentQuestion.explanation}
            </p>
            {selectedAnswers[currentQuestion.id] !== currentQuestion.correctAnswer && (
              <p className="text-sm text-green-800 mt-2">
                <strong>Correct answer:</strong> {String.fromCharCode(65 + currentQuestion.correctAnswer)}. {currentQuestion.options[currentQuestion.correctAnswer]}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors duration-200"
        >
          Previous
        </button>

        <div className="flex space-x-3">
          {currentQuestionIndex === filteredQuestions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Submit Test
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Next
            </button>
          )}
        </div>

        <button
          onClick={handleRestart}
          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
        >
          Restart
        </button>
      </div>
    </div>
  );
};

export default ExamPrep;