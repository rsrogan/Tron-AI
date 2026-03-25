"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import {
  Menu,
  MessageSquare,
  Settings,
  Bell,
  Clock,
  User,
  Square,
  Mic,
  MicOff,
  Sparkles,
  Send,
  LogOut,
  Atom,
  BookOpen,
  Link,
  Save,
  MessageCircle,
  FileText,
  Calendar,
  X,
  Zap,
  Cpu
} from "lucide-react";

import { getTasks, getRecentConversations } from "./actions";

export default function TronDashboard() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [dbTasks, setDbTasks] = useState<any[]>([]);
  const [dbChats, setDbChats] = useState<any[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setIsMounted(true);
    fetchSidebarData();
  }, []);

  const fetchSidebarData = async () => {
    try {
      const tasks = await getTasks();
      const chats = await getRecentConversations();
      setDbTasks(tasks || []);
      setDbChats(chats || []);
    } catch (e) {
      console.error("Fetch error", e);
    }
  };

  const loadConversation = async (id: string) => {
    try {
      const { getConversation } = await import("./actions");
      const conv = await getConversation(id);
      if (conv) {
        setCurrentId(id);
        const mappedMessages = conv.messages.map((m: any) => ({
          id: m.id,
          role: m.role.toLowerCase() as any,
          content: m.content
        }));
        setMessages(mappedMessages);
      }
    } catch (e) {
      console.error("Load error", e);
    }
  };

  const startNewChat = () => {
    setMessages([]);
    setCurrentId(null);
    fetchSidebarData();
  };

  const { messages, input, handleInputChange, handleSubmit, isLoading, stop, setMessages } = useChat({
    api: '/api/chat',
    body: { id: currentId },
    onResponse: (response) => {
      const resId = response.headers.get('x-conversation-id');
      if (resId && !currentId) setCurrentId(resId);
    },
    onFinish: () => fetchSidebarData(),
    onError: (err) => alert("Chat Error: " + err.message)
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!isMounted) return <div className="h-screen w-full bg-[#111122]" />;

  return (
    <div className="flex h-screen w-full bg-[#111122] text-white overflow-hidden select-none">
      {/* Settings Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-6">
          <div className="w-full max-w-sm bg-[#1a1a2e] border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between mb-6">
              <h2 className="text-lg font-bold text-indigo-400">Settings</h2>
              <button onClick={() => setIsSettingsOpen(false)}><X className="w-5 h-5 opacity-50" /></button>
            </div>
            <p className="text-sm opacity-60 mb-8">Neural core v4.0 is fully synchronized.</p>
            <button onClick={() => setIsSettingsOpen(false)} className="w-full py-3 bg-indigo-600 rounded-xl font-bold">Close</button>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div className={`flex-shrink-0 bg-[#1a1a2e] border-r border-white/5 transition-all duration-300 ${isSidebarOpen ? "w-64" : "w-0 overflow-hidden"}`}>
         <div className="p-6 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-10">
              <div className="p-2 bg-indigo-600 rounded-lg"><Atom className="w-6 h-6" /></div>
              <span className="font-bold text-lg">Tron AI</span>
            </div>
            <div className="flex-1 space-y-2 overflow-y-auto no-scrollbar">
              <button onClick={startNewChat} className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span className="text-sm">New Chat</span>
              </button>
              <div className="pl-10 space-y-1">
                {dbChats.map((c) => (
                  <button key={c.id} onClick={() => loadConversation(c.id)} className={`w-full text-left p-2 rounded-lg text-xs truncate ${currentId === c.id ? 'bg-indigo-500/10 text-indigo-400' : 'text-white/40 hover:text-white'}`}>
                    {c.title || "Stream"}
                  </button>
                ))}
              </div>
            </div>
            <div className="pt-6 border-t border-white/5 space-y-4">
              <button onClick={() => setIsSettingsOpen(true)} className="flex items-center gap-3 text-sm text-white/50"><Settings className="w-4 h-4" />Settings</button>
              <button onClick={() => window.location.reload()} className="flex items-center gap-3 text-sm text-white/50"><LogOut className="w-4 h-4" />Log Out</button>
            </div>
         </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-[#111122]">
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 bg-white/5 rounded-lg"><Menu className="w-5 h-5 text-indigo-400" /></button>
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold text-emerald-500">Online</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-12 no-scrollbar">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center max-w-xl mx-auto text-center">
              <div className="p-6 bg-indigo-600/10 rounded-3xl mb-8"><Sparkles className="w-12 h-12 text-indigo-500" /></div>
              <h1 className="text-4xl font-bold mb-4">Hello, Admin.</h1>
              <p className="text-white/40 mb-12">I'm ready to manage your core directives.</p>
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="p-4 bg-white/5 rounded-2xl text-left border border-white/5">
                  <div className="p-2 bg-orange-500/20 rounded-lg w-fit mb-3"><BookOpen className="w-4 h-4 text-orange-500" /></div>
                  <h3 className="text-sm font-bold">Directives</h3>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl text-left border border-white/5">
                  <div className="p-2 bg-cyan-500/20 rounded-lg w-fit mb-3"><Zap className="w-4 h-4 text-cyan-500" /></div>
                  <h3 className="text-sm font-bold">Memory</h3>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-10">
              {messages.map((m) => (
                <div key={m.id} className={`flex gap-4 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${m.role === "user" ? "bg-indigo-600" : "bg-white/10"}`}>
                    {m.role === "user" ? <User className="w-4 h-4" /> : <Atom className="w-4 h-4" />}
                  </div>
                  <div className={`max-w-[85%] text-base ${m.role === "user" ? "text-white" : "text-white/80"}`}>{m.content}</div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-indigo-500/50 animate-pulse">
                  <Atom className="w-4 h-4 spin-slow" />
                  <span className="text-xs uppercase font-bold tracking-widest">Processing...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <div className="p-6 sm:p-12 pt-0">
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto bg-white/5 border border-white/5 rounded-[2rem] flex items-center px-6 h-16 hover:border-white/10 transition-all">
             <input value={input} onChange={handleInputChange} placeholder="Command Tron..." className="flex-1 bg-transparent border-none focus:ring-0 text-sm placeholder:text-white/20" />
             {isLoading ? (
               <button type="button" onClick={stop} className="p-2 bg-red-500/20 text-red-500 rounded-full"><Square className="w-4 h-4 fill-current" /></button>
             ) : (
               <button type="submit" disabled={!input.trim()} className={input.trim() ? "text-indigo-400" : "text-white/10"}><Send className="w-5 h-5 transform rotate-[-45deg]" /></button>
             )}
          </form>
        </div>
      </div>
    </div>
  );
}
