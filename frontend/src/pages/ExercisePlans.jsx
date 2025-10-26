import React from 'react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Activity, Clock, Flame, AlertCircle, CheckCircle } from 'lucide-react';
import { mockExercisePlans } from '../mock';
import Navigation from '../components/Navigation';

const ExercisePlans = () => {
  const getDifficultyColor = (difficulty) => {
    if (difficulty.includes('Low')) return 'bg-green-100 text-green-700';
    if (difficulty.includes('Moderate')) return 'bg-blue-100 text-blue-700';
    return 'bg-orange-100 text-orange-700';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
              <Activity className="w-10 h-10 text-blue-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Your Exercise Plans</h1>
              <p className="text-xl text-gray-600">Safe, adaptive routines for your fitness level</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <Card className="mb-8 p-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Exercise Safely</h3>
              <p className="text-lg text-gray-700">
                These exercises are tailored to your mobility level and health conditions. 
                Always listen to your body and stop if you feel pain or discomfort.
              </p>
            </div>
          </div>
        </Card>

        {/* Exercise Plans */}
        <div className="space-y-8">
          {mockExercisePlans.map((plan) => (
            <Card key={plan.id} className="overflow-hidden border-2 hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <div className="flex gap-2 mb-3">
                      <Badge className={`${getDifficultyColor(plan.difficulty)} text-base px-3 py-1`}>
                        {plan.difficulty}
                      </Badge>
                      <Badge className="bg-white text-blue-700 text-base px-3 py-1">
                        {plan.mobilityLevel}
                      </Badge>
                    </div>
                    <h2 className="text-3xl font-bold mb-2">{plan.title}</h2>
                    <p className="text-lg opacity-90">{plan.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-2">
                      <Clock className="w-6 h-6" />
                      <span className="text-2xl font-bold">{plan.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                      <Flame className="w-5 h-5" />
                      <span className="text-lg">{plan.caloriesBurned} cal burned</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Exercises */}
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Activity className="w-6 h-6 text-blue-600" />
                    Exercise Routine
                  </h3>
                  <div className="space-y-4">
                    {plan.exercises.map((exercise, index) => (
                      <div key={index} className="border-2 border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
                              {index + 1}
                            </div>
                            <div>
                              <h4 className="text-xl font-semibold text-gray-900">{exercise.name}</h4>
                              <div className="flex gap-4 mt-2 text-base text-gray-600">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {exercise.duration}
                                </span>
                                <span className="font-medium">{exercise.reps}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <p className="text-lg text-gray-700 mb-3 ml-13 leading-relaxed">
                          {exercise.instructions}
                        </p>
                        
                        <div className="ml-13 bg-green-50 p-4 rounded-lg border border-green-200">
                          <p className="text-base font-medium text-gray-900 mb-2">Benefits:</p>
                          <ul className="space-y-1">
                            {exercise.benefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-base text-gray-700">
                                <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Safety Tips */}
                <div className="bg-orange-50 p-6 rounded-lg border-2 border-orange-200">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <AlertCircle className="w-6 h-6 text-orange-600" />
                    Important Safety Tips
                  </h3>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {plan.safetyTips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2 text-lg text-gray-700">
                        <span className="text-orange-600 font-bold mt-1">!</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Info */}
        <Card className="mt-8 p-6 bg-gradient-to-r from-green-600 to-green-700 text-white border-0">
          <h3 className="text-2xl font-semibold mb-3">Progress Tracking</h3>
          <p className="text-lg leading-relaxed opacity-90">
            Remember to log your exercise sessions in your daily check-ins. 
            Consistency is more important than intensity. Start slow and gradually increase as you feel comfortable.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default ExercisePlans;