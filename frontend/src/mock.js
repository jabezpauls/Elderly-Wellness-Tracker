// Mock data for WellNest AI Phase 1

export const mockUsers = [
  {
    id: '1',
    name: 'John Smith',
    age: 68,
    email: 'john.smith@example.com',
    chronicConditions: ['Diabetes Type 2', 'Hypertension'],
    medications: ['Metformin', 'Lisinopril'],
    allergies: ['Peanuts', 'Shellfish'],
    mobilityLevel: 'Moderate',
    bmi: 27.5,
    dietaryPreferences: ['Vegetarian'],
    emergencyContact: {
      name: 'Sarah Smith',
      relationship: 'Daughter',
      phone: '+1-555-0123'
    }
  }
];

export const mockDietPlans = [
  {
    id: '1',
    title: 'Diabetes-Friendly Breakfast',
    mealType: 'Breakfast',
    calories: 350,
    description: 'Heart-healthy breakfast optimized for blood sugar control',
    items: [
      { name: 'Steel-cut oatmeal', portion: '1 cup', calories: 150 },
      { name: 'Fresh blueberries', portion: '1/2 cup', calories: 40 },
      { name: 'Almonds (sliced)', portion: '10-12 pieces', calories: 80 },
      { name: 'Cinnamon', portion: '1 tsp', calories: 5 },
      { name: 'Green tea', portion: '1 cup', calories: 0 }
    ],
    nutrients: { protein: '12g', carbs: '45g', fiber: '8g', sugar: '12g' },
    instructions: 'Cook oatmeal with water, top with blueberries and almonds. Sprinkle cinnamon for flavor and blood sugar control.',
    safetyNotes: ['Low glycemic index', 'No added sugar', 'High fiber for blood sugar stability']
  },
  {
    id: '2',
    title: 'Heart-Healthy Lunch',
    mealType: 'Lunch',
    calories: 450,
    description: 'Balanced meal for cardiovascular health',
    items: [
      { name: 'Grilled chicken breast', portion: '4 oz', calories: 180 },
      { name: 'Quinoa', portion: '3/4 cup', calories: 120 },
      { name: 'Steamed broccoli', portion: '1 cup', calories: 50 },
      { name: 'Olive oil dressing', portion: '1 tbsp', calories: 100 }
    ],
    nutrients: { protein: '35g', carbs: '38g', fiber: '7g', sodium: '320mg' },
    instructions: 'Grill chicken with herbs, serve with cooked quinoa and steamed vegetables.',
    safetyNotes: ['Low sodium', 'Lean protein', 'Omega-3 rich']
  },
  {
    id: '3',
    title: 'Light Dinner',
    mealType: 'Dinner',
    calories: 400,
    description: 'Easy-to-digest evening meal',
    items: [
      { name: 'Baked salmon', portion: '4 oz', calories: 200 },
      { name: 'Sweet potato', portion: '1 medium', calories: 100 },
      { name: 'Green beans', portion: '1 cup', calories: 40 },
      { name: 'Lemon herb seasoning', portion: '1 tsp', calories: 5 }
    ],
    nutrients: { protein: '30g', carbs: '35g', fiber: '6g', omega3: '2.5g' },
    instructions: 'Bake salmon at 375°F for 15-20 minutes. Roast sweet potato and steam green beans.',
    safetyNotes: ['Rich in Omega-3', 'Anti-inflammatory', 'Easy digestion']
  }
];

