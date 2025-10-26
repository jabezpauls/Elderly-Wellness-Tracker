import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Heart, Activity, Apple, MessageCircle, Shield, Users } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Heart className="w-12 h-12" />,
      title: 'Personalized Health Plans',
      description: 'AI-driven recommendations tailored to your unique health conditions and needs'
    },
    {
      icon: <Apple className="w-12 h-12" />,
      title: 'Smart Diet Planning',
      description: 'Safe, nutritious meal plans designed for your medical conditions and preferences'
    },
    {
      icon: <Activity className="w-12 h-12" />,
      title: 'Adaptive Exercise',
      description: 'Gentle, effective exercises matched to your mobility level and capabilities'
    },
    {
      icon: <MessageCircle className="w-12 h-12" />,
      title: 'AI Wellness Companion',
      description: 'Chat with our intelligent assistant for guidance and support anytime'
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Safety First',
      description: 'All recommendations filtered through your medical history and constraints'
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Easy to Use',
      description: 'Large fonts, simple navigation, and voice support designed for seniors'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-white rounded-full shadow-md">
            <Heart className="w-6 h-6 text-blue-600" />
            <span className="text-lg font-medium text-gray-700">Wellness Companion for Seniors</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Welcome to <span className="text-blue-600">WellNest AI</span>
          </h1>
          
          <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
            Your intelligent holistic wellness platform designed specifically for senior citizens.
            Personalized health, simplified.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={() => navigate('/register')}
              size="lg"
              className="text-xl px-8 py-6 h-auto bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get Started
            </Button>
            <Button 
              onClick={() => navigate('/dashboard')}
              variant="outline"
              size="lg"
              className="text-xl px-8 py-6 h-auto border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-300"
            >
              View Demo
            </Button>
          </div>

          {/* Trust Badge */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-lg">Medical Grade Safety</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-600" />
              <span className="text-lg">Senior Friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-600" />
              <span className="text-lg">AI Powered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Wellness Support</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need for a healthier, happier life - all in one place
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How WellNest AI Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Three simple steps to better health
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-start gap-6 bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-gray-900">Create Your Health Profile</h3>
                <p className="text-lg text-gray-600">
                  Tell us about your health conditions, medications, dietary preferences, and mobility level. This helps us personalize everything for you.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex-shrink-0 w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                2
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-gray-900">Get Personalized Recommendations</h3>
                <p className="text-lg text-gray-600">
                  Our AI creates safe, effective diet and exercise plans based on your unique health profile. All recommendations are medically appropriate.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex-shrink-0 w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-gray-900">Track Your Progress</h3>
                <p className="text-lg text-gray-600">
                  Log your daily health check-ins, chat with our AI assistant for support, and watch your wellness improve over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join WellNest AI today and experience personalized health support designed just for you.
          </p>
          <Button 
            onClick={() => navigate('/register')}
            size="lg"
            className="text-xl px-10 py-6 h-auto bg-white text-blue-600 hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            Create Your Profile Now
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold">WellNest AI</span>
          </div>
          <p className="text-lg text-gray-400 mb-4">
            Intelligent wellness platform for senior citizens
          </p>
          <p className="text-base text-gray-500">
            Phase 1 - College Final Year Project © 2025
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;