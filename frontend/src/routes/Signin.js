import React, { useEffect, useRef, useState, useContext } from 'react'
import video from '../assets/registerPageVDO.mp4'
import myContext from '../context/data/myContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Signin = () => {
    const context = useContext(myContext);
    const { SignIn, isLoading } = context; 
    const navigate = useNavigate();
    const videoEl = useRef(null);

    const [formData, setFormData] = useState({
        userName: "",
        password: "",
    });

    const handelOnSignIn = async (e) => {
        e.preventDefault();
        if (!formData.userName || !formData.password) {
            return toast.error("Please fill all the fields");
        }

        const result = await SignIn(formData);
        if (result?.success) {
            toast.success("Welcome back!");
            navigate('/');
        } else {
            toast.error(result?.message || "Invalid credentials");
        }
    }

    useEffect(() => {
        videoEl?.current?.play().catch(error => console.error(error));
    }, []);

    return (
        <div className='relative w-screen h-screen overflow-hidden font-sans text-white'>
            {/* BACKGROUND VIDEO WITH DEPTH OVERLAY */}
            <div className='absolute inset-0 z-10 bg-black/50' />
            <video
                ref={videoEl}
                src={video}
                loop
                muted
                playsInline
                className='absolute inset-0 object-cover w-full h-full'
            />

            {/* MAIN CONTENT AREA */}
            <main className='relative z-20 flex items-center justify-center w-full h-full p-4'>
                <div className='w-full max-w-md bg-white/10 backdrop-blur-3xl rounded-[2.5rem] border border-white/20 shadow-2xl overflow-hidden transform transition-all hover:scale-[1.01]'>
                    
                    {/* TABS NAVIGATION */}
                    <div className='p-8 pb-0'>
                        <div className='flex p-1 bg-black/40 rounded-2xl'>
                            <button 
                                className='flex-1 py-3 text-sm font-bold transition-all shadow-lg bg-white/20 rounded-xl'
                            >
                                Sign In
                            </button>
                            <button 
                                onClick={() => navigate('/signup')}
                                className='flex-1 py-3 text-sm font-semibold transition-all text-white/50 hover:text-white'
                            >
                                Sign Up
                            </button>
                        </div>
                    </div>

                    {/* LOGIN FORM */}
                    <form onSubmit={handelOnSignIn} className='p-8 space-y-8'>
                        <div className='space-y-2'>
                            <h1 className='text-4xl font-bold tracking-tight'>Welcome Back</h1>
                            <p className='text-sm font-medium text-slate-300'>Sign in to your account to continue</p>
                        </div>

                        <div className='space-y-4'>
                            <div className='relative group'>
                                <input 
                                    value={formData.userName} 
                                    onChange={(e) => setFormData({ ...formData, userName: e.target.value })} 
                                    placeholder='Username' 
                                    type="text" 
                                    required
                                    className='w-full pl-6 pr-4 text-white transition-all border outline-none h-14 bg-white/5 border-white/10 rounded-2xl placeholder:text-slate-400 focus:bg-white/10 focus:ring-2 focus:ring-white/20' 
                                />
                            </div>

                            <div className='relative group'>
                                <input 
                                    value={formData.password} 
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
                                    placeholder='Password' 
                                    type="password" 
                                    required
                                    className='w-full pl-6 pr-4 text-white transition-all border outline-none h-14 bg-white/5 border-white/10 rounded-2xl placeholder:text-slate-400 focus:bg-white/10 focus:ring-2 focus:ring-white/20' 
                                />
                            </div>
                        </div>

                        <div className='flex justify-end'>
                            <span className='text-xs font-semibold transition-colors cursor-pointer text-slate-400 hover:text-white'>
                                Forgot Password?
                            </span>
                        </div>

                        <button 
                            type='submit' 
                            disabled={isLoading}
                            className='w-full h-14 font-bold bg-white text-slate-900 rounded-2xl hover:bg-slate-200 transition-all active:scale-95 disabled:bg-slate-400 disabled:cursor-not-allowed shadow-[0_10px_20px_rgba(255,255,255,0.1)]'
                        >
                            {isLoading ? "Authenticating..." : "Sign In"}
                        </button>

                        <div className='flex items-center justify-center gap-2 pt-2 text-xs font-medium text-slate-400'>
                            <span>Don't have an account?</span>
                            <span 
                                onClick={() => navigate('/signup')}
                                className='text-white cursor-pointer hover:underline'
                            >
                                Create one now
                            </span>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default Signin;