export const mockExercisePlans = [
  {
    id: '1',
    title: 'Gentle Morning Stretches',
    difficulty: 'Low',
    duration: '10 minutes',
    mobilityLevel: 'Low to Moderate',
    description: 'Safe, low-impact stretches to improve flexibility and reduce stiffness',
    exercises: [
      {
        name: 'Seated Neck Rolls',
        duration: '2 minutes',
        reps: '5 each direction',
        instructions: 'Sit comfortably, slowly roll head in circles. Breathe deeply.',
        benefits: ['Reduces neck tension', 'Improves mobility']
      },
      {
        name: 'Shoulder Shrugs',
        duration: '2 minutes',
        reps: '10 repetitions',
        instructions: 'Lift shoulders to ears, hold 3 seconds, release slowly.',
        benefits: ['Relieves shoulder tension', 'Improves posture']
      },
      {
        name: 'Seated Spinal Twist',
        duration: '3 minutes',
        reps: '5 each side',
        instructions: 'Sit tall, place right hand on left knee, gently twist. Hold 10 seconds.',
        benefits: ['Improves spine flexibility', 'Aids digestion']
      },
      {
        name: 'Ankle Circles',
        duration: '3 minutes',
        reps: '10 each direction',
        instructions: 'Lift foot, rotate ankle clockwise then counter-clockwise.',
        benefits: ['Prevents swelling', 'Improves circulation']
      }
    ],
    safetyTips: ['Stop if you feel pain', 'Keep movements slow', 'Breathe normally', 'Hold chair for balance'],
    caloriesBurned: 25
  },
  {
    id: '2',
    title: 'Chair Yoga for Seniors',
    difficulty: 'Low-Moderate',
    duration: '15 minutes',
    mobilityLevel: 'Moderate',
    description: 'Gentle yoga poses adapted for chair support',
    exercises: [
      {
        name: 'Seated Mountain Pose',
        duration: '2 minutes',
        reps: 'Hold position',
        instructions: 'Sit tall, feet flat on floor, hands on knees. Focus on breathing.',
        benefits: ['Improves posture', 'Calms mind']
      },
      {
        name: 'Seated Cat-Cow Stretch',
        duration: '3 minutes',
        reps: '8-10 flows',
        instructions: 'Hands on knees. Inhale, arch back. Exhale, round spine.',
        benefits: ['Spine flexibility', 'Reduces back pain']
      },
      {
        name: 'Seated Forward Bend',
        duration: '3 minutes',
        reps: 'Hold 30 seconds',
        instructions: 'Sit forward, reach toward toes gently. Breathe deeply.',
        benefits: ['Stretches hamstrings', 'Calms nervous system']
      },
      {
        name: 'Gentle Leg Lifts',
        duration: '4 minutes',
        reps: '5 each leg',
        instructions: 'Lift one leg straight, hold 5 seconds, lower slowly.',
        benefits: ['Strengthens legs', 'Improves balance']
      },
      {
        name: 'Breathing Exercise',
        duration: '3 minutes',
        reps: '10 breaths',
        instructions: 'Inhale through nose for 4 counts, exhale through mouth for 6 counts.',
        benefits: ['Reduces stress', 'Improves oxygen flow']
      }
    ],
    safetyTips: ['Use sturdy chair', 'Never force a stretch', 'Keep water nearby', 'Move at your own pace'],
    caloriesBurned: 35
  },
  {
    id: '3',
    title: 'Easy Walking Routine',
    difficulty: 'Moderate',
    duration: '20 minutes',
    mobilityLevel: 'Moderate to High',
    description: 'Low-impact cardiovascular exercise',
    exercises: [
      {
        name: 'Warm-up Walk',
        duration: '5 minutes',
        reps: 'Steady pace',
        instructions: 'Walk slowly to warm up muscles. Focus on posture.',
        benefits: ['Prepares body', 'Increases circulation']
      },
      {
        name: 'Brisk Walking',
        duration: '10 minutes',
        reps: 'Moderate pace',
        instructions: 'Increase pace slightly, swing arms naturally.',
        benefits: ['Cardiovascular health', 'Weight management']
      },
      {
        name: 'Cool-down Walk',
        duration: '5 minutes',
        reps: 'Slow pace',
        instructions: 'Gradually slow down, take deep breaths.',
        benefits: ['Prevents dizziness', 'Regulates heart rate']
      }
    ],
    safetyTips: ['Wear supportive shoes', 'Walk in safe areas', 'Carry phone', 'Stay hydrated'],
    caloriesBurned: 80
  }
];

