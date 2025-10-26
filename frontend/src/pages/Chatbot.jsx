import React, { useState, useRef, useEffect } from 'react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { MessageCircle, Send, Bot, User as UserIcon } from 'lucide-react';
import { mockChatbotResponses, defaultChatbotResponse } from '../mock';
import Navigation from '../components/Navigation';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your WellNest AI wellness companion. How can I help you today? You can ask me about diet, exercise, health tracking, or general wellness tips!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Find matching response based on triggers
    for (const responseSet of mockChatbotResponses) {
      for (const trigger of responseSet.trigger) {
        if (lowerMessage.includes(trigger)) {
          // Return random response from the set
          const randomIndex = Math.floor(Math.random() * responseSet.responses.length);
          return responseSet.responses[randomIndex];
        }
      }
    }
    
    // Default response if no match
    return defaultChatbotResponse;
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Get and add bot response after a short delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const quickQuestions = [
    'What should I eat today?',
    'Show me exercise plans',
    'I feel tired',
    'Help with stress'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center">
              <MessageCircle className="w-10 h-10 text-purple-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">AI Wellness Companion</h1>
              <p className="text-xl text-gray-600">Chat with me anytime for health support</p>
            </div>
          </div>
        </div>

        {/* Chat Container */}
        <Card className="overflow-hidden border-2 shadow-xl">
          {/* Messages Area */}
          <div className="h-[500px] overflow-y-auto p-6 bg-gray-50">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-3 ${
                    message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                      message.sender === 'bot'
                        ? 'bg-purple-600 text-white'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    {message.sender === 'bot' ? (
                      <Bot className="w-7 h-7" />
                    ) : (
                      <UserIcon className="w-7 h-7" />
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`max-w-[70%] rounded-2xl px-5 py-4 ${
                      message.sender === 'bot'
                        ? 'bg-white text-gray-900 border-2 border-purple-200'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    <p className="text-lg leading-relaxed">{message.text}</p>
                    <p
                      className={`text-xs mt-2 ${
                        message.sender === 'bot' ? 'text-gray-500' : 'text-blue-100'
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Quick Questions */}
          <div className="px-6 py-4 bg-white border-t-2">
            <p className="text-base text-gray-600 mb-3">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setInputText(question)}
                  className="text-base"
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white border-t-2">
            <div className="flex gap-3">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here..."
                className="text-lg h-14 flex-1"
              />
              <Button
                onClick={handleSend}
                size="lg"
                className="h-14 px-8 bg-purple-600 hover:bg-purple-700 text-lg"
              >
                <Send className="w-5 h-5 mr-2" />
                Send
              </Button>
            </div>
          </div>
        </Card>

        {/* Info Card */}
        <Card className="mt-6 p-6 bg-purple-50 border-purple-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">How I Can Help</h3>
          <p className="text-lg text-gray-700">
            I can provide guidance on diet plans, exercise routines, medication reminders, 
            stress management, and general wellness tips. However, for medical emergencies 
            or serious health concerns, please contact your healthcare provider immediately.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Chatbot;