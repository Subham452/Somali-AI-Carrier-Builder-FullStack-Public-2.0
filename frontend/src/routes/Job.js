// // import React, { useState, useRef, useEffect, useContext } from 'react';
// // import { Plus, Mic, Send, Sparkles, Loader2, User, Bot, GitPullRequestDraft, X, Briefcase, FileText, Cpu, Trash2, Upload, CheckCircle, Copy, Download, Play, Pause, Square } from 'lucide-react';
// // import myContext from '../context/data/myContext';
// // import MarkDown from 'react-markdown';
// // import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
// // import { toast } from 'react-toastify';
// // import { useNavigate } from 'react-router-dom';

// // // PDF Renderer Imports
// // import { 
// //   Document, 
// //   Page, 
// //   Text, 
// //   View, 
// //   StyleSheet, 
// //   PDFDownloadLink,
// //   Font
// // } from '@react-pdf/renderer';

// // // Default Bot Image
// // import botDefaultImg from '../assets/dp.jpg';

// // // --- 1. Define Professional PDF Styles ---
// // const pdfStyles = StyleSheet.create({
// //   page: {
// //     padding: 50,
// //     backgroundColor: '#ffffff',
// //     fontFamily: 'Helvetica',
// //   },
// //   header: {
// //     marginBottom: 20,
// //     borderBottomWidth: 1,
// //     borderBottomColor: '#000',
// //     paddingBottom: 10,
// //   },
// //   nameTitle: {
// //     fontSize: 22,
// //     textAlign: 'center',
// //     fontWeight: 'bold',
// //     textTransform: 'uppercase',
// //   },
// //   contactInfo: {
// //     fontSize: 9,
// //     textAlign: 'center',
// //     marginTop: 4,
// //     color: '#444',
// //   },
// //   sectionHeading: {
// //     fontSize: 13,
// //     fontWeight: 'bold',
// //     marginTop: 15,
// //     marginBottom: 5,
// //     color: '#003366',
// //     textTransform: 'uppercase',
// //     borderBottomWidth: 0.5,
// //     borderBottomColor: '#cccccc',
// //   },
// //   bodyText: {
// //     fontSize: 10,
// //     lineHeight: 1.6,
// //     marginBottom: 4,
// //     textAlign: 'justify',
// //   },
// //   bulletRow: {
// //     flexDirection: 'row',
// //     marginBottom: 2,
// //     marginLeft: 10,
// //   },
// //   bullet: {
// //     width: 10,
// //     fontSize: 10,
// //   },
// //   bulletContent: {
// //     flex: 1,
// //     fontSize: 10,
// //     lineHeight: 1.4,
// //   }
// // });

// // // --- 2. Create the PDF Document Component ---
// // const MyDocument = ({ textContent, userName }) => {
// //   const lines = textContent.split('\n');

// //   return (
// //     <Document>
// //       <Page size="A4" style={pdfStyles.page}>
// //         <View style={pdfStyles.header}>
// //           <Text style={pdfStyles.nameTitle}>{userName || "Candidate Name"}</Text>
// //           <Text style={pdfStyles.contactInfo}>
// //             Fullstack Developer | GIET University | Placement Ready
// //           </Text>
// //         </View>

// //         <View>
// //           {lines.map((line, index) => {
// //             const cleanLine = line.replace(/[#*]/g, '').trim();
// //             if (!cleanLine) return null;

// //             // Handle Section Headings (Markdown ###)
// //             if (line.startsWith('###') || line.startsWith('##')) {
// //               return <Text key={index} style={pdfStyles.sectionHeading}>{cleanLine}</Text>;
// //             }

// //             // Handle Bullet Points (Markdown * or -)
// //             if (line.trim().startsWith('*') || line.trim().startsWith('-')) {
// //               return (
// //                 <View key={index} style={pdfStyles.bulletRow}>
// //                   <Text style={pdfStyles.bullet}>•</Text>
// //                   <Text style={pdfStyles.bulletContent}>{cleanLine}</Text>
// //                 </View>
// //               );
// //             }

// //             // Normal Text
// //             return <Text key={index} style={pdfStyles.bodyText}>{cleanLine}</Text>;
// //           })}
// //         </View>
// //       </Page>
// //     </Document>
// //   );
// // };

// // const Job = () => {
// //   const navigate = useNavigate();
// //   const context = useContext(myContext);
// //   const {
// //     askToAi,
// //     messagesToAi,
// //     setMessagesToAi,
// //     aiResumeData,
// //     setAiResumeData,
// //     aiBuildResume,
// //     authUser,
// //   } = context;

// //   const [inputValue, setInputValue] = useState("");
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [open, setOpen] = useState(false);
// //   const [selectModal, setSelectModal] = useState('');
// //   const [botImage, setBotImage] = useState(botDefaultImg);

// //   const textareaRef = useRef(null);
// //   const scrollRef = useRef(null);
// //   const fileInputRef = useRef(null);

// //   const data = authUser;

// //   // Auto-scroll logic
// //   useEffect(() => {
// //     scrollRef.current?.scrollIntoView({ behavior: "smooth" });
// //   }, [messagesToAi, isLoading]);

// //   // Textarea auto-resize
// //   useEffect(() => {
// //     if (textareaRef.current) {
// //       textareaRef.current.style.height = "auto";
// //       textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
// //     }
// //   }, [inputValue]);

// //   const handleOnSubmit = async () => {
// //     if (!inputValue?.trim() || isLoading) return;
// //     const userText = inputValue;
// //     setMessagesToAi(prev => [...prev, { sendBy: "user", content: userText }]);
// //     setIsLoading(true);
// //     setInputValue("");

// //     try {
// //       const aiResponse = await askToAi(userText, 'en');
// //       if (aiResponse) {
// //         setMessagesToAi(prev => [...prev, { sendBy: "ai", content: aiResponse.text || aiResponse }]);
// //       }
// //     } catch (err) {
// //       toast.error("AI connection failed");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const buildResume = async () => {
// //     if (!aiResumeData?.trim()) return toast.error("Please provide some data first.");
// //     try {
// //       setIsLoading(true);
// //       const aiResponse = await aiBuildResume(aiResumeData);
// //       if (aiResponse) {
// //         setAiResumeData(aiResponse.text || aiResponse);
// //         toast.success("Resume Optimized for ATS!");
// //       }
// //     } catch (err) {
// //       toast.error("Optimization failed.");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const copyToClipboard = (text) => {
// //     navigator.clipboard.writeText(text);
// //     toast.info("Copied to clipboard!");
// //   };

// //   return (
// //     <div className="w-screen h-screen bg-[#0A0A0A] text-slate-200 flex flex-col items-center overflow-hidden font-sans">

