import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, Paperclip, Mic, Loader2 } from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  reactions?: string[];
}

export function FloatChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Welcome to AquaLens. I can help you explore ocean science and data. Ask a question to begin.",
      timestamp: new Date(),
      reactions: []
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "Current global sea surface temperature",
    "Explain El Niño in simple terms",
    "Trends in sea level since 1993",
    "Marine biodiversity hotspots"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "🐠 That's a fascinating question! Ocean temperatures vary by depth and location. The surface averages around 17°C globally, but it can range from -2°C in polar regions to 30°C in tropical areas.",
        "🌊 Great question! Marine biodiversity is incredible - we've discovered over 240,000 marine species, but scientists estimate there could be over 2 million species in our oceans!",
        "🌀 Ocean currents are like underwater rivers! They're driven by wind, temperature differences, and Earth's rotation. The Gulf Stream, for example, carries warm water from the Caribbean to Europe.",
        "📊 Sea level data shows rising trends due to thermal expansion and ice melting. I can show you detailed charts if you'd like to explore specific regions or time periods!"
      ];

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
        reactions: ['✨']
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question);
  };

  const addReaction = (messageId: string, reaction: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, reactions: [...(msg.reactions || []), reaction] }
        : msg
    ));
  };

  return (
    <section id="chat" className="py-24 bg-gradient-to-br from-blue-900/80 via-blue-800/60 to-blue-900/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-white/90">AquaLens</h2>
          <p className="text-sm text-white/60">Ask anything about ocean science and data.</p>
        </div>

        <Card className="border border-blue-400/20 bg-gradient-to-br from-blue-900/60 via-blue-800/40 to-blue-900/60 backdrop-blur-xl">
          {/* Chat Messages */}
          <div className="h-[520px] overflow-y-auto px-6 py-5 space-y-5">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.type === 'user'
                      ? 'bg-blue-600/30 text-white border border-blue-400/20'
                      : 'bg-blue-500/20 text-white border border-blue-300/20'
                  }`}
                >
                  <p>{message.content}</p>
                  <div className="mt-2 text-[10px] opacity-60">{message.timestamp.toLocaleTimeString()}</div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl px-4 py-2 bg-blue-500/20 text-white border border-blue-300/20 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-xs opacity-80">Thinking…</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested prompts */}
          <div className="px-6 py-3 border-t border-blue-400/20">
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSuggestedQuestion(question)}
                  className="text-xs text-white/80 hover:bg-blue-500/20 border border-blue-400/20"
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>

          {/* Composer */}
          <div className="px-6 py-4 border-t border-blue-400/20">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="text-white/70 hover:bg-blue-500/20"><Paperclip className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="text-white/70 hover:bg-blue-500/20"><Mic className="w-4 h-4" /></Button>
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your question…"
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 rounded-full bg-blue-900/40 border-blue-400/30 text-white placeholder:text-white/40 focus-visible:ring-blue-400/30"
              />
              <Button onClick={handleSendMessage} variant="ocean" size="icon" disabled={!inputValue.trim() || isTyping}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}