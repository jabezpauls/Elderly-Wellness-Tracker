import React from 'react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Apple, Clock, Flame, Info } from 'lucide-react';
import { mockDietPlans } from '../mock';
import Navigation from '../components/Navigation';

const DietPlans = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <Apple className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Your Diet Plans</h1>
              <p className="text-xl text-gray-600">Personalized meals for your health needs</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <Card className="mb-8 p-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Personalized for You</h3>
              <p className="text-lg text-gray-700">
                These meal plans are designed based on your health conditions, medications, and dietary preferences. 
                All recommendations are safe and nutritionally balanced.
              </p>
            </div>
          </div>
        </Card>

        {/* Diet Plans */}
        <div className="space-y-8">
          {mockDietPlans.map((plan) => (
            <Card key={plan.id} className="overflow-hidden border-2 hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white">
                <div className="flex items-start justify-between">
                  <div>
                    <Badge className="bg-white text-green-700 mb-3 text-base px-3 py-1">
                      {plan.mealType}
                    </Badge>
                    <h2 className="text-3xl font-bold mb-2">{plan.title}</h2>
                    <p className="text-lg opacity-90">{plan.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-2">
                      <Flame className="w-6 h-6" />
                      <span className="text-2xl font-bold">{plan.calories}</span>
                    </div>
                    <p className="text-base opacity-90">calories</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Food Items */}
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Apple className="w-6 h-6 text-green-600" />
                    Ingredients
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {plan.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="text-lg font-medium text-gray-900">{item.name}</p>
                          <p className="text-base text-gray-600">{item.portion}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold text-gray-900">{item.calories}</p>
                          <p className="text-sm text-gray-500">cal</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Nutrition Info */}
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Nutrition Facts</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(plan.nutrients).map(([key, value]) => (
                      <div key={key} className="text-center p-4 bg-blue-50 rounded-lg">
                        <p className="text-2xl font-bold text-gray-900">{value}</p>
                        <p className="text-lg text-gray-600 capitalize">{key}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Instructions */}
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Clock className="w-6 h-6 text-blue-600" />
                    Preparation Instructions
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
                    {plan.instructions}
                  </p>
                </div>

                {/* Safety Notes */}
                <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-green-600" />
                    Safety Notes
                  </h3>
                  <ul className="space-y-2">
                    {plan.safetyNotes.map((note, index) => (
                      <li key={index} className="flex items-start gap-2 text-lg text-gray-700">
                        <span className="text-green-600 font-bold mt-1">✓</span>
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Info */}
        <Card className="mt-8 p-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0">
          <h3 className="text-2xl font-semibold mb-3">Need Adjustments?</h3>
          <p className="text-lg leading-relaxed opacity-90">
            These plans are personalized based on your profile. If you have questions or need modifications, 
            chat with our AI assistant or consult your healthcare provider.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default DietPlans;