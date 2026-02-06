import React, { useState, useContext, useRef } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import myContext from '../context/data/myContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { 
  FiEdit2, FiCamera, FiCalendar, FiMail, FiUser, 
  FiHome, FiCpu, FiMessageSquare, FiArrowRight 
} from 'react-icons/fi';

const Profile = () => {
  const navigate = useNavigate(); // Initialize navigate
  const [open, setOpen] = useState(false);
  const fileInputRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const { authUser, isLoading, updateProfileFun } = useContext(myContext);

  const [formData, setFormData] = useState({
    userName: authUser?.userInfo?.userName || "",
    email: authUser?.userInfo?.email || "",
    bio: authUser?.userInfo?.bio || "",
    profileImage: authUser?.userInfo?.profileImage || "",
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profileImage: reader.result }));
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    const result = await updateProfileFun(formData);
    if (result) {
      toast.success("Profile updated successfully!");
      setOpen(false);
    }
  };

  return (
    <div className='min-h-screen pt-20 pb-10 font-sans text-black bg-slate-50'>
      <div className='max-w-5xl px-4 mx-auto'>
        
        {/* PROFILE CARD */}
        <div className='bg-white rounded-[2.5rem] shadow-2xl shadow-blue-100/50 overflow-hidden border border-white'>
          
          {/* HEADER / BANNER */}
          <div className='relative w-full h-64 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'>
            
            {/* TOP NAVIGATION BAR */}
            <div className='absolute flex gap-3 top-6 left-8'>
              <button 
                onClick={() => navigate('/')}
                className='flex items-center gap-2 px-4 py-2 text-sm font-bold text-white transition-all border bg-white/20 backdrop-blur-md border-white/30 rounded-xl hover:bg-white/40'
              >
                <FiHome /> Home
              </button>
            </div>

            <button 
              onClick={() => setOpen(true)}
              className='absolute bottom-6 right-8 px-6 py-2.5 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-xl font-semibold flex items-center gap-2 hover:bg-white/30 transition-all active:scale-95'
            >
              <FiEdit2 size={16} /> Edit Profile
            </button>
          </div>

          {/* CONTENT SECTION */}
          <div className='relative px-12 pb-12'>
            
            {/* AVATAR */}
            <div className='absolute -top-[14rem] left-12'>
              <div className='h-44 w-44 rounded-[2.5rem] p-2 bg-white shadow-xl rotate-3'>
                <div className='h-full w-full rounded-[2rem] overflow-hidden bg-slate-100 -rotate-3'>
                  <img
                    className='object-cover w-full h-full'
                    src={selectedImage || authUser?.userInfo?.profileImage || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}
                    alt="Profile"
                  />
                </div>
              </div>
            </div>

            {/* QUICK ACTIONS BUTTONS */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-[6rem] mb-10'>
              <button 
                onClick={() => navigate('/job')}
                className='flex items-center justify-between p-6 bg-indigo-600 rounded-[2rem] transition-all hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200 group active:scale-95'
              >
                <div className='flex items-center gap-4'>
                  <div className='p-3 text-white bg-white/10 rounded-2xl'>
                    <FiMessageSquare size={24} />
                  </div>
                  <div className='text-left'>
                    <p className='text-xs font-bold tracking-widest text-indigo-200 uppercase'>Intelligence</p>
                    <p className='text-xl font-black text-white'>Ask to AI</p>
                  </div>
                </div>
                <FiArrowRight className='text-white transition-all opacity-0 group-hover:opacity-100 group-hover:translate-x-2' size={24} />
              </button>

              <button 
                onClick={() => navigate('/moc-interview-ai')}
                className='flex items-center justify-between p-6 bg-slate-900 rounded-[2rem] transition-all hover:bg-black hover:shadow-xl hover:shadow-slate-200 group active:scale-95'
              >
                <div className='flex items-center gap-4'>
                  <div className='p-3 text-white bg-white/10 rounded-2xl'>
                    <FiCpu size={24} />
                  </div>
                  <div className='text-left'>
                    <p className='text-xs font-bold tracking-widest uppercase text-slate-400'>Simulation</p>
                    <p className='text-xl font-black text-white'>AI Mock Interview</p>
                  </div>
                </div>
                <FiArrowRight className='text-white transition-all opacity-0 group-hover:opacity-100 group-hover:translate-x-2' size={24} />
              </button>
            </div>

            {/* INFO GRID */}
            <div className='grid grid-cols-1 gap-12 lg:grid-cols-3'>
              
              {/* LEFT COLUMN: PRIMARY INFO */}
              <div className='space-y-8 text-black lg:col-span-2'>
                <div>
                  <h1 className='text-5xl font-black tracking-tight capitalize text-slate-900'>
                    {authUser?.userInfo?.userName}
                  </h1>
                  <p className='flex items-center gap-2 mt-1 text-lg font-medium text-indigo-600'>
                    <FiMail /> {authUser?.userInfo?.email}
                  </p>
                </div>

                <div className='bg-slate-50 p-8 rounded-[2rem] border border-slate-100'>
                  <h2 className='mb-4 text-sm font-bold tracking-widest uppercase text-slate-400'>Biography</h2>
                  <p className='text-lg italic leading-relaxed text-slate-600'>
                    "{authUser?.userInfo?.bio || "Tell the world about yourself..."}"
                  </p>
                </div>
              </div>

              {/* RIGHT COLUMN: STATS/DETAILS */}
              <div className='space-y-6'>
                <div className='bg-indigo-50 p-6 rounded-[2rem] border border-indigo-100'>
                   <div className='flex items-center gap-4 text-indigo-900'>
                      <div className='p-3 bg-white shadow-sm rounded-2xl'>
                        <FiCalendar className='text-indigo-600' />
                      </div>
                      <div>
                        <p className='text-xs font-bold text-indigo-400 uppercase'>Member Since</p>
                        <p className='font-bold'>
                          {authUser?.userInfo?.createdAt ? new Date(authUser.userInfo.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : "Recently"}
                        </p>
                      </div>
                   </div>
                </div>

                <div className='bg-purple-50 p-6 rounded-[2rem] border border-purple-100'>
                   <div className='flex items-center gap-4 text-purple-900'>
                      <div className='p-3 bg-white shadow-sm rounded-2xl'>
                        <FiUser className='text-purple-600' />
                      </div>
                      <div>
                        <p className='text-xs font-bold text-purple-400 uppercase'>Account Status</p>
                        <p className='font-bold text-green-600'>Verified Account</p>
                      </div>
                   </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* MODAL - EDIT PROFILE (Stay the same) */}
      <Dialog open={open} onClose={setOpen} className="relative z-[1000]">
        <DialogBackdrop className="fixed inset-0 transition-opacity bg-slate-900/60 backdrop-blur-md" />
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex items-center justify-center min-h-full p-4">
            <DialogPanel className="relative w-full max-w-xl bg-white rounded-[3rem] p-10 shadow-2xl">
              <div className='flex items-center justify-between mb-8'>
                <DialogTitle className="text-3xl font-black text-slate-900">Edit Profile</DialogTitle>
                <button onClick={() => setOpen(false)} className='text-2xl text-slate-400 hover:text-slate-600'>&times;</button>
              </div>

              <form onSubmit={handleOnSubmit} className='space-y-6'>
                <div className='flex justify-center mb-10'>
                  <div 
                    onClick={() => fileInputRef.current.click()}
                    className='relative h-32 w-32 rounded-[2rem] cursor-pointer group overflow-hidden'
                  >
                    <img src={formData.profileImage || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} className='object-cover w-full h-full transition-transform group-hover:scale-110' alt="profile" />
                    <div className='absolute inset-0 flex items-center justify-center transition-opacity opacity-0 bg-black/40 group-hover:opacity-100'>
                      <FiCamera className='text-2xl text-white' />
                    </div>
                  </div>
                  <input type="file" ref={fileInputRef} onChange={handleImageChange} className='hidden' accept='image/*' />
                </div>

                <div className='grid grid-cols-1 gap-4 text-black'>
                  <div className='space-y-1'>
                    <label className='ml-2 text-xs font-bold uppercase text-slate-400'>Username</label>
                    <input 
                      type="text" 
                      value={formData.userName}
                      onChange={(e) => setFormData({...formData, userName: e.target.value})}
                      className='w-full px-6 py-4 font-medium transition-all border-none bg-slate-50 rounded-2xl focus:ring-2 focus:ring-indigo-500'
                    />
                  </div>
                  <div className='space-y-1'>
                    <label className='ml-2 text-xs font-bold uppercase text-slate-400'>Bio</label>
                    <textarea 
                      rows="3"
                      value={formData.bio}
                      onChange={(e) => setFormData({...formData, bio: e.target.value})}
                      className='w-full px-6 py-4 font-medium transition-all border-none resize-none bg-slate-50 rounded-2xl focus:ring-2 focus:ring-indigo-500'
                    />
                  </div>
                </div>

                <div className='flex gap-4 pt-4'>
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className='flex-1 py-4 font-bold text-white transition-all bg-indigo-600 shadow-lg rounded-2xl shadow-indigo-200 hover:bg-indigo-700 active:scale-95 disabled:bg-slate-300'
                  >
                    {isLoading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Profile;
