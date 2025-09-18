import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, Book, Award, TrendingUp, Clock, Target, BarChart3 } from 'lucide-react';

interface ProgressData {
  unitsCompleted: number[];
  questionsAnswered: number;
  correctAnswers: number;
  studyTime: number;
  lastStudyDate: string;
  achievements: string[];
}

const ProgressTracker = () => {
  const [progressData, setProgressData] = useState<ProgressData>({
    unitsCompleted: [],
    questionsAnswered: 0,
    correctAnswers: 0,
    studyTime: 0,
    lastStudyDate: new Date().toISOString().split('T')[0],
    achievements: []
  });

  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'all'>('week');

  const units = [
    {
      id: 1,
      title: 'Unit I: Introduction to Citizenship',
      topics: 4,
      estimatedTime: '10 hours',
      difficulty: 'Beginner',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 2,
      title: 'Unit II: Attributes and Aims',
      topics: 4,
      estimatedTime: '10 hours', 
      difficulty: 'Intermediate',
      color: 'from-indigo-500 to-purple-600'
    },
    {
      id: 3,
      title: 'Unit III: Global Systems',
      topics: 4,
      estimatedTime: '10 hours',
      difficulty: 'Advanced',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const achievements = [
    {
      id: 'first_steps',
      title: 'First Steps',
      description: 'Complete your first unit',
      icon: '🎯',
      unlocked: progressData.unitsCompleted.length > 0
    },
    {
      id: 'knowledge_seeker',
      title: 'Knowledge Seeker',
      description: 'Answer 25 practice questions',
      icon: '📚',
      unlocked: progressData.questionsAnswered >= 25
    },
    {
      id: 'accuracy_ace',
      title: 'Accuracy Ace',
      description: 'Achieve 80% accuracy in practice',
      icon: '🎪',
      unlocked: progressData.questionsAnswered > 0 && (progressData.correctAnswers / progressData.questionsAnswered) >= 0.8
    },
    {
      id: 'dedicated_learner',
      title: 'Dedicated Learner',
      description: 'Study for 5 hours total',
      icon: '⏰',
      unlocked: progressData.studyTime >= 300 // 5 hours in minutes
    },
    {
      id: 'global_citizen',
      title: 'Global Citizen',
      description: 'Complete all three units',
      icon: '🌍',
      unlocked: progressData.unitsCompleted.length === 3
    },
    {
      id: 'master_scholar',
      title: 'Master Scholar',
      description: 'Answer 100+ questions with 90% accuracy',
      icon: '🏆',
      unlocked: progressData.questionsAnswered >= 100 && (progressData.correctAnswers / progressData.questionsAnswered) >= 0.9
    }
  ];

  // Simulate some progress data (in a real app, this would come from a backend)
  useEffect(() => {
    const simulatedProgress: ProgressData = {
      unitsCompleted: [1, 2], // Units 1 and 2 completed
      questionsAnswered: 35,
      correctAnswers: 28,
      studyTime: 420, // 7 hours in minutes
      lastStudyDate: new Date().toISOString().split('T')[0],
      achievements: ['first_steps', 'knowledge_seeker', 'dedicated_learner']
    };
    setProgressData(simulatedProgress);
  }, []);

  const getCompletionPercentage = () => {
    return Math.round((progressData.unitsCompleted.length / units.length) * 100);
  };

  const getAccuracyPercentage = () => {
    if (progressData.questionsAnswered === 0) return 0;
    return Math.round((progressData.correctAnswers / progressData.questionsAnswered) * 100);
  };

  const formatStudyTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getStudyStreak = () => {
    // Simulated study streak calculation
    return 5;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Learning Progress</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Track your journey through Global Citizenship Education and celebrate your achievements.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-indigo-100 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{getCompletionPercentage()}%</div>
          <div className="text-sm text-gray-600">Course Complete</div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-indigo-100 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
            <Target className="h-6 w-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{getAccuracyPercentage()}%</div>
          <div className="text-sm text-gray-600">Accuracy Rate</div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-indigo-100 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
            <Clock className="h-6 w-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{formatStudyTime(progressData.studyTime)}</div>
          <div className="text-sm text-gray-600">Study Time</div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-indigo-100 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{getStudyStreak()}</div>
          <div className="text-sm text-gray-600">Day Streak</div>
        </div>
      </div>

      {/* Unit Progress */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-indigo-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Unit Progress</h2>
        <div className="space-y-6">
          {units.map((unit) => {
            const isCompleted = progressData.unitsCompleted.includes(unit.id);
            const isInProgress = !isCompleted && progressData.unitsCompleted.includes(unit.id - 1);
            
            return (
              <div key={unit.id} className="flex items-center space-x-6">
                <div className="flex-shrink-0">
                  {isCompleted ? (
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                  ) : isInProgress ? (
                    <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                      <Circle className="h-6 w-6 text-white animate-pulse" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                      <Circle className="h-6 w-6 text-gray-500" />
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{unit.title}</h3>
                    <span className={`text-sm px-3 py-1 rounded-full ${
                      isCompleted ? 'bg-green-100 text-green-800' :
                      isInProgress ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {isCompleted ? 'Completed' : isInProgress ? 'In Progress' : 'Not Started'}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>{unit.topics} topics</span>
                    <span>•</span>
                    <span>{unit.estimatedTime}</span>
                    <span>•</span>
                    <span>{unit.difficulty}</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                    <div 
                      className={`bg-gradient-to-r ${unit.color} h-2 rounded-full transition-all duration-500`}
                      style={{ 
                        width: isCompleted ? '100%' : isInProgress ? '50%' : '0%' 
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Analytics */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-indigo-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Performance Analytics</h2>
            <BarChart3 className="h-6 w-6 text-indigo-600" />
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Questions Answered</span>
                <span className="text-sm font-bold text-gray-900">{progressData.questionsAnswered}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                  style={{ width: `${Math.min((progressData.questionsAnswered / 100) * 100, 100)}%` }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Correct Answers</span>
                <span className="text-sm font-bold text-gray-900">{progressData.correctAnswers}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-teal-600 h-2 rounded-full"
                  style={{ width: `${Math.min((progressData.correctAnswers / progressData.questionsAnswered) * 100, 100)}%` }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Study Time</span>
                <span className="text-sm font-bold text-gray-900">{formatStudyTime(progressData.studyTime)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-600 h-2 rounded-full"
                  style={{ width: `${Math.min((progressData.studyTime / 1800) * 100, 100)}%` }} // 30 hours total
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-indigo-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Study Recommendations</h2>
            <Book className="h-6 w-6 text-indigo-600" />
          </div>
          
          <div className="space-y-4">
            {progressData.unitsCompleted.length < 3 && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-1">Next Unit to Study</h3>
                <p className="text-blue-800 text-sm">
                  {progressData.unitsCompleted.length === 0 
                    ? "Start with Unit I: Introduction to Citizenship"
                    : progressData.unitsCompleted.length === 1
                    ? "Continue with Unit II: Attributes and Aims"
                    : "Complete Unit III: Global Systems"
                  }
                </p>
              </div>
            )}
            
            {getAccuracyPercentage() < 75 && progressData.questionsAnswered > 5 && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h3 className="font-semibold text-yellow-900 mb-1">Improve Accuracy</h3>
                <p className="text-yellow-800 text-sm">
                  Your current accuracy is {getAccuracyPercentage()}%. Review the detailed explanations after each question.
                </p>
              </div>
            )}
            
            {progressData.questionsAnswered < 25 && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-1">Practice More</h3>
                <p className="text-green-800 text-sm">
                  Try answering more practice questions to reinforce your learning and unlock achievements.
                </p>
              </div>
            )}
            
            <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
              <h3 className="font-semibold text-indigo-900 mb-1">Daily Goal</h3>
              <p className="text-indigo-800 text-sm">
                Study for 30 minutes daily to maintain your learning momentum and build a strong foundation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-indigo-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Achievements</h2>
          <Award className="h-6 w-6 text-indigo-600" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id}
              className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                achievement.unlocked
                  ? 'border-yellow-300 bg-yellow-50 shadow-lg'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="text-center">
                <div className={`text-4xl mb-3 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                  {achievement.icon}
                </div>
                <h3 className={`font-bold mb-2 ${
                  achievement.unlocked ? 'text-yellow-900' : 'text-gray-600'
                }`}>
                  {achievement.title}
                </h3>
                <p className={`text-sm ${
                  achievement.unlocked ? 'text-yellow-800' : 'text-gray-500'
                }`}>
                  {achievement.description}
                </p>
                {achievement.unlocked && (
                  <div className="mt-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Unlocked
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Study Calendar */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-4">Keep Up the Great Work!</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3">Your Progress So Far:</h3>
            <ul className="space-y-2 text-indigo-100">
              <li>• Completed {progressData.unitsCompleted.length} out of 3 units</li>
              <li>• Answered {progressData.questionsAnswered} practice questions</li>
              <li>• Maintained {getAccuracyPercentage()}% accuracy rate</li>
              <li>• Studied for {formatStudyTime(progressData.studyTime)} total</li>
              <li>• Unlocked {achievements.filter(a => a.unlocked).length} achievements</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Next Milestones:</h3>
            <ul className="space-y-2 text-indigo-100">
              {progressData.unitsCompleted.length < 3 && (
                <li>• Complete remaining {3 - progressData.unitsCompleted.length} unit(s)</li>
              )}
              {progressData.questionsAnswered < 100 && (
                <li>• Answer {100 - progressData.questionsAnswered} more questions</li>
              )}
              {getAccuracyPercentage() < 90 && (
                <li>• Improve accuracy to 90%+</li>
              )}
              <li>• Unlock all {achievements.length} achievements</li>
              <li>• Become a certified Global Citizen!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;