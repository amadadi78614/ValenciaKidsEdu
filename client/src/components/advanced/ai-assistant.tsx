import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Brain, 
  Sparkles,
  User,
  MessageCircle,
  Lightbulb,
  Heart
} from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  category?: 'educational' | 'emotional' | 'technical' | 'general';
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hello! I'm VIP School's AI Learning Assistant! 🌟 I'm here to help with homework, answer questions, and support your learning journey. What would you like to explore today?",
      timestamp: new Date(),
      category: 'general'
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Predefined AI responses for educational assistance
  const aiResponses = {
    math: [
      "Great math question! Let me help you solve this step by step. 🔢",
      "Mathematics is like a puzzle - let's work through this together! 🧩",
      "I love helping with math! Here's how we can approach this problem... ✨"
    ],
    reading: [
      "Reading is an adventure! Let me help you with this. 📚",
      "Words are magical! Let's explore this together. 🌟",
      "I'm excited to help you become an even better reader! 📖"
    ],
    science: [
      "Science is amazing! Let's discover the answer together. 🔬",
      "The world of science is full of wonders! Here's what I know... 🌍",
      "Great scientific thinking! Let me explain this concept... ⚗️"
    ],
    general: [
      "That's a wonderful question! Let me think about this... 🤔",
      "I'm here to help! Here's what I can tell you... 💡",
      "Great curiosity! Learning is all about asking questions! 🌈"
    ]
  };

  const encouragements = [
    "You're doing amazing! Keep up the great work! 🌟",
    "I believe in you! You can do this! 💪",
    "Every question makes you smarter! 🧠",
    "Learning is a superpower, and you're developing yours! ⚡",
    "I'm proud of how hard you're working! 🎉"
  ];

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const categorizeMessage = (content: string): 'educational' | 'emotional' | 'technical' | 'general' => {
    const mathKeywords = ['math', 'add', 'subtract', 'multiply', 'divide', 'number', 'count'];
    const readingKeywords = ['read', 'word', 'letter', 'story', 'book', 'sentence'];
    const scienceKeywords = ['science', 'animal', 'plant', 'water', 'earth', 'space'];
    const emotionalKeywords = ['help', 'sad', 'happy', 'scared', 'worried', 'excited'];

    const lowerContent = content.toLowerCase();

    if (mathKeywords.some(keyword => lowerContent.includes(keyword))) return 'educational';
    if (readingKeywords.some(keyword => lowerContent.includes(keyword))) return 'educational';
    if (scienceKeywords.some(keyword => lowerContent.includes(keyword))) return 'educational';
    if (emotionalKeywords.some(keyword => lowerContent.includes(keyword))) return 'emotional';

    return 'general';
  };

  const generateAIResponse = (userMessage: string, category: string): string => {
    const responses = aiResponses[category as keyof typeof aiResponses] || aiResponses.general;
    const baseResponse = responses[Math.floor(Math.random() * responses.length)];
    
    // Add specific helpful content based on message content
    if (userMessage.toLowerCase().includes('math')) {
      return baseResponse + " Remember: start with what you know, break big problems into smaller parts, and don't worry about making mistakes - they help us learn!";
    } else if (userMessage.toLowerCase().includes('read')) {
      return baseResponse + " Try sounding out unfamiliar words, look at the pictures for clues, and remember that every great reader started just like you!";
    } else if (userMessage.toLowerCase().includes('science')) {
      return baseResponse + " Science is all about observing, asking questions, and being curious about how things work. You're already being a scientist by asking!";
    } else if (userMessage.toLowerCase().includes('help')) {
      return "I'm always here to help! Remember, asking for help shows strength and wisdom. What specific thing would you like to work on together? 🤗";
    }

    return baseResponse + " " + encouragements[Math.floor(Math.random() * encouragements.length)];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
      category: categorizeMessage(inputMessage)
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(inputMessage, userMessage.category || 'general'),
        timestamp: new Date(),
        category: userMessage.category
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    // In a real implementation, this would integrate with speech recognition
  };

  const toggleSpeaking = () => {
    setIsSpeaking(!isSpeaking);
    // In a real implementation, this would integrate with text-to-speech
  };

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'educational': return <Brain className="h-4 w-4" />;
      case 'emotional': return <Heart className="h-4 w-4" />;
      case 'technical': return <Bot className="h-4 w-4" />;
      default: return <Lightbulb className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category?: string) => {
    switch (category) {
      case 'educational': return 'bg-blue-100 text-blue-800';
      case 'emotional': return 'bg-pink-100 text-pink-800';
      case 'technical': return 'bg-gray-100 text-gray-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

  return (
    <Card className="h-[600px] flex flex-col border-2 border-primary/20">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-t-lg">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Bot className="h-6 w-6 text-primary" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            <span>VIP AI Learning Assistant</span>
            <Badge variant="outline" className="text-xs">
              <Sparkles className="h-3 w-3 mr-1" />
              Powered by Advanced AI
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={isSpeaking ? "default" : "outline"}
              size="sm"
              onClick={toggleSpeaking}
              data-testid="toggle-speaking"
            >
              {isSpeaking ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>
            <Button
              variant={isListening ? "default" : "outline"}
              size="sm"
              onClick={toggleListening}
              data-testid="toggle-listening"
            >
              {isListening ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
            </Button>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} items-start space-x-2`}
              >
                {message.type === 'ai' && (
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground border border-border'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    {message.category && (
                      <Badge
                        variant="secondary"
                        className={`ml-2 text-xs ${getCategoryColor(message.category)}`}
                      >
                        {getCategoryIcon(message.category)}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs opacity-70">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                {message.type === 'user' && (
                  <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4 text-secondary" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start items-start space-x-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="bg-muted p-3 rounded-lg border border-border">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about your learning! 💫"
              className="flex-1"
              data-testid="ai-message-input"
            />
            <Button 
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              data-testid="send-message"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
            <span>💡 Try asking about math, reading, science, or how you're feeling!</span>
            {isListening && <span className="text-primary">🎤 Listening...</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}