// //       {/* Header */}
// //       <header className='sticky top-0 z-10 flex justify-center w-full py-4 border-b border-white/5 bg-black/40 backdrop-blur-xl'>
// //         <div className='flex items-center gap-2 px-4 py-1 border rounded-full bg-white/5 border-white/10'>
// //           <Sparkles size={16} className={`${isLoading ? 'animate-pulse text-blue-400' : 'text-blue-400'}`} />
// //           <span className='text-sm font-medium tracking-tight tracking-widest uppercase text-slate-300'>Career AI Assistant</span>
// //         </div>
// //       </header>

// //       {/* Chat Area */}
// //       <section className='relative flex flex-col flex-1 w-full max-w-3xl px-4 overflow-y-auto custom-scrollbar'>
// //         {messagesToAi.length === 0 && !isLoading && (
// //           <div className="flex flex-col items-center justify-center flex-1 py-20 text-center">
// //             <div className="p-1 mb-6 border shadow-2xl rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 border-white/10">
// //               <img className='h-[7rem] w-[9rem] object-cover rounded-[22px]' src={botImage} alt="Profile" />
// //             </div>
// //             <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-white">Career Intelligence</h1>
// //             <p className="max-w-sm text-slate-500 uppercase text-[10px] font-bold tracking-widest">Optimizing resumes for GIET placement success.</p>
// //           </div>
// //         )}

// //         <div className="flex flex-col gap-8 py-10">
// //           {messagesToAi.map((msg, index) => (
// //             <div key={index} className={`flex gap-4 ${msg.sendBy === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
// //               <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${msg.sendBy === 'user' ? 'bg-purple-600/20 border-purple-500/30' : 'bg-blue-600/20 border-blue-500/30'}`}>
// //                 {msg.sendBy === 'user' ? <User size={14} className="text-purple-400" /> : <Bot size={14} className="text-blue-400" />}
// //               </div>
// //               <div className={`max-w-[85%] px-4 py-3 rounded-2xl ${msg.sendBy === 'user' ? 'bg-[#1E1E1E] border border-white/5 text-slate-100' : 'bg-[#111] border border-white/5 text-slate-300 prose prose-invert prose-sm max-w-none'}`}>
// //                 {msg.sendBy === 'user' ? <p className="text-sm leading-relaxed">{msg.content}</p> : <MarkDown>{msg.content}</MarkDown>}
// //               </div>
// //             </div>
// //           ))}
// //           {isLoading && <Loader2 className="mx-auto text-blue-400 animate-spin" />}
// //           <div ref={scrollRef} />
// //         </div>
// //       </section>

// //       {/* Toolbox Modal */}
// //       <Dialog open={open} onClose={() => { setOpen(false); setSelectModal(''); }} className="relative z-50">
// //         <DialogBackdrop className="fixed inset-0 bg-black/90 backdrop-blur-md" />
// //         <div className="fixed inset-0 z-10 flex items-center justify-center p-4">
// //           <DialogPanel className={`relative bg-[#121212] border border-white/10 rounded-3xl shadow-2xl ${selectModal === 'resume' ? 'max-w-6xl w-full' : 'max-w-lg w-full'} p-6`}>

// //             <div className="flex items-center justify-between mb-8">
// //               <DialogTitle className="text-2xl font-black tracking-tighter text-white uppercase">
// //                 {selectModal ? <button onClick={() => setSelectModal('')} className="mr-2 transition-colors hover:text-blue-400">←</button> : <Briefcase size={24} className="inline mr-2 text-blue-500" />}
// //                 {selectModal === 'resume' ? 'ATS Resume Builder' : 'Placement Toolbox'}
// //               </DialogTitle>
// //               <button onClick={() => setOpen(false)}><X size={24} className="text-slate-500 hover:text-white" /></button>
// //             </div>

// //             {selectModal === 'resume' ? (
// //               <div className="grid gap-8 md:grid-cols-2">
// //                 {/* Editor Side */}
// //                 <div className="space-y-4">
// //                   <div className="flex items-center justify-between">
// //                     <p className="text-[10px] font-bold tracking-widest text-blue-400 uppercase">Input Raw Experience</p>
// //                     <button onClick={() => copyToClipboard(aiResumeData)} className="transition-colors text-slate-500 hover:text-white"><Copy size={16} /></button>
// //                   </div>
// //                   <textarea 
// //                     value={aiResumeData} 
// //                     onChange={(e) => setAiResumeData(e.target.value)} 
// //                     className="w-full p-4 text-white bg-black border border-white/10 rounded-xl focus:border-blue-500 outline-none min-h-[350px] text-sm custom-scrollbar" 
// //                     placeholder="Describe your projects, skills, and work history..." 
// //                   />
// //                   <button onClick={buildResume} disabled={isLoading} className="flex items-center justify-center w-full gap-2 py-4 font-black transition-all bg-blue-600 shadow-lg rounded-2xl hover:bg-blue-500 shadow-blue-600/20">
// //                     {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />} OPTIMIZE FOR ATS
// //                   </button>
// //                 </div>

// //                 {/* Preview Side */}
// //                 <div className="flex flex-col overflow-hidden bg-white border shadow-xl border-slate-200 rounded-2xl">
// //                   <div className="flex items-center justify-between p-4 border-b bg-slate-50 border-slate-200">
// //                     <p className="text-[10px] font-bold tracking-widest uppercase text-slate-500">Document Preview</p>
// //                     <PDFDownloadLink
// //                       document={<MyDocument textContent={aiResumeData} userName={data?.userInfo?.userName} />}
// //                       fileName={`Resume_${data?.userInfo?.userName || 'Candidate'}.pdf`}
// //                       className="flex items-center gap-2 px-4 py-2 text-[10px] font-bold text-white transition-all bg-slate-900 rounded-xl hover:bg-black uppercase tracking-tighter"
// //                     >
// //                       {({ loading }) => (loading ? 'Generating...' : 'Download PDF')}
// //                     </PDFDownloadLink>
// //                   </div>

// //                   <div className="flex-1 overflow-y-auto max-h-[450px] p-10 bg-white text-black text-left custom-scrollbar" style={{ backgroundColor: '#ffffff', color: '#000000' }}>
// //                     <div className="prose-sm prose text-black prose-slate max-w-none">
// //                        <MarkDown>{aiResumeData || "Optimize your data to generate the preview..."}</MarkDown>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             ) : (
// //               <div className="grid gap-4">
// //                 <button onClick={() => setSelectModal('resume')} className="flex items-center gap-5 p-5 text-left transition-all border border-white/5 rounded-2xl bg-white/5 hover:bg-white/10 group">
// //                   <div className="p-3 text-blue-400 bg-blue-500/10 rounded-xl"><FileText size={32} /></div>
// //                   <div><h4 className="font-bold tracking-tight text-white uppercase">ATS Resume Maker</h4><p className="text-xs text-slate-500">Tailor your profile for specific job descriptions.</p></div>
// //                 </button>
// //                 <button onClick={() => navigate('/moc-interview')} className="flex items-center gap-5 p-5 text-left transition-all border border-white/5 rounded-2xl bg-white/5 hover:bg-white/10 group">
// //                   <div className="p-3 text-emerald-400 bg-emerald-500/10 rounded-xl"><Cpu size={32} /></div>
// //                   <div><h4 className="font-bold tracking-tight text-white uppercase">AI Mock Interview</h4><p className="text-xs text-slate-500">Practice behavioral and technical rounds.</p></div>
// //                 </button>
// //               </div>
// //             )}
// //           </DialogPanel>
// //         </div>
// //       </Dialog>

