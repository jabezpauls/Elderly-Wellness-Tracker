import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { User, Heart, Activity, Apple, Phone, Mail } from 'lucide-react';
import Navigation from '../components/Navigation';

const Profile = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('wellnestUser');
    if (stored) {
      setUserData(JSON.parse(stored));
    }
  }, []);

  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8 text-center">
          <Card className="p-12 max-w-md mx-auto">
            <User className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Profile Found</h2>
            <p className="text-lg text-gray-600 mb-6">Please complete registration to view your profile.</p>
            <Button onClick={() => window.location.href = '/register'} size="lg" className="text-lg">
              Create Profile
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
              <User className="w-10 h-10 text-blue-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">My Profile</h1>
              <p className="text-xl text-gray-600">Your health information</p>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <Card className="p-8 mb-6 border-2">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Personal Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-lg text-gray-600 mb-1">Full Name</p>
              <p className="text-2xl font-semibold text-gray-900">{userData.name}</p>
            </div>
            <div>
              <p className="text-lg text-gray-600 mb-1">Age</p>
              <p className="text-2xl font-semibold text-gray-900">{userData.age} years</p>
            </div>
            <div>
              <p className="text-lg text-gray-600 mb-1 flex items-center gap-2">
                <Mail className="w-5 h-5" /> Email
              </p>
              <p className="text-xl font-medium text-gray-900">{userData.email}</p>
            </div>
            <div>
              <p className="text-lg text-gray-600 mb-1 flex items-center gap-2">
                <Phone className="w-5 h-5" /> Phone
              </p>
              <p className="text-xl font-medium text-gray-900">{userData.phone || 'Not provided'}</p>
            </div>
          </div>
        </Card>

        {/* Health Information */}
        <Card className="p-8 mb-6 border-2">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Heart className="w-8 h-8 text-red-500" />
            Health Information
          </h2>
          
          <div className="space-y-6">
            <div>
              <p className="text-lg text-gray-600 mb-3">Chronic Conditions</p>
              <div className="flex flex-wrap gap-2">
                {userData.chronicConditions.map((condition, index) => (
                  <Badge key={index} className="bg-red-100 text-red-700 text-base px-4 py-2">
                    {condition}
                  </Badge>
                ))}
              </div>
            </div>

            {userData.medications && (
              <div>
                <p className="text-lg text-gray-600 mb-2">Current Medications</p>
                <p className="text-xl font-medium text-gray-900">{userData.medications}</p>
              </div>
            )}

            {userData.allergies && (
              <div>
                <p className="text-lg text-gray-600 mb-2">Allergies</p>
                <p className="text-xl font-medium text-gray-900">{userData.allergies}</p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6 pt-4 border-t">
              <div>
                <p className="text-lg text-gray-600 mb-2 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-600" />
                  Mobility Level
                </p>
                <Badge className="bg-blue-100 text-blue-700 text-lg px-4 py-2">
                  {userData.mobilityLevel}
                </Badge>
              </div>
              {userData.bmi && (
                <div>
                  <p className="text-lg text-gray-600 mb-2">BMI</p>
                  <p className="text-2xl font-semibold text-gray-900">{userData.bmi}</p>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Dietary Preferences */}
        {userData.dietaryPreferences && userData.dietaryPreferences.length > 0 && (
          <Card className="p-8 mb-6 border-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <Apple className="w-8 h-8 text-green-600" />
              Dietary Preferences
            </h2>
            <div className="flex flex-wrap gap-3">
              {userData.dietaryPreferences.map((pref, index) => (
                <Badge key={index} className="bg-green-100 text-green-700 text-base px-4 py-2">
                  {pref}
                </Badge>
              ))}
            </div>
          </Card>
        )}

        {/* Emergency Contact */}
        {userData.emergencyName && (
          <Card className="p-8 border-2 bg-orange-50 border-orange-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Emergency Contact</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-lg text-gray-600 mb-1">Contact Name</p>
                <p className="text-xl font-semibold text-gray-900">{userData.emergencyName}</p>
              </div>
              <div>
                <p className="text-lg text-gray-600 mb-1">Relationship</p>
                <p className="text-xl font-semibold text-gray-900">{userData.emergencyRelation}</p>
              </div>
              <div>
                <p className="text-lg text-gray-600 mb-1 flex items-center gap-2">
                  <Phone className="w-5 h-5" /> Phone
                </p>
                <p className="text-xl font-semibold text-gray-900">{userData.emergencyPhone}</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Profile;