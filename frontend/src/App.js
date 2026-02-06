

import React, { useContext, useEffect } from 'react'
import Header from "../src/components/Hedaer";
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './routes/Home';
import Footer from './components/Footer';
import Signin from './routes/Signin';
import Signup from './routes/Signup';
import Settings from './routes/Settings';
import Profile from './routes/Profile';
import myContext from './context/data/myContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Job from './routes/Job';
import MocInterview from './routes/MocInterview';
import MocInterviewai from './routes/MocInterViewAi';

const App = () => {
  const context = useContext(myContext);
  const { checkAuthFun, authUser, isCheckingAuth } = context;

  useEffect(() => {
    // FIXED: Removed the 'return () =>' wrapper. 
    // You want to call this when the App starts (mounts).
    checkAuthFun();
  }, []); // Run once on load
  
  // 1. Loading State (Full Screen Spinner)
  if (isCheckingAuth && !authUser) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#08080a]">
        <div className="text-indigo-500 animate-spin">
           <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-loader-2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
        </div>
      </div>
    );
  }

  return (
    <div className=''>
      <Header />
      <Routes>
        {/* 2. Protect the Home Route: If user exists, show Home. If not, go to Signup */}
        <Route path='/' element={authUser ? <Home /> : <Navigate to='/signup' />} />
        
        {/* 3. Protect Auth Routes: If user exists, they shouldn't see Signin/Signup */}
        <Route path='/signin' element={!authUser ? <Signin /> : <Navigate to='/' />} />
        <Route path='/signup' element={!authUser ? <Signup /> : <Navigate to='/' />} />
        
        {/* 4. Protected User Routes */}
        <Route path='/setting' element={authUser ? <Settings /> : <Navigate to='/signin' />} />
        <Route path='/profile' element={authUser ? <Profile /> : <Navigate to='/signin' />} />
        <Route path='/job' element={authUser ? <Job /> : <Navigate to='/job' />}  />
        <Route path='/moc-interview' element={authUser ? <MocInterview /> : <Navigate to='/signin' />} />
        <Route path='/moc-interview-ai' element={authUser ? <MocInterviewai /> : <Navigate to='/signin' />} />
      </Routes>
      <ToastContainer position="top-center" theme="dark" />
      <Footer />
    </div>
  )
}

export default App


// import React, { useState, useRef } from 'react';
// import { Document, Page, pdfjs } from 'react-pdf';
// import { Upload, Download, FileText, Image as ImageIcon, Loader2 } from 'lucide-react';

// // Import standard styles for react-pdf
// import 'react-pdf/dist/Page/TextLayer.css';
// import 'react-pdf/dist/Page/AnnotationLayer.css';

// // Configure the PDF worker (REQUIRED)
// pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// const App = () => {
//   const [file, setFile] = useState(null);
//   const [numPages, setNumPages] = useState(null);
//   const [fileName, setFileName] = useState("");

//   const onFileChange = (event) => {
//     const selectedFile = event.target.files[0];
//     if (selectedFile) {
//       setFile(selectedFile);
//       setFileName(selectedFile.name);
//       setNumPages(null); // Reset pages when new file loads
//     }
//   };

//   const onDocumentLoadSuccess = ({ numPages }) => {
//     setNumPages(numPages);
//   };

//   return (
//     <div className="min-h-screen px-4 py-10 font-sans text-gray-800 bg-gray-50">
//       <div className="max-w-4xl mx-auto">
        
//         {/* Header */}
//         <div className="mb-10 text-center">
//           <h1 className="flex items-center justify-center gap-3 mb-2 text-4xl font-extrabold text-gray-900">
//             <FileText className="text-blue-600" size={40} />
//             PDF to Image Converter
//           </h1>
//           <p className="text-gray-500">Upload a PDF and download specific pages as high-quality images.</p>
//         </div>

//         {/* Upload Area */}
//         <div className="mb-12">
//           <label className="flex flex-col items-center justify-center w-full h-48 transition-all duration-300 bg-white border-2 border-blue-200 border-dashed cursor-pointer rounded-2xl hover:bg-blue-50 group">
//             <div className="flex flex-col items-center justify-center pt-5 pb-6">
//               <div className="p-4 mb-3 transition-transform bg-blue-100 rounded-full group-hover:scale-110">
//                 <Upload className="w-8 h-8 text-blue-600" />
//               </div>
//               <p className="mb-1 text-sm font-medium text-gray-500">
//                 <span className="font-bold text-blue-600">Click to upload</span> or drag and drop
//               </p>
//               <p className="text-xs text-gray-400">PDF files only</p>
//             </div>
//             <input 
//               type="file" 
//               accept=".pdf" 
//               className="hidden" 
//               onChange={onFileChange} 
//             />
//           </label>
//         </div>

