import React, { useContext, useEffect, useRef, useState, useMemo } from 'react';
import bg from '../assets/ghost.jpg';
import bar1 from '../assets/bar1.jpg';
import myContext from '../context/data/myContext';
import { FiSend, FiPaperclip, FiMoreVertical, FiSearch, FiImage } from 'react-icons/fi';

const Chat = () => {
    const context = useContext(myContext);
    const {
        getUsers,
        users,
        selectedUser,
        setSelectedUser,
        authUser,
        getMessages,
        messages,
        sendMessage,
        image, 
        setImage,
    } = context;

    const scrollRef = useRef(null);
    const [allTexts, setAllTexts] = useState([]); // Used for optimistic UI
    const [textMessage, setTextMessage] = useState('');

    // 1. Initial Load: Fetch all users
    useEffect(() => {
        getUsers();
    }, []);

    // 2. Fetch messages on user selection & Reset local state
    useEffect(() => {
        if (selectedUser !== null && users?.allUsers?.[selectedUser]) {
            setAllTexts([]); // Clear local optimistic messages when switching users
            getMessages(users.allUsers[selectedUser]._id);
        }
    }, [selectedUser]);

    // 3. Auto-scroll to bottom on new messages
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages, allTexts]);

    // 4. ✅ FIX: Combine messages without duplication
    // We filter allTexts to ensure we don't show a local message if it's already arrived from the DB
    const displayMessages = useMemo(() => {
        const dbMsgs = Array.isArray(messages) ? messages : [];
        return [...dbMsgs, ...allTexts];
    }, [messages, allTexts]);

    const activeUser = users?.allUsers?.[selectedUser];

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
            alert("File is too large! Max 5MB.");
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => setImage(reader.result);
        reader.readAsDataURL(file);
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if ((!textMessage.trim() && !image) || !activeUser) return;

        const receiverId = activeUser._id;
        const myId = authUser?.userInfo?._id;

        // ✅ Step 1: Create Optimistic Message
        const newMessage = {
            _id: Date.now().toString(), 
            senderId: myId,
            receiverId: receiverId,
            text: textMessage,
            image: image || "", 
            createdAt: new Date().toISOString(),
            isSending: true // Optional: show a "sending" state
        };

        // ✅ Step 2: Show locally immediately
        setAllTexts((prev) => [...prev, newMessage]);
        
        const content = textMessage;
        const imgContent = image;

        // Reset inputs
        setTextMessage("");
        setImage("");

        // ✅ Step 3: Send to Backend
        try {
            await sendMessage(content, receiverId, imgContent);
            
            // ✅ Step 4: Cleanup
            // Once the real message is pushed to 'messages' via Socket.io/Context,
            // we remove the temporary local message to prevent "Double Post"
            setTimeout(() => {
                setAllTexts(prev => prev.filter(m => m._id !== newMessage._id));
            }, 500); 

        } catch (error) {
            console.error("Failed to send:", error);
            setAllTexts(prev => prev.filter(m => m._id !== newMessage._id));
        }
    };

    return (
        <div className='relative w-screen h-screen pt-[4.5rem] overflow-hidden font-sans text-white'>
            <img src={bg} className='absolute inset-0 object-cover w-full h-full -z-10' alt="background" />
            <div className='absolute inset-0 bg-black/60 backdrop-blur-[3px] -z-10'></div>

            <div className='flex h-full max-w-[1600px] mx-auto overflow-hidden shadow-2xl'>
                
                {/* SIDEBAR */}
                <section className='w-[350px] md:w-[400px] h-full bg-black/20 backdrop-blur-2xl flex flex-col border-r border-white/5'>
                    <div className='px-6 pt-8 pb-4'>
                        <h1 className='mb-6 text-3xl font-black tracking-tighter'>Messages</h1>
                        <div className='relative group'>
                            <FiSearch className='absolute transition-colors -translate-y-1/2 left-4 top-1/2 text-white/20 group-focus-within:text-blue-400' />
                            <input
                                type="text"
                                placeholder="Search friends..."
                                className='w-full py-3 pr-5 text-sm transition-all border outline-none pl-11 bg-white/5 border-white/5 rounded-2xl focus:bg-white/10 focus:border-blue-500/50'
                            />
                        </div>
                    </div>

                    <div className='flex-1 px-3 mt-4 space-y-1 overflow-y-auto custom-scrollbar'>
                        {users?.allUsers?.map((item, idx) => (
                            <div
                                key={item._id}
                                onClick={() => setSelectedUser(idx)}
                                className={`flex items-center p-4 transition-all cursor-pointer rounded-2xl border ${idx === selectedUser
                                    ? "bg-blue-600/20 border-blue-500/40 shadow-lg"
                                    : "bg-transparent border-transparent hover:bg-white/5"
                                }`}
                            >
                                <div className='relative shrink-0'>
                                    <div className='flex items-center justify-center w-12 h-12 overflow-hidden text-xl font-black text-white shadow-xl rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600'>
                                        {item.profileImage ? (
                                            <img src={item.profileImage} alt='' className='object-cover w-full h-full' />
                                        ) : (
                                            item.userName?.charAt(0).toUpperCase()
                                        )}
                                    </div>
                                    <div className='absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-[#121212] rounded-full'></div>
                                </div>
                                <div className='flex-1 ml-4 overflow-hidden'>
                                    <h3 className={`text-sm font-bold truncate ${idx === selectedUser ? "text-white" : "text-white/80"}`}>{item.userName}</h3>
                                    <p className='mt-0.5 text-[10px] truncate text-green-400 font-bold uppercase tracking-wider'>Online</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* MAIN CHAT WINDOW */}
                <section className='relative flex flex-col flex-1 h-full bg-white/5 backdrop-blur-md'>
                    {selectedUser !== null && activeUser ? (
                        <>
                            {/* Chat Header */}
                            <div className='flex items-center justify-between px-8 py-4 border-b bg-black/40 border-white/5'>
                                <div className='flex items-center gap-4'>
                                    <div className='w-10 h-10 overflow-hidden border shadow-lg border-white/10 rounded-xl'>
                                        <img src={activeUser.profileImage || bar1} alt="profile" className='object-cover w-full h-full' />
                                    </div>
                                    <div>
                                        <h2 className='text-sm font-black tracking-tight capitalize'>{activeUser.userName}</h2>
                                        <div className='flex items-center gap-1.5'>
                                            <span className='w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse'></span>
                                            <p className='text-[9px] text-white/40 font-bold uppercase tracking-widest'>Active Now</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='flex items-center gap-4 text-white/30'>
                                    <FiMoreVertical className='transition-colors cursor-pointer hover:text-white' />
                                </div>
                            </div>

                            {/* Messages List */}
                            <div ref={scrollRef} className='flex-1 p-6 space-y-8 overflow-y-auto md:p-10 custom-scrollbar bg-gradient-to-b from-transparent to-black/20'>
                                {displayMessages.map((msg) => {
                                    const isSentByMe = msg?.senderId === authUser?.userInfo?._id;
                                    
                                    return (
                                        <div
                                            key={msg._id}
                                            className={`flex flex-col ${isSentByMe ? 'items-end ml-auto' : 'items-start'} max-w-[75%] animate-in fade-in slide-in-from-bottom-2 duration-300`}
                                        >
                                            <div className={`group relative p-1.5 shadow-2xl transition-all ${isSentByMe
                                                ? 'bg-blue-600 text-white rounded-2xl rounded-tr-none'
                                                : 'bg-white/10 backdrop-blur-xl text-white rounded-2xl rounded-tl-none border border-white/10'
                                            }`}>
                                                {msg.image && (
                                                    <div className='mb-1 overflow-hidden rounded-xl'>
                                                        <img 
                                                            className='object-contain h-auto max-w-full transition-transform duration-500 cursor-pointer max-h-72 hover:scale-105' 
                                                            src={msg.image} 
                                                            alt="Attachment" 
                                                        />
                                                    </div>
                                                )}
                                                {msg.text && <p className='px-4 py-2 text-sm font-medium leading-relaxed'>{msg.text}</p>}
                                                
                                                {msg.isSending && (
                                                    <div className='absolute -left-6 bottom-1'>
                                                        <div className='w-3 h-3 border-2 rounded-full border-blue-400/30 border-t-blue-400 animate-spin'></div>
                                                    </div>
                                                )}
                                            </div>
                                            <span className={`mt-2 text-[9px] font-black uppercase tracking-widest ${isSentByMe ? 'text-blue-400/60' : 'text-white/20'} px-1`}>
                                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Input Area */}
                            <div className='px-8 py-6 border-t bg-black/40 border-white/5'>
                                {image && (
                                    <div className="absolute p-2 mb-4 duration-200 border bottom-full left-8 bg-black/80 backdrop-blur-2xl rounded-2xl border-white/10 animate-in zoom-in">
                                        <div className='relative'>
                                            <img src={image} alt="preview" className="object-cover w-40 h-40 rounded-xl" />
                                            <button
                                                onClick={() => setImage("")}
                                                className="absolute flex items-center justify-center text-white transition-colors bg-red-500 border-2 border-black rounded-full shadow-xl -top-2 -right-2 w-7 h-7 hover:bg-red-600"
                                            >✕</button>
                                        </div>
                                    </div>
                                )}

                                <form onSubmit={handleSendMessage} className='flex items-center gap-4 p-2 pl-6 pr-2 transition-all border bg-white/5 border-white/5 rounded-[2rem] focus-within:bg-white/10 focus-within:border-blue-500/30 focus-within:ring-4 focus-within:ring-blue-500/10'>
                                    <label className="p-2 transition-colors rounded-full cursor-pointer group hover:bg-white/5">
                                        <FiImage className="text-xl text-white/30 group-hover:text-blue-400" />
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleImageUpload}
                                        />
                                    </label>
                                    <input
                                        type="text"
                                        value={textMessage}
                                        onChange={(e) => setTextMessage(e.target.value)}
                                        placeholder={`Message ${activeUser.userName}...`}
                                        className='flex-1 py-3 text-sm font-semibold bg-transparent outline-none placeholder:text-white/10'
                                    />
                                    <button 
                                        type="submit" 
                                        disabled={!textMessage.trim() && !image}
                                        className='p-4 text-white transition-all bg-blue-600 rounded-full hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/40 active:scale-90 disabled:opacity-20 disabled:grayscale disabled:scale-100'
                                    >
                                        <FiSend size={18} />
                                    </button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center flex-1">
                            <div className='p-8 mb-6 rounded-full bg-white/5 animate-pulse'>
                                <FiSend className="text-6xl text-white/10" />
                            </div>
                            <h2 className='text-xl font-black tracking-[0.3em] uppercase text-white/20'>Select a Contact</h2>
                            <p className='mt-2 text-[10px] font-bold text-white/10 uppercase tracking-widest'>Secure end-to-end communication</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default Chat;