// //       {/* Input Bar */}
// //       <footer className='relative z-10 w-full max-w-4xl px-4 pt-2 pb-8'>
// //         <div className='relative group'>
// //           <div className='absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[2.5rem] blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500'></div>
// //           <div className='relative bg-[#171717]/90 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-[2.2rem] p-3 md:p-4 flex items-center gap-2'>
// //             <button onClick={() => setOpen(true)} className='p-3 transition-all border rounded-2xl bg-white/5 hover:bg-white/10 text-slate-400 border-white/5 active:scale-95'>
// //               <GitPullRequestDraft size={20} />
// //             </button>
// //             <textarea
// //               ref={textareaRef}
// //               rows={1}
// //               className='flex-1 py-2 text-lg text-white bg-transparent outline-none resize-none placeholder:text-slate-600'
// //               placeholder='Ask about your career or placement prep...'
// //               value={inputValue}
// //               onChange={(e) => setInputValue(e.target.value)}
// //               onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleOnSubmit(); } }}
// //             />
// //             <button onClick={handleOnSubmit} disabled={!inputValue?.trim() || isLoading} className={`p-3.5 rounded-2xl transition-all ${inputValue?.trim() && !isLoading ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'bg-white/5 text-slate-600'}`}>
// //               {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
// //             </button>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // };

// // export default Job;


// import React, { useState, useRef, useEffect, useContext } from 'react';
// import { Plus, Mic, Send, Sparkles, Loader2, User, Bot, GitPullRequestDraft, X, Briefcase, FileText, Cpu, Trash2, Upload, CheckCircle, Copy, Download, Play, Pause, Square } from 'lucide-react';
// import myContext from '../context/data/myContext';
// import MarkDown from 'react-markdown';
// import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
// import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';

// // PDF Renderer Imports
// import { 
//   Document, 
//   Page, 
//   Text, 
//   View, 
//   StyleSheet, 
//   PDFDownloadLink,
//   Font
// } from '@react-pdf/renderer';

// // Default Bot Image
// import botDefaultImg from '../assets/dp.jpg';

// // --- 1. Professional PDF Styles (ATS Optimized) ---
// const pdfStyles = StyleSheet.create({
//   page: {
//     padding: 45,
//     backgroundColor: '#ffffff',
//     fontFamily: 'Helvetica',
//   },
//   header: {
//     marginBottom: 20,
//     borderBottomWidth: 1.5,
//     borderBottomColor: '#111827',
//     paddingBottom: 10,
//     alignItems: 'center'
//   },
//   nameTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     textTransform: 'uppercase',
//     color: '#111827',
//   },
//   contactLine: {
//     fontSize: 9,
//     marginTop: 4,
//     color: '#4B5563',
//     letterSpacing: 0.5
//   },
//   sectionHeading: {
//     fontSize: 12,
//     fontWeight: 'bold',
//     marginTop: 14,
//     marginBottom: 6,
//     color: '#1E40AF', // Professional Blue
//     textTransform: 'uppercase',
//     backgroundColor: '#F3F4F6',
//     padding: 3,
//     paddingLeft: 6,
//   },
//   bodyText: {
//     fontSize: 10,
//     lineHeight: 1.5,
//     marginBottom: 4,
//     color: '#374151',
//     textAlign: 'justify',
//   },
//   bulletRow: {
//     flexDirection: 'row',
//     marginBottom: 3,
//     paddingLeft: 8,
//   },
//   bulletIcon: {
//     width: 10,
//     fontSize: 10,
//     color: '#1E40AF'
//   },
//   bulletText: {
//     flex: 1,
//     fontSize: 10,
//     lineHeight: 1.4,
//     color: '#374151',
//   }
// });

// // --- 2. Advanced PDF Component ---
// const MyDocument = ({ textContent, userName }) => {
//   const lines = textContent.split('\n');

//   return (
//     <Document title={`${userName}_Resume`}>
//       <Page size="A4" style={pdfStyles.page}>
//         {/* Header Section */}
//         <View style={pdfStyles.header}>
//           <Text style={pdfStyles.nameTitle}>{userName || "Professional Candidate"}</Text>
//           <Text style={pdfStyles.contactLine}>
//             Fullstack Developer • GIET University Alumni • Placement Candidate
//           </Text>
//         </View>

//         {/* Content Parsing */}
//         <View>
//           {lines.map((line, index) => {
//             const cleanLine = line.replace(/[#*]/g, '').trim();
//             if (!cleanLine) return <View key={index} style={{ height: 4 }} />;

//             // Detect Main Sections (Markdown ## or ###)
//             if (line.startsWith('##')) {
//               return <Text key={index} style={pdfStyles.sectionHeading}>{cleanLine}</Text>;
//             }

//             // Detect STAR Method Bullets
//             if (line.trim().startsWith('*') || line.trim().startsWith('-')) {
//               return (
//                 <View key={index} style={pdfStyles.bulletRow}>
//                   <Text style={pdfStyles.bulletIcon}>•</Text>
//                   <Text style={pdfStyles.bulletText}>{cleanLine}</Text>
//                 </View>
//               );
//             }

//             return <Text key={index} style={pdfStyles.bodyText}>{cleanLine}</Text>;
//           })}
//         </View>
//       </Page>
//     </Document>
//   );
// };

// const Job = () => {
//   const navigate = useNavigate();
//   const context = useContext(myContext);
//   const {
//     askToAi,
//     messagesToAi,
//     setMessagesToAi,
//     aiResumeData,
//     setAiResumeData,
//     aiBuildResume,
//     authUser,
//   } = context;

//   const [inputValue, setInputValue] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [selectModal, setSelectModal] = useState('');
//   const [botImage, setBotImage] = useState(botDefaultImg);

//   const textareaRef = useRef(null);
//   const scrollRef = useRef(null);

//   // Persistence logic for User Info
//   const userDisplayName = authUser?.userInfo?.userName || "Candidate";

//   useEffect(() => {
//     scrollRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messagesToAi, isLoading]);

//   useEffect(() => {
//     if (textareaRef.current) {
//       textareaRef.current.style.height = "auto";
//       textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
//     }
//   }, [inputValue]);

//   const handleOnSubmit = async () => {
//     if (!inputValue?.trim() || isLoading) return;
//     const userText = inputValue;
//     setMessagesToAi(prev => [...prev, { sendBy: "user", content: userText }]);
//     setIsLoading(true);
//     setInputValue("");

