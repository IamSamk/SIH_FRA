import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  Mic, 
  MicOff, 
  Phone,
  HelpCircle
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  message: string;
  timestamp: Date;
  language: string;
}

export const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      message: 'नमस्कार! मैं वन अधिकार अधिनियम सहायता चैटबॉट हूँ। आप अपने दावे, दस्तावेज़ या योजनाओं के बारे में पूछ सकते हैं।',
      timestamp: new Date(),
      language: 'hi'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('hi');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'or', name: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  ];

  const quickQuestions = [
    { text: 'मेरे दावे की स्थिति क्या है?', lang: 'hi' },
    { text: 'What documents do I need?', lang: 'en' },
    { text: 'कौन सी योजनाएं उपलब्ध हैं?', lang: 'hi' },
    { text: 'How to track my application?', lang: 'en' },
  ];

  const botResponses = {
    hi: {
      status: 'आपका दावा संख्या FRA-2024-001 समीक्षा में है। अपेक्षित समय 15 दिन है।',
      documents: 'आपको भूमि रिकॉर्ड, पहचान प्रमाण, और वंशावली दस्तावेज़ की आवश्यकता है।',
      schemes: 'आप PM-KISAN (₹6000/वर्ष), MGNREGA (100 दिन रोजगार), और जल जीवन मिशन के लिए पात्र हैं।',
      tracking: 'आप SMS द्वारा FRA<स्पेस>दावा संख्या को 8765 पर भेजकर स्थिति जान सकते हैं।'
    },
    en: {
      status: 'Your claim FRA-2024-001 is under review. Expected processing time is 15 days.',
      documents: 'You need land records, identity proof, and genealogy documents.',
      schemes: 'You are eligible for PM-KISAN (₹6000/year), MGNREGA (100 days employment), and Jal Jeevan Mission.',
      tracking: 'You can track by SMS: Send FRA<space>claim number to 8765.'
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      message: inputMessage,
      timestamp: new Date(),
      language: selectedLanguage
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const response = getBotResponse(inputMessage, selectedLanguage);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        message: response,
        timestamp: new Date(),
        language: selectedLanguage
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (message: string, lang: string): string => {
    const responses = botResponses[lang as keyof typeof botResponses] || botResponses.en;
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('status') || lowerMessage.includes('स्थिति')) {
      return responses.status;
    } else if (lowerMessage.includes('document') || lowerMessage.includes('दस्तावेज़')) {
      return responses.documents;
    } else if (lowerMessage.includes('scheme') || lowerMessage.includes('योजना')) {
      return responses.schemes;
    } else if (lowerMessage.includes('track') || lowerMessage.includes('ट्रैक')) {
      return responses.tracking;
    }
    
    return lang === 'hi' 
      ? 'मैं आपकी मदद करना चाहूंगा। कृपया अपना प्रश्न स्पष्ट रूप से बताएं।'
      : 'I would like to help you. Please state your question clearly.';
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  return (
    <div className="h-full flex">
      {/* Chat Interface */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Bot className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">FRA Support Assistant</h3>
                <div className="flex items-center space-x-2 text-sm text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Online • Multi-language support</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
              
              <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
                <Phone className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ height: 'calc(100vh - 200px)' }}>
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                msg.sender === 'user' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-900'
              }`}>
                <div className="flex items-start space-x-2">
                  {msg.sender === 'bot' && (
                    <Bot className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm">{msg.message}</p>
                    <p className={`text-xs mt-1 ${
                      msg.sender === 'user' ? 'text-blue-200' : 'text-gray-500'
                    }`}>
                      {msg.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Bot className="h-4 w-4 text-blue-600" />
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        <div className="p-4 bg-gray-50 border-t">
          <p className="text-sm text-gray-600 mb-2">Quick questions:</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((q, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuestion(q.text)}
                className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              >
                {q.text}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={selectedLanguage === 'hi' ? 'अपना संदेश लिखें...' : 'Type your message...'}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`p-2 rounded-lg transition-colors ${
                isRecording ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
            
            <button
              onClick={handleSendMessage}
              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              disabled={!inputMessage.trim()}
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Chat Analytics Sidebar */}
      <div className="w-80 bg-white border-l border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Chat Analytics</h3>
        
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Today's Statistics</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-700">Total Queries:</span>
                <span className="font-medium text-blue-900">1,247</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Resolved:</span>
                <span className="font-medium text-blue-900">1,089</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Avg Response Time:</span>
                <span className="font-medium text-blue-900">2.3 sec</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Common Topics</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Claim Status</span>
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">42%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Document Upload</span>
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">28%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Scheme Information</span>
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">18%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Technical Support</span>
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">12%</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Language Usage</h4>
            <div className="space-y-2">
              {languages.slice(0, 4).map((lang) => (
                <div key={lang.code} className="flex items-center justify-between text-sm">
                  <span className="flex items-center space-x-2">
                    <span>{lang.flag}</span>
                    <span className="text-gray-600">{lang.name}</span>
                  </span>
                  <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">
                    {lang.code === 'hi' ? '45%' : lang.code === 'en' ? '35%' : lang.code === 'bn' ? '12%' : '8%'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
              <HelpCircle className="h-4 w-4" />
              <span>View Help Center</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};