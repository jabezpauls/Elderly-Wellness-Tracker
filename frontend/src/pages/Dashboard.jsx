import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Heart, Activity, Apple, MessageCircle, User, TrendingUp, Calendar } from 'lucide-react';
import { mockHealthCheckIns, mockWellnessTips } from '../mock';
import Navigation from '../components/Navigation';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    // Load user data from localStorage
    const stored = localStorage.getItem('wellnestUser');
    if (stored) {
      setUserData(JSON.parse(stored));
    }

    // Rotate wellness tips
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % mockWellnessTips.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const latestCheckIn = mockHealthCheckIns[0];
  const tip = mockWellnessTips[currentTip];

  const quickActions = [
    {
      icon: <Apple className="w-10 h-10" />,
      title: 'Diet Plans',
      description: 'View your meal plans',
      color: 'bg-green-100 text-green-600',
      path: '/diet-plans'
    },
    {
      icon: <Activity className="w-10 h-10" />,
      title: 'Exercise Plans',
      description: 'See your workouts',
      color: 'bg-blue-100 text-blue-600',
      path: '/exercise-plans'
    },
    {
      icon: <MessageCircle className="w-10 h-10" />,
      title: 'Chat with AI',
      description: 'Get wellness support',
      color: 'bg-purple-100 text-purple-600',
      path: '/chatbot'
    },
    {
      icon: <User className="w-10 h-10" />,
      title: 'My Profile',
      description: 'Update your info',
      color: 'bg-orange-100 text-orange-600',
      path: '/profile'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {userData?.name || 'there'}!
          </h1>
          <p className="text-xl text-gray-600">Here's your wellness overview for today</p>
        </div>

        {/* Daily Wellness Tip */}
        <Card className="mb-8 p-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Daily Wellness Tip - {tip.category}</h3>
              <p className="text-lg leading-relaxed opacity-95">{tip.tip}</p>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Card 
                key={index}
                className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-blue-300"
                onClick={() => navigate(action.path)}
              >
                <div className={`w-16 h-16 rounded-full ${action.color} flex items-center justify-center mb-4`}>
                  {action.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{action.title}</h3>
                <p className="text-lg text-gray-600">{action.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Health Stats */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Today's Health Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 border-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg text-gray-600">Blood Sugar</span>
                <Heart className="w-6 h-6 text-red-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{latestCheckIn.bloodSugar} mg/dL</div>
              <Progress value={65} className="h-2" />
              <p className="text-sm text-gray-500 mt-2">Within target range</p>
            </Card>

            <Card className="p-6 border-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg text-gray-600">Blood Pressure</span>
                <Activity className="w-6 h-6 text-blue-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {latestCheckIn.bloodPressure.systolic}/{latestCheckIn.bloodPressure.diastolic}
              </div>
              <Progress value={70} className="h-2" />
              <p className="text-sm text-gray-500 mt-2">Slightly elevated</p>
            </Card>

            <Card className="p-6 border-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg text-gray-600">Energy Level</span>
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{latestCheckIn.energyLevel}/10</div>
              <Progress value={latestCheckIn.energyLevel * 10} className="h-2" />
              <p className="text-sm text-gray-500 mt-2">Good energy today</p>
            </Card>

            <Card className="p-6 border-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg text-gray-600">Sleep Hours</span>
                <Calendar className="w-6 h-6 text-purple-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{latestCheckIn.sleepHours} hrs</div>
              <Progress value={latestCheckIn.sleepHours * 12.5} className="h-2" />
              <p className="text-sm text-gray-500 mt-2">Adequate rest</p>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Recent Check-ins</h2>
          <Card className="p-6">
            <div className="space-y-4">
              {mockHealthCheckIns.map((checkIn, index) => (
                <div key={index} className="flex items-center justify-between py-4 border-b last:border-b-0">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{checkIn.date}</p>
                      <p className="text-base text-gray-600">{checkIn.notes}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-medium text-gray-900">Mood: {checkIn.mood}</p>
                    <p className="text-base text-gray-600">Weight: {checkIn.weight} lbs</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;