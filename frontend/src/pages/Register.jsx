import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Heart, ArrowRight, ArrowLeft } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Info
    name: '',
    age: '',
    email: '',
    phone: '',
    // Health Info
    chronicConditions: [],
    medications: '',
    allergies: '',
    mobilityLevel: '',
    bmi: '',
    // Preferences
    dietaryPreferences: [],
    // Emergency Contact
    emergencyName: '',
    emergencyRelation: '',
    emergencyPhone: ''
  });

  const chronicConditionsList = [
    'Diabetes Type 1',
    'Diabetes Type 2',
    'Hypertension',
    'Heart Disease',
    'Arthritis',
    'Osteoporosis',
    'Asthma',
    'COPD',
    'Kidney Disease',
    'None'
  ];

  const dietaryPreferencesList = [
    'Vegetarian',
    'Vegan',
    'Low Sodium',
    'Low Sugar',
    'Gluten Free',
    'Dairy Free',
    'No Restrictions'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (field, value, checked) => {
    setFormData(prev => {
      const currentArray = prev[field];
      if (checked) {
        return { ...prev, [field]: [...currentArray, value] };
      } else {
        return { ...prev, [field]: currentArray.filter(item => item !== value) };
      }
    });
  };

  const validateStep = () => {
    if (step === 1) {
      if (!formData.name || !formData.age || !formData.email) {
        toast({ title: 'Please fill in all required fields', variant: 'destructive' });
        return false;
      }
    }
    if (step === 2) {
      if (!formData.mobilityLevel || formData.chronicConditions.length === 0) {
        toast({ title: 'Please complete your health profile', variant: 'destructive' });
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    if (validateStep()) {
      // Store in localStorage for demo
      localStorage.setItem('wellnestUser', JSON.stringify(formData));
      toast({ title: 'Profile created successfully!', description: 'Welcome to WellNest AI' });
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50 py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <Heart className="w-10 h-10 text-blue-600" />
            <span className="text-3xl font-bold text-gray-900">WellNest AI</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Create Your Health Profile</h1>
          <p className="text-xl text-gray-600">Step {step} of 3</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`h-3 flex-1 rounded-full transition-all duration-300 ${
                  s <= step ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        <Card className="p-8 shadow-xl">
          {/* Step 1: Personal Information */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900">Personal Information</h2>
                <p className="text-lg text-gray-600 mt-2">Tell us about yourself</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-xl mb-2">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    className="text-lg h-14"
                  />
                </div>

                <div>
                  <Label htmlFor="age" className="text-xl mb-2">Age *</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    placeholder="Enter your age"
                    className="text-lg h-14"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-xl mb-2">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    className="text-lg h-14"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-xl mb-2">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+1-555-0123"
                    className="text-lg h-14"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Health Information */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900">Health Information</h2>
                <p className="text-lg text-gray-600 mt-2">This helps us personalize your plans</p>
              </div>

              <div className="space-y-6">
                <div>
                  <Label className="text-xl mb-3 block">Chronic Conditions *</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {chronicConditionsList.map((condition) => (
                      <div key={condition} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                        <Checkbox
                          id={condition}
                          checked={formData.chronicConditions.includes(condition)}
                          onCheckedChange={(checked) => handleCheckboxChange('chronicConditions', condition, checked)}
                          className="w-6 h-6"
                        />
                        <Label htmlFor={condition} className="text-lg cursor-pointer">
                          {condition}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="medications" className="text-xl mb-2">Current Medications</Label>
                  <Input
                    id="medications"
                    value={formData.medications}
                    onChange={(e) => handleInputChange('medications', e.target.value)}
                    placeholder="e.g., Metformin, Lisinopril (comma separated)"
                    className="text-lg h-14"
                  />
                </div>

                <div>
                  <Label htmlFor="allergies" className="text-xl mb-2">Allergies</Label>
                  <Input
                    id="allergies"
                    value={formData.allergies}
                    onChange={(e) => handleInputChange('allergies', e.target.value)}
                    placeholder="e.g., Peanuts, Shellfish (comma separated)"
                    className="text-lg h-14"
                  />
                </div>

                <div>
                  <Label className="text-xl mb-2 block">Mobility Level *</Label>
                  <Select value={formData.mobilityLevel} onValueChange={(value) => handleInputChange('mobilityLevel', value)}>
                    <SelectTrigger className="text-lg h-14">
                      <SelectValue placeholder="Select your mobility level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low" className="text-lg">Low - Limited movement, mostly seated</SelectItem>
                      <SelectItem value="Moderate" className="text-lg">Moderate - Can walk with assistance</SelectItem>
                      <SelectItem value="High" className="text-lg">High - Independent movement</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="bmi" className="text-xl mb-2">BMI (if known)</Label>
                  <Input
                    id="bmi"
                    type="number"
                    step="0.1"
                    value={formData.bmi}
                    onChange={(e) => handleInputChange('bmi', e.target.value)}
                    placeholder="e.g., 27.5"
                    className="text-lg h-14"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Preferences & Emergency Contact */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900">Preferences & Emergency Contact</h2>
                <p className="text-lg text-gray-600 mt-2">Almost done!</p>
              </div>

              <div className="space-y-6">
                <div>
                  <Label className="text-xl mb-3 block">Dietary Preferences</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dietaryPreferencesList.map((pref) => (
                      <div key={pref} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                        <Checkbox
                          id={pref}
                          checked={formData.dietaryPreferences.includes(pref)}
                          onCheckedChange={(checked) => handleCheckboxChange('dietaryPreferences', pref, checked)}
                          className="w-6 h-6"
                        />
                        <Label htmlFor={pref} className="text-lg cursor-pointer">
                          {pref}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-2xl font-semibold mb-4 text-gray-900">Emergency Contact</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="emergencyName" className="text-xl mb-2">Contact Name</Label>
                      <Input
                        id="emergencyName"
                        value={formData.emergencyName}
                        onChange={(e) => handleInputChange('emergencyName', e.target.value)}
                        placeholder="Emergency contact name"
                        className="text-lg h-14"
                      />
                    </div>

                    <div>
                      <Label htmlFor="emergencyRelation" className="text-xl mb-2">Relationship</Label>
                      <Input
                        id="emergencyRelation"
                        value={formData.emergencyRelation}
                        onChange={(e) => handleInputChange('emergencyRelation', e.target.value)}
                        placeholder="e.g., Daughter, Son, Caregiver"
                        className="text-lg h-14"
                      />
                    </div>

                    <div>
                      <Label htmlFor="emergencyPhone" className="text-xl mb-2">Contact Phone</Label>
                      <Input
                        id="emergencyPhone"
                        type="tel"
                        value={formData.emergencyPhone}
                        onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                        placeholder="+1-555-0123"
                        className="text-lg h-14"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            {step > 1 ? (
              <Button
                onClick={prevStep}
                variant="outline"
                size="lg"
                className="text-lg px-6 py-6 h-auto"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Previous
              </Button>
            ) : (
              <Button
                onClick={() => navigate('/')}
                variant="outline"
                size="lg"
                className="text-lg px-6 py-6 h-auto"
              >
                Back to Home
              </Button>
            )}

            {step < 3 ? (
              <Button
                onClick={nextStep}
                size="lg"
                className="text-lg px-6 py-6 h-auto bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                size="lg"
                className="text-lg px-6 py-6 h-auto bg-green-600 hover:bg-green-700"
              >
                Complete Setup
                <Heart className="w-5 h-5 ml-2" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Register;