//     try {
//       const aiResponse = await askToAi(userText, 'en');
//       if (aiResponse) {
//         setMessagesToAi(prev => [...prev, { sendBy: "ai", content: aiResponse.text || aiResponse }]);
//       }
//     } catch (err) {
//       toast.error("AI connection lost. Please retry.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

// const buildResume = async () => {
//   if (!aiResumeData?.trim()) return toast.error("Please paste your raw profile data first.");
//   try {
//     setIsLoading(true);
//     const aiResponse = await aiBuildResume(aiResumeData);
//     if (aiResponse) {
//       setAiResumeData(aiResponse.text || aiResponse);
//       toast.success("Resume Optimized for High-ATS Score!");
//     }
//   } catch (err) {
//     toast.error("Optimization failed. Check network.");
//   } finally {
//     setIsLoading(false);
//   }
// };

//   return (
//     <div className="w-screen h-screen bg-[#050505] text-slate-200 flex flex-col items-center overflow-hidden font-sans">

//       {/* Header with Glassmorphism */}
//       <header className='sticky top-0 z-10 flex items-center justify-between w-full px-8 py-4 border-b border-white/5 bg-black/60 backdrop-blur-2xl'>
//         <div className='flex items-center gap-3'>
//           <div className='p-2 border bg-blue-600/20 rounded-xl border-blue-500/30'>
//              <Sparkles size={18} className={`${isLoading ? 'animate-spin text-blue-400' : 'text-blue-400'}`} />
//           </div>
//           <span className='text-xs font-black tracking-[0.2em] uppercase text-white'>AI Placement Officer</span>
//         </div>
//         <div className='flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10'>
//            <div className='w-2 h-2 bg-green-500 rounded-full animate-pulse' />
//            <span className='text-[10px] font-bold uppercase text-slate-400 tracking-wider'>Cloud Synced</span>
//         </div>
//       </header>

//       {/* Dynamic Chat Area */}
//       <section className='relative flex flex-col flex-1 w-full max-w-4xl px-6 overflow-y-auto custom-scrollbar'>
//         {messagesToAi.length === 0 && !isLoading && (
//           <div className="flex flex-col items-center justify-center flex-1 py-20 text-center duration-700 animate-in fade-in slide-in-from-bottom-8">
//             <div className="p-1 mb-8 border-2 shadow-blue-500/20 shadow-2xl rounded-[2.5rem] bg-gradient-to-br from-blue-500/10 to-purple-600/10 border-white/10">
//               <img className='h-[8rem] w-[10rem] object-cover rounded-[2.2rem]' src={botImage} alt="Officer" />
//             </div>
//             <h1 className="mb-3 text-5xl font-black tracking-tighter text-white">Placement Intelligence.</h1>
//             <p className="max-w-md font-medium text-slate-400">I'm your GIET career assistant. Let's optimize your resume or practice for your upcoming technical interview.</p>
//           </div>
//         )}

//         <div className="flex flex-col gap-10 py-10">
//           {messagesToAi.map((msg, index) => (
//             <div key={index} className={`flex gap-5 ${msg.sendBy === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in slide-in-from-bottom-4 duration-300`}>
//               <div className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center border ${msg.sendBy === 'user' ? 'bg-blue-600 border-blue-400 shadow-lg shadow-blue-500/20' : 'bg-white/5 border-white/10'}`}>
//                 {msg.sendBy === 'user' ? <User size={18} className="text-white" /> : <Bot size={18} className="text-blue-400" />}
//               </div>
//               <div className={`max-w-[80%] px-6 py-4 rounded-[1.8rem] shadow-2xl ${msg.sendBy === 'user' ? 'bg-[#111] border border-white/10 text-white rounded-tr-none' : 'bg-[#1a1a1a] border border-white/5 text-slate-300 rounded-tl-none prose prose-invert prose-sm'}`}>
//                 {msg.sendBy === 'user' ? <p className="text-sm font-medium leading-relaxed">{msg.content}</p> : <MarkDown>{msg.content}</MarkDown>}
//               </div>
//             </div>
//           ))}
//           {isLoading && (
//             <div className='flex items-center justify-center gap-3 py-4 opacity-50'>
//               <Loader2 className="text-blue-500 animate-spin" size={20} />
//               <span className='text-xs font-bold tracking-widest uppercase'>AI is thinking...</span>
//             </div>
//           )}
//           <div ref={scrollRef} />
//         </div>
//       </section>

//       {/* Advanced Modal System */}
//       <Dialog open={open} onClose={() => { setOpen(false); setSelectModal(''); }} className="relative z-50">
//         <DialogBackdrop className="fixed inset-0 transition-opacity bg-black/80 backdrop-blur-2xl" />
//         <div className="fixed inset-0 z-10 flex items-center justify-center p-6">
//           <DialogPanel className={`relative bg-[#0F0F0F] border border-white/10 rounded-[2.5rem] shadow-[0_0_50px_rgba(37,99,235,0.15)] transition-all duration-500 ${selectModal === 'resume' ? 'max-w-6xl w-full' : 'max-w-lg w-full'} p-8`}>

//             <div className="flex items-center justify-between mb-10">
//               <DialogTitle className="text-3xl italic font-black tracking-tighter text-white uppercase">
//                 {selectModal ? <button onClick={() => setSelectModal('')} className="p-2 mr-3 transition-all hover:bg-white/5 rounded-xl">←</button> : <Cpu size={28} className="inline mr-3 text-blue-500" />}
//                 {selectModal === 'resume' ? 'ATS Optimization' : 'AI Modules'}
//               </DialogTitle>
//               <button onClick={() => setOpen(false)} className='p-2 transition-transform duration-300 hover:rotate-90'><X size={28} className="text-slate-500 hover:text-white" /></button>
//             </div>

// {selectModal === 'resume' ? (
//   <div className="grid gap-10 md:grid-cols-2">
//     <div className="space-y-5">
//       <div className="flex items-center justify-between px-2">
//         <p className="text-[10px] font-black tracking-[0.2em] text-blue-400 uppercase">Profile Raw Data</p>
//         <button onClick={() => { navigator.clipboard.writeText(aiResumeData); toast.info("Copied to clipboard"); }} className="transition-colors text-slate-500 hover:text-white"><Copy size={18} /></button>
//       </div>
//       <textarea 
//         value={aiResumeData} 
//         onChange={(e) => setAiResumeData(e.target.value)} 
//         className="w-full p-5 text-white bg-black border border-white/10 rounded-3xl focus:border-blue-500 outline-none min-h-[400px] text-sm leading-relaxed custom-scrollbar shadow-inner" 
//         placeholder="Paste your current resume content or project descriptions here..." 
//       />
//       <button onClick={buildResume} disabled={isLoading} className="flex items-center justify-center w-full gap-3 py-5 font-black text-xs tracking-widest transition-all bg-blue-600 shadow-xl shadow-blue-600/20 rounded-[1.5rem] hover:bg-blue-500 active:scale-95 uppercase">
//         {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />} Optimize for placement
//       </button>
//     </div>

