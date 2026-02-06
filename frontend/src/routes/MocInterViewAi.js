import React, { useState, useRef, useEffect, useContext } from 'react';
import { Mic, MicOff, Send, User, Bot, Sparkles, PhoneOff, Loader2, Play, Pause, Square, Volume2 } from 'lucide-react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import myContext from '../context/data/myContext';
import ReactMarkdown from 'react-markdown';
import { useSpeech } from "react-text-to-speech";

const MocInterviewai = () => {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const lastProcessedMessage = useRef(null); // Ref to prevent repeating the same message

  const context = useContext(myContext);
  const { aiInterview, messagesInterview, setMessagesInterview } = context;

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  // --- TEXT TO SPEECH SETUP ---
  const [speechText, setSpeechText] = useState("");
  const { speechStatus, start, pause, stop } = useSpeech({
    text: speechText,
    preserveQueue: true, // Critical: Don't wait for previous text to finish
  });

  // 1. IMPROVED AUTO-SPEAK LOGIC
  useEffect(() => {
    const lastMsg = messagesInterview[messagesInterview.length - 1];
    
    // Check if the message is from system and hasn't been spoken yet
    if (lastMsg && lastMsg.sendBy === 'system' && lastMsg !== lastProcessedMessage.current) {
      
      // Update ref immediately to prevent loops
      lastProcessedMessage.current = lastMsg;

      // Stop any current speech and clear buffer
      stop();
      
      // Update the state for the UI controls
      setSpeechText(lastMsg.content);
      
      // Stop mic to prevent the AI from hearing itself
      SpeechRecognition.stopListening();
      
      // Start speaking the NEW content after a brief delay for state propagation
      const timer = setTimeout(() => {
        // We pass the text directly here to ensure the latest content is used
        start(); 
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [messagesInterview]);

  // Sync mic after speech stops (Optional)
  useEffect(() => {
    if (speechStatus === 'stopped' && !isTyping) {
      // Uncomment if you want the mic to turn on automatically after AI finishes
      // SpeechRecognition.startListening({ continuous: true });
    }
  }, [speechStatus]);

  // Sync transcript
  useEffect(() => {
    if (transcript) setText(transcript);
  }, [transcript]);

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messagesInterview, isTyping]);

  const handleSendMessage = async (e) => {
    if (e) e.preventDefault();
    if (!text.trim() || isTyping) return;

    // Interrupt AI if user starts sending
    stop();

    const userText = text;
    const chatHistory = messagesInterview.map(msg => ({
      role: msg.sendBy === "user" ? "user" : "assistant",
      content: msg.content
    }));

    const userMessage = {
      sendBy: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: userText,
    };

    setMessagesInterview((prev) => [...prev, userMessage]);
    setText('');
    resetTranscript();
    setIsTyping(true);
    SpeechRecognition.stopListening();

    try {
      const data = await aiInterview(userText, chatHistory);
      if (data) {
        const botMessage = {
          sendBy: "system",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: data.text || data,
        };
        
        // We update state here; the useEffect above will handle the speech
        setMessagesInterview((prev) => [...prev, botMessage]);
      }
    } catch (err) {
      console.error("Interview AI Error: ", err);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleMic = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      stop(); // Stop AI speaking if user starts mic
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true, language: 'en-IN' });
    }
  };

  if (!browserSupportsSpeechRecognition) {
    return <div className="flex items-center justify-center h-screen text-white bg-black">Browser doesn't support speech recognition.</div>;
  }

  return (
    <div className="h-screen w-screen bg-[#050505] text-slate-200 flex flex-col overflow-hidden font-sans">
      {/* Header */}
      <header className="z-20 flex items-center justify-between p-4 border-b border-white/5 bg-black/80 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 border shadow-lg bg-blue-600/20 rounded-xl border-blue-500/30 shadow-blue-500/10">
            <Sparkles className="text-blue-400" size={20} />
          </div>
          <div>
            <h2 className="font-black text-xs uppercase tracking-[0.2em] text-white">AI Interviewer v2</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`w-1.5 h-1.5 rounded-full ${listening ? 'bg-red-500 animate-ping' : 'bg-slate-600'}`}></span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                {listening ? 'Recording Audio' : 'Ready'}
              </span>
            </div>
          </div>
        </div>

        {/* Visualizer */}
        {speechStatus === "started" && (
          <div className="items-center hidden gap-1 md:flex">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="w-1 bg-blue-500 rounded-full animate-bounce" style={{ height: `${Math.random() * 20 + 5}px`, animationDuration: `${0.5 + i / 10}s` }}></div>
            ))}
          </div>
        )}

        <button className="p-2.5 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded-xl transition-all border border-transparent hover:border-red-500/20">
          <PhoneOff size={20} />
        </button>
      </header>

      {/* Chat Area */}
      <section className="flex-1 overflow-y-auto p-4 md:px-24 py-10 space-y-10 custom-scrollbar bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent">
        {messagesInterview.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.sendBy === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
            <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center border ${
              msg.sendBy === 'user' ? 'bg-blue-600/10 border-blue-500/30' : 'bg-emerald-600/10 border-emerald-500/30'
            }`}>
              {msg.sendBy === 'user' ? <User size={18} className="text-blue-400" /> : <Bot size={18} className="text-emerald-400" />}
            </div>

            <div className={`max-w-[85%] md:max-w-[75%] p-5 rounded-3xl shadow-2xl relative group ${
              msg.sendBy === 'user' ? 'bg-blue-600 text-white rounded-tr-none shadow-blue-500/10' : 'bg-[#111] border border-white/5 text-slate-300 rounded-tl-none'
            }`}>
              {msg.sendBy === 'user' ? (
                <p className="text-sm font-medium leading-relaxed">{msg.content}</p>
              ) : (
                <div className="prose-sm prose prose-invert max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                  
                  {/* Speech Controls */}
                  <div className="flex items-center gap-3 pt-3 mt-4 border-t border-white/5">
                    <button 
                      onClick={() => { setSpeechText(msg.content); speechStatus === 'started' ? pause() : start(); }} 
                      className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-slate-500 hover:text-blue-400"
                    >
                      {speechStatus === "started" && speechText === msg.content ? <Pause size={14} /> : <Play size={14} />}
                    </button>
                    <button onClick={stop} className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-slate-500 hover:text-red-400">
                      <Square size={14} />
                    </button>
                    {speechStatus === "started" && speechText === msg.content && (
                      <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-blue-500/10">
                        <Volume2 size={10} className="text-blue-400 animate-pulse" />
                        <span className="text-[8px] uppercase font-bold text-blue-400">Speaking</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div className={`text-[9px] mt-3 uppercase font-bold tracking-widest opacity-30 ${msg.sendBy === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.time}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-4 animate-pulse">
            <div className="flex items-center justify-center w-10 h-10 border rounded-2xl bg-emerald-600/10 border-emerald-500/30">
              <Loader2 className="text-emerald-400 animate-spin" size={18} />
            </div>
            <div className="bg-[#111] border border-white/5 p-5 rounded-3xl rounded-tl-none">
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.4s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </section>

      {/* Input */}
      <footer className="p-6 md:px-24 bg-gradient-to-t from-black via-black/90 to-transparent">
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-emerald-600/20 rounded-[2rem] blur-xl opacity-40"></div>
          <div className="relative bg-[#0F0F0F] border border-white/10 rounded-[1.8rem] p-2 flex items-center gap-2 shadow-2xl">
            <button
              onClick={toggleMic}
              className={`p-4 rounded-2xl transition-all duration-300 group ${listening ? 'bg-red-500/20 text-red-500 border border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'bg-white/5 text-slate-400 border border-white/5 hover:bg-white/10'}`}
            >
              {listening ? <Mic size={24} className="animate-pulse" /> : <MicOff size={24} className="transition-colors group-hover:text-white" />}
            </button>

            <textarea
              rows={1}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              className="flex-1 px-4 py-3 text-sm text-white bg-transparent border-none outline-none resize-none placeholder:text-slate-700 max-h-32 md:text-base selection:bg-blue-500/30"
              placeholder={listening ? "Go ahead, I'm listening..." : "Type your answer or use the mic..."}
            />

            <button 
              onClick={handleSendMessage}
              disabled={!text.trim() || isTyping}
              className={`p-4 rounded-2xl transition-all duration-500 ${text.trim() && !isTyping ? 'bg-blue-600 text-white shadow-[0_0_25px_rgba(37,99,235,0.4)] hover:bg-blue-500' : 'bg-white/5 text-slate-800 cursor-not-allowed'}`}
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MocInterviewai;