//         {/* Selected File Info */}
//         {fileName && (
//           <div className="flex items-center justify-between p-4 mb-8 bg-white border border-gray-100 shadow-sm rounded-xl">
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-red-100 rounded-lg">
//                 <FileText className="text-red-500" size={20} />
//               </div>
//               <div>
//                 <p className="text-sm font-semibold">{fileName}</p>
//                 {numPages && <p className="text-xs text-gray-500">{numPages} Pages Found</p>}
//               </div>
//             </div>
//           </div>
//         )}

//         {/* PDF Viewer / Grid */}
//         {file && (
//           <Document
//             file={file}
//             onLoadSuccess={onDocumentLoadSuccess}
//             onLoadError={(error) => console.error("Error loading PDF:", error)}
//             loading={
//               <div className="flex items-center justify-center py-20 text-blue-600">
//                 <Loader2 className="animate-spin" size={40} />
//               </div>
//             }
//             className="flex flex-col items-center gap-8"
//           >
//             {/* Render Pages */}
//             {numPages && Array.from(new Array(numPages), (el, index) => (
//               <PageWrapper 
//                 key={`page_${index + 1}`} 
//                 pageNumber={index + 1} 
//               />
//             ))}
//           </Document>
//         )}
//       </div>
//     </div>
//   );
// };

// // --- Page Wrapper Component ---
// const PageWrapper = ({ pageNumber }) => {
//   const pageRef = useRef(null);
//   const [isHovered, setIsHovered] = useState(false);

//   const downloadAsImage = () => {
//     if (!pageRef.current) return;

//     // 1. Find the canvas
//     const canvas = pageRef.current.querySelector('canvas');
//     if (!canvas) {
//       alert("Page not rendered yet.");
//       return;
//     }

//     // 2. Convert to Image
//     const image = canvas.toDataURL("image/png");

//     // 3. Trigger Download
//     const link = document.createElement("a");
//     link.href = image;
//     link.download = `page_${pageNumber}.png`;
//     link.click();
//   };

//   return (
//     <div 
//       ref={pageRef}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//       className="relative p-4 transition-all duration-300 bg-white border border-gray-100 shadow-lg rounded-xl hover:shadow-xl group"
//     >
//       <div className="flex items-center justify-between px-2 mb-4">
//         <h3 className="font-bold text-gray-700">Page {pageNumber}</h3>
//         <span className="px-2 py-1 text-xs text-gray-500 bg-gray-100 rounded-md">Preview</span>
//       </div>

//       <div className="relative overflow-hidden border border-gray-200 rounded-lg">
//         <Page 
//           pageNumber={pageNumber} 
//           width={30} 
//           renderTextLayer={false} 
//           renderAnnotationLayer={false}
//           className="h-auto max-w-full"
//         />
        
//         {/* Overlay Button (Visible on Hover) */}
//         <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
//           <button
//             onClick={downloadAsImage}
//             className="flex items-center gap-2 px-6 py-3 font-bold text-gray-900 transition-all transform translate-y-4 bg-white rounded-full shadow-lg group-hover:translate-y-0 hover:bg-blue-50 hover:text-blue-600"
//           >
//             <Download size={20} />
//             Download Image
//           </button>
//         </div>
//       </div>

//       {/* Mobile-friendly Button (Always visible below image on small screens) */}
//       <button
//         onClick={downloadAsImage}
//         className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 md:hidden"
//       >
//         <ImageIcon size={18} />
//         Download Page {pageNumber}
//       </button>
//     </div>
//   );
// };

// export default App;




// import React, { useState } from 'react';
// import * as pdfjsLib from 'pdfjs-dist';
// import { 
//   Upload, FileText, Copy, Trash2, Check, 
//   Loader2, AlertCircle, FileType 
// } from 'lucide-react';

// // 1. Configure the worker to a SPECIFIC, STABLE version.
// // This prevents the "Failed to fetch" error by not guessing the version.
// pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs`;

// function PDFParserReact() {
//   const [extractedText, setExtractedText] = useState('');
//   const [fileName, setFileName] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [copied, setCopied] = useState(false);

//   const extractText = async (event) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     setIsLoading(true);
//     setError('');
//     setFileName(file.name);
//     setExtractedText('');

//     try {
//       // 2. Read the file as an ArrayBuffer
//       const arrayBuffer = await file.arrayBuffer();

//       // 3. Load the PDF document
//       const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
      
//       let fullText = "";

