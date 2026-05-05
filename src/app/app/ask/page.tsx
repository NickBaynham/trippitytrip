"use client";

import { useState } from "react";
import { askTripCommander } from "@/lib/ai/tripAssistant";
import { AssistantMessage } from "@/types/trip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Sparkles } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export default function AskCommander() {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    { id: "intro", role: "assistant", content: "Trip Commander online. How can I assist with your mission today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    
    const newMsg: AssistantMessage = { id: Date.now().toString(), role: "user", content: text };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setIsLoading(true);

    const response = await askTripCommander(text, "trip-ire-sco-2026");
    setMessages(prev => [...prev, response]);
    setIsLoading(false);
  };

  const quickPrompts = [
    "What's next?",
    "Where's my ticket?",
    "How do I get back to base?",
    "What do I do if I lose my passport?"
  ];

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-indigo-500" /> Ask Commander
      </h2>

      <ScrollArea className="flex-1 pr-4 mb-4">
        <div className="space-y-4">
          {messages.map(m => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200'}`}>
                {m.contextType && (
                  <Badge variant="outline" className="mb-2 text-[9px] bg-white/50 border-slate-300 text-slate-600">
                    {m.contextType.replace('_', ' ')}
                  </Badge>
                )}
                <div>{m.content}</div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[85%] p-3 rounded-2xl text-sm bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200 animate-pulse">
                Thinking...
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
        {quickPrompts.map(p => (
          <Badge 
            key={p} 
            variant="secondary" 
            className="whitespace-nowrap cursor-pointer hover:bg-indigo-100"
            onClick={() => handleSend(p)}
          >
            {p}
          </Badge>
        ))}
      </div>

      <div className="flex gap-2">
        <Input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          onKeyDown={e => e.key === 'Enter' && handleSend(input)}
          placeholder="Ask about your trip..." 
          className="rounded-full bg-slate-50 border-slate-200 focus-visible:ring-indigo-500"
        />
        <Button onClick={() => handleSend(input)} size="icon" className="rounded-full bg-indigo-600 hover:bg-indigo-700 shrink-0">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