export const mockChatbotResponses = [
  {
    trigger: ['hello', 'hi', 'hey', 'good morning', 'good afternoon'],
    responses: [
      "Hello! I'm here to support your wellness journey. How can I help you today?",
      "Hi there! Ready to make today a healthy day? What would you like to know?",
      "Good day! I'm your wellness companion. How are you feeling?"
    ]
  },
  {
    trigger: ['diet', 'food', 'meal', 'eat', 'nutrition'],
    responses: [
      "Great question about nutrition! Remember to follow your personalized meal plan. Would you like me to show you today's recommended meals?",
      "For your health conditions, it's important to maintain balanced meals. Check your Diet Plans section for safe, delicious options!"
    ]
  },
  {
    trigger: ['exercise', 'workout', 'activity', 'movement', 'stretch'],
    responses: [
      "Physical activity is wonderful for your health! Your personalized exercise plans are designed for your mobility level. Shall I guide you through today's routine?",
      "Remember to start slow and listen to your body. Check the Exercise Plans section for safe activities tailored to you!"
    ]
  },
  {
    trigger: ['pain', 'hurt', 'ache', 'discomfort'],
    responses: [
      "I'm sorry you're experiencing discomfort. If pain is severe or unusual, please contact your healthcare provider immediately. For mild discomfort, gentle stretching might help.",
      "Your safety is priority. Please stop any activity causing pain. If symptoms persist, consult your doctor."
    ]
  },
  {
    trigger: ['medication', 'medicine', 'pills', 'drugs'],
    responses: [
      "Always take medications as prescribed by your doctor. If you have questions about your medications, please consult your healthcare provider.",
      "Medication adherence is important. Set reminders if needed. Never skip doses without consulting your doctor."
    ]
  },
  {
    trigger: ['tired', 'fatigue', 'energy', 'weak'],
    responses: [
      "Feeling tired is common, but persistent fatigue should be discussed with your doctor. Make sure you're staying hydrated and getting adequate rest.",
      "Low energy can be affected by diet, sleep, and activity. Review your daily routine and ensure you're following your personalized wellness plan."
    ]
  },
  {
    trigger: ['stress', 'anxiety', 'worried', 'nervous'],
    responses: [
      "I understand stress can be challenging. Try some deep breathing exercises: breathe in for 4 counts, hold for 4, exhale for 6. This can help calm your mind.",
      "Managing stress is important for overall health. Consider gentle activities like chair yoga or meditation. I'm here if you need support!"
    ]
  },
  {
    trigger: ['help', 'support', 'guide'],
    responses: [
      "I'm here to help! You can ask me about your diet plans, exercise routines, daily check-ins, or general wellness tips. What would you like to know?",
      "I can assist you with meal recommendations, exercise guidance, health tracking, and wellness tips. How can I support you today?"
    ]
  },
  {
    trigger: ['thank', 'thanks', 'appreciate'],
    responses: [
      "You're very welcome! I'm always here to support your wellness journey. 😊",
      "Happy to help! Remember, small steps lead to big improvements. You're doing great!"
    ]
  }
];

export const defaultChatbotResponse = "I'm here to help with your wellness journey! You can ask me about diet plans, exercise routines, daily health check-ins, or any wellness concerns. What would you like to know?";

export const mockHealthCheckIns = [
  {
    date: '2025-01-20',
    bloodSugar: 128,
    bloodPressure: { systolic: 135, diastolic: 82 },
    weight: 175,
    mood: 'Good',
    energyLevel: 7,
    sleepHours: 7,
    notes: 'Feeling well today'
  },
  {
    date: '2025-01-19',
    bloodSugar: 132,
    bloodPressure: { systolic: 138, diastolic: 85 },
    weight: 176,
    mood: 'Fair',
    energyLevel: 6,
    sleepHours: 6,
    notes: 'Slight fatigue'
  },
  {
    date: '2025-01-18',
    bloodSugar: 125,
    bloodPressure: { systolic: 132, diastolic: 80 },
    weight: 175,
    mood: 'Great',
    energyLevel: 8,
    sleepHours: 8,
    notes: 'Good day overall'
  }
];

export const mockWellnessTips = [
  {
    category: 'Nutrition',
    tip: 'Stay hydrated! Aim for 6-8 glasses of water daily. Proper hydration supports all body functions.',
    icon: 'droplet'
  },
  {
    category: 'Exercise',
    tip: 'Consistency beats intensity. Even 10 minutes of daily movement can improve your health.',
    icon: 'activity'
  },
  {
    category: 'Sleep',
    tip: 'Maintain a regular sleep schedule. Going to bed and waking up at the same time helps regulate your body.',
    icon: 'moon'
  },
  {
    category: 'Mental Health',
    tip: 'Practice gratitude daily. Write down three things you\'re thankful for to boost emotional well-being.',
    icon: 'heart'
  },
  {
    category: 'Social',
    tip: 'Stay connected! Regular social interaction is vital for cognitive health and emotional wellness.',
    icon: 'users'
  }
];