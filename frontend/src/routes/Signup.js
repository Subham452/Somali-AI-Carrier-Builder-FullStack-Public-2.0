import React, { useEffect, useRef, useState, useContext } from 'react'
import video from '../assets/registerPageVDO.mp4'
import myContext from '../context/data/myContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const context = useContext(myContext);
    const { SignUp, isLoading } = context;
    const navigate = useNavigate();
    const videoEl = useRef(null);

    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // const [formData, setFormData] = useState({
    //     userName: userName || "",
    //     email: "",
    //     password: "",
    // });

    const formData = {
        userName: userName || "",
        email: email || "",
        password: password || "",
    }

    const handelOnSignUp = async (e) => {
        e.preventDefault();
        if (!formData.userName || !formData.email || !formData.password) {
            return toast.error("Please fill all the fields");
        }

        const result = await SignUp(formData);
        
        if (result?.success) {
            toast.success("Welcome aboard!");
        } else {
            toast.error(result?.message || "Something went wrong");
        }
    }

    useEffect(() => {
        videoEl?.current?.play().catch(error => console.error(error));
    }, []);

    return (
        <div className='relative w-screen h-screen overflow-hidden font-sans text-white'>
            {/* BACKGROUND VIDEO WITH OVERLAY */}
            <div className='absolute inset-0 z-10 bg-black/40' />
            <video
                ref={videoEl}
                src={video}
                loop
                muted
                playsInline
                className='absolute inset-0 object-cover w-full h-full'
            />

            {/* MAIN CONTENT */}
            <main className='relative z-20 flex items-center justify-center w-full h-full p-4'>
                <div className='w-full max-w-md bg-white/10 backdrop-blur-2xl rounded-[2.5rem] border border-white/20 shadow-2xl overflow-hidden'>
                    
                    {/* TOP NAVIGATION TOGGLE */}
                    <div className='p-8 pb-0'>
                        <div className='flex p-1 bg-black/40 rounded-2xl'>
                            <button 
                                className='flex-1 py-3 text-sm font-bold transition-all bg-white/20 rounded-xl'
                            >
                                Sign Up
                            </button>
                            <button 
                                onClick={() => navigate('/signin')}
                                className='flex-1 py-3 text-sm font-semibold transition-all text-white/60 hover:text-white'
                            >
                                Sign In
                            </button>
                        </div>
                    </div>

                    {/* FORM SECTION */}
                    <form onSubmit={handelOnSignUp} className='p-8 space-y-6'>
                        <div className='text-center'>
                            <h1 className='text-4xl font-bold tracking-tight'>Get Started</h1>
                            <p className='mt-2 text-sm text-white/60'>Create your account to join us.</p>
                        </div>

                        <div className='space-y-4'>
                            <div className='group'>
                                <input 
                                    value={formData.userName}
                                    onChange={(e) => setUserName(e.target.value)}
                                    placeholder='Full Name' 
                                    type="text" 
                                    className='w-full px-6 py-4 transition-all border outline-none bg-white/5 border-white/10 rounded-2xl focus:bg-white/10 focus:ring-2 focus:ring-white/20 placeholder:text-white/40'
                                    required
                                />
                            </div>

                            <div className='group'>
                                <input 
                                    value={formData.email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder='Email Address' 
                                    type="email" 
                                    className='w-full px-6 py-4 transition-all border outline-none bg-white/5 border-white/10 rounded-2xl focus:bg-white/10 focus:ring-2 focus:ring-white/20 placeholder:text-white/40'
                                    required
                                />
                            </div>

                            <div className='group'>
                                <input 
                                    value={formData.password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder='Password' 
                                    type="password" 
                                    className='w-full px-6 py-4 transition-all border outline-none bg-white/5 border-white/10 rounded-2xl focus:bg-white/10 focus:ring-2 focus:ring-white/20 placeholder:text-white/40'
                                    required
                                />
                            </div>
                        </div>

                        <button 
                            type='submit'
                            disabled={isLoading}
                            className='w-full py-4 text-lg font-bold transition-all bg-white text-slate-900 rounded-2xl hover:bg-slate-200 active:scale-95 disabled:bg-slate-400'
                        >
                            {isLoading ? "Creating Account..." : "Sign Up"}
                        </button>

                        <p className='text-xs text-center text-white/40'>
                            By signing up, you agree to our <span className='underline cursor-pointer hover:text-white'>Terms</span> & <span className='underline cursor-pointer hover:text-white'>Privacy Policy</span>.
                        </p>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default Signup;