//     <div className="flex flex-col overflow-hidden bg-white border-2 border-white/5 shadow-2xl rounded-[2rem]">
//       <div className="flex items-center justify-between p-5 border-b bg-slate-50 border-slate-100">
//         <div className='flex items-center gap-2'>
//            <FileText size={16} className='text-slate-400'/>
//            <p className="text-[10px] font-black tracking-widest uppercase text-slate-500 italic">ATS Preview</p>
//         </div>
//         <PDFDownloadLink
//           document={<MyDocument textContent={aiResumeData} userName={userDisplayName} />}
//           fileName={`${userDisplayName}_ATS_Resume.pdf`}
//           className="flex items-center gap-2 px-5 py-2.5 text-[10px] font-black text-white transition-all bg-[#111827] rounded-xl hover:bg-black uppercase shadow-lg active:scale-95"
//         >
//           {({ loading }) => (loading ? 'Processing...' : 'Download PDF')}
//         </PDFDownloadLink>
//       </div>

//       <div className="flex-1 overflow-y-auto max-h-[450px] p-12 bg-white text-black text-left custom-scrollbar">
//         <article className="prose-sm prose prose-slate max-w-none prose-headings:text-blue-800 prose-strong:text-black">
//            <MarkDown>{aiResumeData || "Optimized data will appear here..."}</MarkDown>
//         </article>
//       </div>
//     </div>
//   </div>
// ) : (
//   <div className="grid gap-5">
//     <button onClick={() => setSelectModal('resume')} className="flex items-center gap-6 p-6 text-left border border-white/5 rounded-[2rem] bg-white/5 hover:bg-blue-600/10 hover:border-blue-500/30 group transition-all duration-300">
//       <div className="p-4 text-blue-400 transition-transform bg-blue-500/10 rounded-2xl group-hover:scale-110"><FileText size={36} /></div>
//       <div><h4 className="text-lg font-black tracking-tight text-white uppercase">Resume Architect</h4><p className="text-sm font-medium text-slate-500">Generate ATS-ready PDFs for tech roles.</p></div>
//     </button>
//     <button onClick={() => navigate('/moc-interview')} className="flex items-center gap-6 p-6 text-left border border-white/5 rounded-[2rem] bg-white/5 hover:bg-emerald-600/10 hover:border-emerald-500/30 group transition-all duration-300">
//       <div className="p-4 transition-transform text-emerald-400 bg-emerald-500/10 rounded-2xl group-hover:scale-110"><Cpu size={36} /></div>
//       <div><h4 className="text-lg font-black tracking-tight text-white uppercase">Technical Simulator</h4><p className="text-sm font-medium text-slate-500">Practice mock interviews with AI feedback.</p></div>
//     </button>
//   </div>
// )}
//           </DialogPanel>
//         </div>
//       </Dialog>

//       {/* Floating Input Dock */}
//       <footer className='relative z-10 w-full max-w-5xl px-6 pt-2 pb-10'>
//         <div className='relative group'>
//           <div className='absolute -inset-2 bg-gradient-to-r from-blue-600/30 via-indigo-600/30 to-purple-600/30 rounded-[3rem] blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-1000'></div>
//           <div className='relative bg-[#111111]/80 backdrop-blur-3xl border border-white/10 shadow-2xl rounded-[2.5rem] p-3 md:p-4 flex items-center gap-3'>
//             <button onClick={() => setOpen(true)} className='p-4 rounded-[1.5rem] bg-white/5 hover:bg-white/10 text-blue-400 border border-white/5 transition-all shadow-xl active:scale-90'>
//               <GitPullRequestDraft size={22} />
//             </button>
//             <textarea
//               ref={textareaRef}
//               rows={1}
//               className='flex-1 py-3 text-lg font-medium text-white bg-transparent outline-none resize-none placeholder:text-slate-700'
//               placeholder='Describe your placement target (e.g. TCS Technical Round)...'
//               value={inputValue}
//               onChange={(e) => setInputValue(e.target.value)}
//               onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleOnSubmit(); } }}
//             />
//             <button onClick={handleOnSubmit} disabled={!inputValue?.trim() || isLoading} className={`p-4 rounded-[1.5rem] transition-all flex items-center justify-center ${inputValue?.trim() && !isLoading ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/40' : 'bg-white/5 text-slate-700'}`}>
//               {isLoading ? <Loader2 className="animate-spin" size={22} /> : <Send size={22} />}
//             </button>
//           </div>
//         </div>
//         <p className='text-center mt-5 text-[9px] font-black uppercase tracking-[0.4em] text-slate-600'>Engineering Success at <span className='text-blue-500'>GIET University</span></p>
//       </footer>
//     </div>
//   );
// };

// export default Job;



import React, { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

// --- Icons ---
import {
  Sparkles, Loader2, User, Bot, GitPullRequestDraft,
  Upload, Download, FileText, Cpu, Send,
  PieChart as PieIcon, Image as ImageIcon, Copy, Check, X
} from 'lucide-react';

// --- UI & Utils ---
import MarkDown from 'react-markdown';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { toast } from 'react-toastify';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

// --- PDF Viewer Imports (react-pdf) ---
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

// --- PDF Generator Imports (@react-pdf/renderer) ---
import {
  Document as GenDocument,
  Page as GenPage,
  Text as GenText,
  View as GenView,
  StyleSheet as GenStyleSheet,
  PDFDownloadLink
} from '@react-pdf/renderer';

// --- PDF Parser Imports ---
import * as pdfjsLib from 'pdfjs-dist';

// --- Internal ---
import myContext from '../context/data/myContext';
import botDefaultImg from '../assets/dp.jpg';

// ============================================================================
// 1. WORKER CONFIGURATION (Fixes "Failed to fetch" errors)
// ============================================================================
const workerUrl = `//unpkg.com/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs`;
pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

// ============================================================================
// 2. PDF GENERATOR STYLES (Markdown Support)
// ============================================================================
const pdfGenStyles = GenStyleSheet.create({
  page: { 
    padding: 40, 
    backgroundColor: '#ffffff', 
    fontFamily: 'Helvetica',
    fontSize: 11,
    color: '#333333',
    lineHeight: 1.5 
  },
  header: { 
    borderBottomWidth: 2, 
    borderBottomColor: '#2563eb', 
    paddingBottom: 10, 
    marginBottom: 20 
  },
  name: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#111827', 
    textTransform: 'uppercase', 
    marginBottom: 4 
  },
  sub: { 
    fontSize: 10, 
    color: '#6b7280', 
    marginBottom: 2 
  },
  // Markdown Specifics
  heading: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 6,
    color: '#2563eb',
    textTransform: 'uppercase',
    backgroundColor: '#f3f4f6',
    padding: 4
  },
  paragraph: {
    marginBottom: 6,
    textAlign: 'justify'
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 4,
    paddingLeft: 10
  },
  bulletDot: {
    width: 10,
    fontSize: 14,
    marginTop: -2,
    color: '#2563eb'
  },
  bulletContent: {
    flex: 1
  },
  bold: {
    fontWeight: 'bold',
    color: '#000000'
  }
});