//       // 4. Loop through all pages to extract text
//       for (let i = 1; i <= pdf.numPages; i++) {
//         const page = await pdf.getPage(i);
//         const textContent = await page.getTextContent();
//         // Join the text items on the page with spaces
//         const pageText = textContent.items.map((item) => item.str).join(' ');
//         fullText += `--- Page ${i} ---\n${pageText}\n\n`;
//       }

//       if (!fullText.trim()) {
//         throw new Error("No text found. PDF might be an image.");
//       }

//       setExtractedText(fullText);

//     } catch (err) {
//       console.error("Extraction Failed:", err);
//       setError('Failed to extract text. The PDF might be encrypted or scanned images.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleCopy = () => {
//     navigator.clipboard.writeText(extractedText);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

//   const handleReset = () => {
//     setExtractedText('');
//     setFileName('');
//     setError('');
//     setCopied(false);
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen p-4 font-sans text-slate-800 bg-gradient-to-br from-slate-50 to-slate-100">
//       <div className="w-full max-w-3xl overflow-hidden bg-white border shadow-xl rounded-2xl border-slate-200">
        
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 bg-white border-b border-slate-100">
//           <div className="flex items-center gap-3">
//             <div className="p-2 rounded-lg bg-blue-50">
//               <FileType className="w-6 h-6 text-blue-600" />
//             </div>
//             <div>
//               <h1 className="text-xl font-bold text-slate-900">PDF to Text</h1>
//               <p className="text-xs font-medium text-slate-500">Extract content instantly</p>
//             </div>
//           </div>
          
//           {extractedText && (
//             <button 
//               onClick={handleReset}
//               className="p-2 transition-all rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50"
//               title="Clear and upload new"
//             >
//               <Trash2 size={18} />
//             </button>
//           )}
//         </div>

//         <div className="p-6 sm:p-8">
          
//           {/* Upload Area */}
//           {!extractedText && !isLoading && (
//             <div className="transition-all duration-300 ease-in-out">
//               <label className="relative flex flex-col items-center justify-center w-full h-64 transition-all border-2 border-dashed cursor-pointer group rounded-xl border-slate-300 bg-slate-50/50 hover:bg-blue-50/50 hover:border-blue-400">
//                 <div className="flex flex-col items-center justify-center pt-5 pb-6">
//                   <div className="p-4 mb-4 transition-transform bg-white rounded-full shadow-sm group-hover:scale-110 group-hover:shadow-md">
//                     <Upload className="w-8 h-8 text-blue-500" />
//                   </div>
//                   <p className="mb-2 text-lg font-semibold text-slate-700">
//                     Click to upload PDF
//                   </p>
//                   <p className="text-sm text-slate-500">
//                     or drag and drop file here
//                   </p>
//                 </div>
//                 <input 
//                   type="file" 
//                   accept="application/pdf" 
//                   className="hidden" 
//                   onChange={extractText} 
//                 />
//               </label>
              
//               {error && (
//                 <div className="flex items-center gap-3 p-4 mt-4 text-sm text-red-600 bg-red-50 rounded-xl">
//                   <AlertCircle size={18} />
//                   {error}
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Loading State */}
//           {isLoading && (
//             <div className="flex flex-col items-center justify-center h-64 duration-300 animate-in fade-in">
//               <Loader2 className="w-10 h-10 mb-4 text-blue-600 animate-spin" />
//               <p className="font-medium text-slate-600 animate-pulse">Processing document...</p>
//               <p className="mt-2 text-xs text-slate-400">{fileName}</p>
//             </div>
//           )}

//           {/* Results Area */}
//           {extractedText && (
//             <div className="duration-500 animate-in slide-in-from-bottom-4">
              
//               {/* Toolbar */}
//               <div className="flex items-center justify-between mb-4">
//                 <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg">
//                   <FileText size={14} className="text-slate-500" />
//                   <span className="max-w-[150px] truncate text-xs font-semibold text-slate-600">
//                     {fileName}
//                   </span>
//                 </div>

//                 <button
//                   onClick={handleCopy}
//                   className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg transition-all ${
//                     copied 
//                       ? "bg-green-500 text-white shadow-lg shadow-green-500/30" 
//                       : "bg-slate-900 text-white hover:bg-blue-600 shadow-lg shadow-slate-900/20"
//                   }`}
//                 >
//                   {copied ? <Check size={16} /> : <Copy size={16} />}
//                   {copied ? "Copied!" : "Copy Text"}
//                 </button>
//               </div>

//               {/* Text Content */}
//               <div className="relative">
//                 <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] pointer-events-none" />
//                 <textarea
//                   readOnly
//                   value={extractedText}
//                   className="w-full p-4 font-mono text-sm leading-relaxed border resize-none h-96 bg-slate-50 border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 custom-scrollbar"
//                 />
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default PDFParserReact;