// ============================================================================
// 3. MARKDOWN TO PDF PARSER ENGINE
// ============================================================================

// Helper to parse **bold** inside text strings
const renderStyledText = (text) => {
  if (!text) return "";
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <GenText key={index} style={pdfGenStyles.bold}>
          {part.replace(/\*\*/g, '')}
        </GenText>
      );
    }
    return <GenText key={index}>{part}</GenText>;
  });
};

// Main Parser Component
const MarkdownPDF = ({ content }) => {
  if (!content) return null;

  return content.split('\n').map((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return <GenView key={index} style={{ height: 6 }} />;

    // 1. Headings (Start with #)
    if (trimmed.startsWith('#')) {
      return (
        <GenText key={index} style={pdfGenStyles.heading}>
          {trimmed.replace(/^#+\s*/, '').toUpperCase()}
        </GenText>
      );
    }

    // 2. Bullet Points (Start with - or *)
    if (trimmed.match(/^[-*]\s+/)) {
      const cleanText = trimmed.replace(/^[-*]\s+/, '');
      return (
        <GenView key={index} style={pdfGenStyles.bulletPoint}>
          <GenText style={pdfGenStyles.bulletDot}>•</GenText>
          <GenView style={pdfGenStyles.bulletContent}>
            <GenText>{renderStyledText(cleanText)}</GenText>
          </GenView>
        </GenView>
      );
    }

    // 3. Regular Paragraphs
    return (
      <GenText key={index} style={pdfGenStyles.paragraph}>
        {renderStyledText(trimmed)}
      </GenText>
    );
  });
};

// The Actual Document Component
const ResumePDFDocument = ({ textContent, userName }) => (
  <GenDocument title={`${userName}_Resume`}>
    <GenPage size="A4" style={pdfGenStyles.page}>
      <GenView style={pdfGenStyles.header}>
        <GenText style={pdfGenStyles.name}>{userName || "Candidate Name"}</GenText>
        <GenText style={pdfGenStyles.sub}>Generated via AI Placement Hub</GenText>
      </GenView>
      <GenView>
        <MarkdownPDF content={textContent} />
      </GenView>
      <GenText 
        style={{ position: 'absolute', bottom: 30, left: 0, right: 0, textAlign: 'center', fontSize: 9, color: '#9ca3af' }}
        render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} 
        fixed 
      />
    </GenPage>
  </GenDocument>
);

// ============================================================================
// 4. UTILITY COMPONENTS
// ============================================================================

const PageWrapper = ({ pageNumber }) => {
  const pageRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const downloadAsImage = () => {
    if (!pageRef.current) return;
    const canvas = pageRef.current.querySelector('canvas');
    if (!canvas) {
      toast.error("Page rendering...");
      return;
    }
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = `resume_page_${pageNumber}.png`;
    link.click();
    toast.success(`Page ${pageNumber} Saved as Image!`);
  };

  return (
    <div
      ref={pageRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative mb-8 transition-all duration-300 bg-white border border-gray-200 shadow-xl rounded-xl hover:shadow-2xl group"
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100">
        <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase">Page {pageNumber}</h3>
        <span className="px-2 py-0.5 text-[10px] text-emerald-600 bg-emerald-50 rounded-md font-bold">HQ Preview</span>
      </div>

      <div className="relative overflow-hidden">
        <Page
          pageNumber={pageNumber}
          width={550}
          renderTextLayer={false}
          renderAnnotationLayer={false}
          className="h-auto max-w-full"
        />
        <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={downloadAsImage}
            className="flex items-center gap-2 px-6 py-3 font-bold text-gray-900 transition-all transform translate-y-4 bg-white rounded-full shadow-lg group-hover:translate-y-0 hover:bg-blue-50 hover:text-blue-600"
          >
            <ImageIcon size={18} /> Download Image
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. MAIN JOB COMPONENT
// ============================================================================

const Job = () => {
  const navigate = useNavigate();
  const { askToAi, messagesToAi, setMessagesToAi, aiResumeData, setAiResumeData, aiBuildResume, authUser } = useContext(myContext);

  // --- UI State ---
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false); // Main Dashboard Modal
  const [morDoc, setMorDoc] = useState(false); // Doc Viewer Modal
  const [docTab, setDocTab] = useState('view');
  const [activeTab, setActiveTab] = useState('analytics');
  const [isParsing, setIsParsing] = useState(false);

  // --- Data State ---
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [numPages, setNumPages] = useState(null);
  const [extractedText, setExtractedText] = useState(""); // RAW PDF Text
  const [copied, setCopied] = useState(false);

  // --- Refs ---
  const scrollRef = useRef(null);
  const fileInputRef = useRef(null);
  const userDisplayName = authUser?.userInfo?.userName || "Candidate";

  const skillData = [
    { name: 'Technical', value: 85, color: '#3b82f6' },
    { name: 'Projects', value: 70, color: '#8b5cf6' },
    { name: 'Soft Skills', value: 90, color: '#10b981' }
  ];

  useEffect(() => { scrollRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messagesToAi, isLoading]);

  // --- FILE UPLOAD & EXTRACTION ---
  const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile || selectedFile.type !== 'application/pdf') {
      return toast.error("Please upload a valid PDF file.");
    }

    setFile(selectedFile);
    setFileName(selectedFile.name);
    setNumPages(null);
    setIsParsing(true);

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
      let fullText = "";

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items.map(item => item.str).join(' ');
        fullText += pageText + "\n\n";
      }

      setExtractedText(fullText); // Save original text
      setAiResumeData(fullText);  // Pre-fill editor
      setActiveTab('resume');
      setOpen(true);
      toast.success("Resume Parsed Successfully!");
    } catch (error) {
      console.error("PDF Error:", error);
      toast.error("Failed to extract text.");
    } finally {
      setIsParsing(false);
    }
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const buildResume = async () => {
    if (!aiResumeData?.trim()) return toast.error("No resume data found.");
    try {
      setIsLoading(true);
      const res = await aiBuildResume(aiResumeData);
      if (res) {
        setAiResumeData(res.text || res);
        toast.success("Resume Optimized for ATS!");
      }
    } catch (err) {
      toast.error("Optimization failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOnSubmit = async () => {
    if (!inputValue.trim() || isLoading) return;
    setMessagesToAi(prev => [...prev, { sendBy: "user", content: inputValue }]);
    setIsLoading(true);
    setInputValue("");
    const contextPrompt = `Context: ${extractedText ? "User has extracted text." : "No extracted text."} \nUser Query: ${inputValue}`;
    const res = await askToAi(contextPrompt, 'en');
    setMessagesToAi(prev => [...prev, { sendBy: "ai", content: res.text || res }]);
    setIsLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(extractedText);
    setCopied(true);
    toast.success("Text Copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-screen h-screen bg-[#050505] text-slate-200 flex flex-col overflow-hidden font-sans relative">

      {/* HEADER */}
      <header className='sticky top-0 z-10 flex items-center justify-between px-8 py-4 border-b border-white/5 bg-black/60 backdrop-blur-2xl'>
        <div className='flex items-center gap-3'>
          <Sparkles className='text-blue-500' size={20} />
          <span className='text-xs font-black tracking-widest text-white uppercase'>AI Placement Hub</span>
        </div>
        <div className='flex gap-4'>
          <input
            type="file"
            accept=".pdf"
            className="hidden"
            ref={fileInputRef}
            onChange={handleFileUpload}
          />
          <button
            onClick={() => fileInputRef.current.click()}
            className='px-6 py-2 bg-blue-600 text-white text-[10px] font-black uppercase rounded-full flex items-center gap-2 hover:bg-blue-500 transition-all'
            disabled={isParsing}
          >
            {isParsing ? <Loader2 className="animate-spin" size={14} /> : <Upload size={14} />}
            {isParsing ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>
      </header>

      {/* CHAT AREA */}
      <main className='flex-1 w-full max-w-4xl px-6 mx-auto overflow-y-auto custom-scrollbar'>
        <div className="flex flex-col gap-10 py-10">
          {messagesToAi.length === 0 && !isLoading && (
            <div className='py-20 text-center'>
              <div className='inline-block p-1 border-2 border-white/10 rounded-[2.5rem] mb-6 shadow-2xl'>
                <img src={botDefaultImg} className='h-32 w-40 object-cover rounded-[2.2rem]' alt="AI" />
              </div>
              <h1 className='mb-4 text-5xl font-black tracking-tighter'>Architect Your Future.</h1>
              <p className='max-w-md mx-auto text-slate-500'>Upload your resume for a 3D skill analysis or ask me to optimize it for top-tier companies.</p>
            </div>
          )}
          {messagesToAi.map((msg, i) => (
            <div key={i} className={`flex gap-5 ${msg.sendBy === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in duration-300`}>
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${msg.sendBy === 'user' ? 'bg-blue-600 border-blue-400' : 'bg-[#111] border-white/10'}`}>
                {msg.sendBy === 'user' ? <User size={18} /> : <Bot size={18} className='text-blue-400' />}
              </div>
              <div className={`max-w-[80%] px-6 py-4 rounded-[1.8rem] shadow-2xl ${msg.sendBy === 'user' ? 'bg-[#0F0F0F] border border-white/10 text-white rounded-tr-none' : 'bg-[#181818] border border-white/5 text-slate-300 rounded-tl-none'}`}>
                {msg.sendBy === 'user' ? (
                  <p className="text-sm font-medium leading-relaxed">{msg.content}</p>
                ) : (
                  <div className="prose-sm prose prose-invert max-w-none">
                    <MarkDown>{msg.content}</MarkDown>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && <Loader2 className='mx-auto text-blue-500 animate-spin' size={24} />}
          <div ref={scrollRef} />
        </div>
      </main>

      {/* FOOTER & DOC BUTTON */}
      <footer className='relative w-full max-w-5xl p-6 mx-auto'>
        {file && (
            <div className="absolute -top-16 right-6 animate-in fade-in slide-in-from-bottom-4">
                <button 
                    onClick={() => setMorDoc(true)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-black transition-all bg-white shadow-lg rounded-2xl hover:scale-105 hover:bg-gray-100"
                >
                    <FileText size={16} className="text-blue-600"/>
                    DOC TOOLS
                </button>
            </div>
        )}

        <div className='relative bg-[#111]/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-3 flex items-center gap-3 shadow-2xl group'>
          <button onClick={() => setOpen(true)} className='p-4 text-blue-400 transition-all bg-white/5 rounded-2xl hover:bg-white/10'><GitPullRequestDraft /></button>
          
          <button onClick={() => fileInputRef.current.click()} className='px-6 py-2 bg-blue-600 text-white text-[10px] font-black uppercase rounded-full flex items-center gap-2 hover:bg-blue-500 transition-all'>
             {isParsing ? <Loader2 className="animate-spin" size={14} /> : <Upload size={14} />} 
          </button>
          
          <textarea
            className='flex-1 py-2 text-lg font-medium text-white bg-transparent border-none outline-none resize-none'
            placeholder='Ask about your career roadmap...'
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleOnSubmit()}
            rows={1}
          />
          <button onClick={handleOnSubmit} className='p-4 bg-blue-600 rounded-2xl'><Send size={20} /></button>
        </div>
      </footer>

      {/* ========================================================== */}
      {/* MODAL 1: DOC VIEWER & TEXT TOOLS            */}
      {/* ========================================================== */}
      <Dialog open={morDoc} onClose={() => setMorDoc(false)} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/95 backdrop-blur-2xl" />
        <div className="fixed inset-0 flex items-center justify-center p-6">
            <DialogPanel className="bg-[#0A0A0A] border border-white/10 rounded-[3rem] w-full max-w-6xl h-[85vh] flex flex-col overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
                
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/5 bg-black/40">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500/10 rounded-xl">
                            <FileText className="text-blue-500" size={24}/>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Document Tools</h2>
                            <p className="text-xs text-gray-500">{fileName || "No Document"}</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setDocTab('view')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${docTab === 'view' ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>Visual View</button>
                        <button onClick={() => setDocTab('text')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${docTab === 'text' ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>Raw Text</button>
                        <button onClick={() => setMorDoc(false)} className="p-2 ml-4 text-gray-400 transition-all bg-white/5 rounded-xl hover:bg-red-500/20 hover:text-red-500"><X size={20}/></button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-8 overflow-y-auto bg-gray-900/50 custom-scrollbar">
                    {docTab === 'view' && (
                        <div className="flex flex-col items-center gap-6">
                            {file ? (
                                <Document
                                    file={file}
                                    onLoadSuccess={onDocumentLoadSuccess}
                                    loading={<Loader2 className="text-blue-500 animate-spin" size={40}/>}
                                >
                                    {numPages && Array.from(new Array(numPages), (_, index) => (
                                        <PageWrapper key={`doc_page_${index + 1}`} pageNumber={index + 1} />
                                    ))}
                                </Document>
                            ) : <div className="py-20 text-center text-gray-500">No PDF Loaded</div>}
                        </div>
                    )}

                    {docTab === 'text' && (
                        <div className="relative h-full">
                             <div className="absolute z-10 top-4 right-4">
                                <button onClick={copyToClipboard} className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl transition-all shadow-lg ${copied ? 'bg-green-500 text-white' : 'bg-white text-black hover:bg-gray-200'}`}>
                                    {copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? "Copied!" : "Copy Text"}
                                </button>
                             </div>
                             <textarea readOnly value={extractedText || "No text extracted from PDF."} className="w-full h-full p-6 font-mono text-sm leading-relaxed text-gray-300 bg-black border resize-none border-white/10 rounded-2xl focus:outline-none focus:border-blue-500/50"/>
                        </div>
                    )}
                </div>
            </DialogPanel>
        </div>
      </Dialog>

      {/* ========================================================== */}
      {/* MODAL 2: MAIN AI DASHBOARD                  */}
      {/* ========================================================== */}
      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/95 backdrop-blur-2xl" />
        <div className="fixed inset-0 flex items-center justify-center p-6">
          <DialogPanel className="bg-[#0A0A0A] border border-white/10 rounded-[3rem] w-full max-w-7xl h-[85vh] flex overflow-hidden shadow-2xl">

            {/* Sidebar Nav */}
            <aside className='flex flex-col items-center w-20 gap-8 py-10 border-r border-white/5 bg-black/40'>
              <button onClick={() => setActiveTab('analytics')} className={`p-4 rounded-2xl transition-all ${activeTab === 'analytics' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-white'}`}><PieIcon /></button>
              <button onClick={() => setActiveTab('resume')} className={`p-4 rounded-2xl transition-all ${activeTab === 'resume' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:text-white'}`}><FileText /></button>
              <button onClick={() => setActiveTab('interview')} className={`p-4 rounded-2xl transition-all ${activeTab === 'interview' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:text-white'}`}><Cpu /></button>
            </aside>

            {/* Main Content */}
            <div className='flex-1 p-12 overflow-y-auto custom-scrollbar'>
              
              {/* ANALYTICS TAB */}
              {activeTab === 'analytics' && (
                <div className='grid grid-cols-1 gap-12 lg:grid-cols-2'>
                  <div>
                    <h2 className='mb-8 text-3xl font-black tracking-tighter uppercase'>Skill Insights</h2>
                    <div className='space-y-6'>
                      {skillData.map((s, i) => (
                        <div key={i}>
                          <div className='flex justify-between text-[10px] font-bold uppercase mb-2'><span>{s.name}</span><span>{s.value}%</span></div>
                          <div className='h-1.5 w-full bg-white/5 rounded-full overflow-hidden'><div className='h-full' style={{ width: `${s.value}%`, backgroundColor: s.color }} /></div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className='h-80'>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={skillData} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                          {skillData.map((s, i) => <Cell key={i} fill={s.color} />)}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* RESUME TAB */}
              {activeTab === 'resume' && (
                <div className="grid h-full gap-8 lg:grid-cols-2">
                  
                  {/* Left: ATS Editor */}
                  <div className="flex flex-col h-full space-y-4">
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                        <p className="text-xs font-bold tracking-widest text-blue-400 uppercase">Input Data</p>
                      </div>
                      <button onClick={() => { navigator.clipboard.writeText(aiResumeData); toast.info("Copied raw data"); }} className="flex items-center gap-2 text-xs font-medium transition-colors text-slate-500 hover:text-white group">
                        <Copy size={14} className="group-hover:text-blue-400"/> Copy Raw
                      </button>
                    </div>
                    <textarea value={aiResumeData} onChange={(e) => setAiResumeData(e.target.value)} className="flex-1 w-full p-6 font-mono text-sm leading-relaxed text-gray-300 transition-all bg-[#0F0F0F] border resize-none border-white/10 rounded-3xl focus:border-blue-500/50 focus:bg-black focus:ring-1 focus:ring-blue-500/20 outline-none custom-scrollbar" placeholder="// Paste your job history, skills, and project details here..." spellCheck="false"/>
                    <button onClick={buildResume} disabled={isLoading} className="flex items-center justify-center w-full gap-3 py-4 font-black text-xs tracking-[0.2em] text-white uppercase transition-all bg-gradient-to-r from-blue-700 to-blue-600 shadow-xl shadow-blue-900/20 rounded-2xl hover:from-blue-600 hover:to-blue-500 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                      {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />} {isLoading ? "Optimizing..." : "Generate ATS Resume"}
                    </button>
                  </div>

                  {/* Right: PDF Preview (Paper Style) */}
                  <div className="flex flex-col h-full overflow-hidden bg-white border-4 border-slate-200/50 shadow-2xl rounded-[2.5rem] relative">
                    <div className="flex items-center justify-between px-6 py-4 border-b bg-slate-50 border-slate-100">
                      <div className='flex items-center gap-2'>
                        <div className="p-2 bg-white border border-gray-200 rounded-lg shadow-sm"><FileText size={14} className='text-emerald-600' /></div>
                        <div><p className="text-[10px] font-black tracking-widest uppercase text-slate-700">Live Preview</p><p className="text-[9px] font-medium text-slate-400">A4 • ATS Optimized</p></div>
                      </div>
                      <PDFDownloadLink document={<ResumePDFDocument textContent={aiResumeData} userName={userDisplayName} />} fileName={`${userDisplayName}_ATS_Resume.pdf`} className="relative inline-flex items-center justify-center px-5 py-2 overflow-hidden font-bold text-white transition-all duration-300 bg-gray-900 group rounded-xl hover:bg-black hover:ring-2 hover:ring-offset-1 focus:outline-none">
                        {({ loading }) => (
                          <>
                            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-blue-600 rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
                            <span className="relative flex items-center gap-2 text-[10px] uppercase tracking-wider">{loading ? <Loader2 className="animate-spin" size={12}/> : <Download size={12} />} {loading ? 'Building...' : 'Export PDF'}</span>
                          </>
                        )}
                      </PDFDownloadLink>
                    </div>
                    <div className="flex-1 p-8 overflow-y-auto bg-white custom-scrollbar-light">
                      <article className="prose-sm prose max-w-none prose-slate prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-li:text-slate-600 prose-strong:text-slate-800 prose-a:text-blue-600">
                        <MarkDown>{aiResumeData || "*Resume preview will appear here...*"}</MarkDown>
                      </article>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none bg-gradient-to-t from-white to-transparent" />
                  </div>
                </div>
              )}

              {/* INTERVIEW TAB */}
              {activeTab === 'interview' && (
                <div className='flex flex-col items-center justify-center h-full text-center'>
                  <div className='p-10 bg-purple-600/10 rounded-[4rem] border border-purple-500/20 mb-8'><Cpu size={80} className='text-purple-500' /></div>
                  <h2 className='mb-4 text-4xl italic font-black tracking-tight uppercase'>Simulation Room</h2>
                  <p className='max-w-lg mb-12 text-slate-500'>Let AI conduct a technical simulation based on your GIET placement target.</p>
                  <button onClick={() => navigate('/moc-interview')} className='px-12 py-5 font-black text-white uppercase transition-all bg-purple-600 rounded-full shadow-2xl hover:bg-purple-500 active:scale-95'>Launch Simulator</button>
                </div>
              )}
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
};

export default Job;