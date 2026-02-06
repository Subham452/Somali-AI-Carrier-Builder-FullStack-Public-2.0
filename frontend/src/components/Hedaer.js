// // import React from 'react'
// // import useStore from '../store/useStore'
// // const Hedaer = () => {
// //     const countObt = useStore((state)=>({
// //         count:state.count,
// //     }))
// //     const {inc} = useStore((state)=>({
// //         increase:state.inc,
// //         // decrease:state.dec,
// //     }))
// //   return (
// //     <div onClick={inc} className='text-white cursor-pointer'>
// //       Header {countObt.count}
// //     </div>
// //   )
// // }

// // export default Hedaer


// import React, { useContext } from 'react'
// import myContext from '../context/data/myContext.jsx';
// import image1 from '../assets/loKa.png';
// import { useNavigate, Link } from 'react-router-dom';

// const Hedaer = () => {

//   const navigate = useNavigate();

//   const context = useContext(myContext);

//   const { count, setCount, isCheckingAuth, authUser } = context;
//   return (
//     // <div onClick={()=>{setCount(count+1)}}>
//     //   header {count} {isCheckingAuth ? 1 : 0}
//     // </div>
//     <div className='fixed top-0 '>
//     <div className=' h-[4rem] w-screen bg-white backdrop-blur-2xl flex justify-between items-center px-20 z-[200]'>
//       {/* 1 */}
//       <div className='flex flex-row capitalize text-black items-center justify-between gap-[2rem]'>
//         {/* app name */}
//         <h1 className='text-2xl font-semibold'>somali {authUser?.userInfo?.userName}</h1>
//         <h1>Contact us</h1>
//       </div>

//       {/* 2 */}
//       <ul className='flex flex-row capitalize text-black items-center justify-between gap-[2rem]'>
//         {/* app name */}
//         <li>Home</li>
//         <li>about</li>
//         <li>Benifit</li>
//         <li>Review</li>
//         <li>Developer</li>
//         <li>Gallery</li>
//       </ul>

//       {/* 3 */}
//       <div className=' text-black h-auto w-auto flex flex-row justify-between items-center gap-[1rem]'>
//         <h1>Profile</h1>
//         <Link to='/profile'>
//         <div onClick={()=>{ navigate('/profile'); }} className=' h-[3rem] w-[3rem] rounded-full bg-green-400 justify-center item-center flex'>

//         </div>
//         </Link>
//         {/* <div className=' h-[3rem] cursor-pointer w-auto px-10 flex justify-center items-center bg-slate-200 text-black rounded-full'>
//         Logout
//       </div> */}
//       </div>

//     </div>
//     </div>
//   )
// }

// export default Hedaer


import React, { useContext, useEffect } from 'react';
import myContext from '../context/data/myContext.jsx';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import dp from '../assets/dp.jpg';

const Hedaer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const context = useContext(myContext);
  const { authUser, logout, selectedUser, getUsers, users } = context;

  // Function to handle logout
  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  useEffect(() => {
    return () => {
      getUsers();
    };
  }, []);

  // Nav items array for cleaner code
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Chat', path: '/chat' },
  ];

  return (
    <nav className='fixed top-0 left-0 w-full z-[500] bg-black/0 px-6 py-4 transition-all duration-200'>
      <div className={`max-w-7xl w-full mx-auto h-[4.5rem] ${selectedUser ? "gap-6" : ""} backdrop-blur-xl border border-white/20 shadow-lg rounded-2xl justify-between items-center flex-row transition-all duration-300 hidden`}>

        {/* BEFORE USER SELECTED */}
        <div className={`max-w-7xl w-[50vw] mx-auto h-[4.5rem] ${selectedUser ? ' ml-[0rem]' : ''} bg-white/70 backdrop-blur-xl border border-white/20 shadow-lg rounded-2xl flex justify-between items-center flex-row px-8 transition-all duration-300`}>

          {/* LOGO SECTION */}
          <div className='flex items-center gap-8'>
            <Link to="/" className='flex items-center gap-2'>
              <div className='flex items-center justify-center w-10 h-10 text-xl font-bold text-white shadow-md bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl'>
                S
              </div>
              <h1 className='text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600'>
                Somali
              </h1>
            </Link>

            <div className='hidden md:block h-6 w-[1px] bg-slate-200'></div>

            <h1 className='hidden text-sm font-medium transition-colors cursor-pointer lg:block text-slate-500 hover:text-blue-600'>
              Contact Us
            </h1>
          </div>

          {/* NAVIGATION LINKS */}
          <ul className='items-center hidden gap-8 md:flex'>
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`text-sm font-semibold transition-all duration-200 hover:text-blue-600 ${location.pathname === item.path ? 'text-blue-600' : 'text-slate-600'
                    }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* USER PROFILE & ACTIONS - BEFORE USER SELECTED */}
          <div className={`flex items-center gap-4 ${selectedUser ? "hidden" : ""}`}>
            {authUser ? (
              <div className='flex items-center gap-3 pl-4 border-l border-slate-200'>
                <div className='hidden leading-tight text-right sm:block'>
                  <p className='text-sm font-bold capitalize text-slate-900'>
                    {authUser?.userInfo?.userName || "User"}
                  </p>
                  <button
                    onClick={handleLogout}
                    className='text-[10px] font-bold text-red-500 uppercase tracking-wider hover:underline'
                  >
                    Logout
                  </button>
                </div>

                <Link to='/profile' className={`relative group ${selectedUser ? "hidden" : ""}`}>
                  <div className='h-11 w-11 rounded-full p-[2px] bg-gradient-to-tr from-blue-500 to-purple-500 group-hover:scale-110 transition-transform duration-300'>
                    <div className='w-full h-full overflow-hidden border-2 border-white rounded-full bg-slate-100'>
                      <img
                        src={authUser?.userInfo?.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                        className='object-cover w-full h-full'
                        alt="profile"
                      />
                    </div>
                  </div>
                  {/* Active Status Dot */}
                  <div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full'></div>
                </Link>
              </div>
            ) : (
              <div className='flex items-center gap-2'>
                <Link to="/signin" className='px-6 py-2 text-sm font-bold transition-colors text-slate-700 hover:text-blue-600'>
                  Sign In
                </Link>
                <Link to="/signup" className='px-6 py-2 text-sm font-bold text-white transition-all shadow-md bg-slate-900 rounded-xl hover:bg-slate-800 active:scale-95'>
                  Join Now
                </Link>
              </div>
            )}
          </div>

        </div>

        {/* AFTER USER SELECTED */}
        <div className='flex flex-row items-center justify-between w-auto gap-6 '>
          <div className={`max-w-7xl w-[40vw] mx-auto h-[4.5rem] ${selectedUser ? ' ml-[0rem]' : ' hidden'} bg-slate-800/70 backdrop-blur-xl border border-white/20 shadow-lg rounded-2xl flex justify-between items-center flex-row px-8 transition-all duration-300`}>
            <div className='flex flex-col items-start justify-start w-auto h-auto capitalize '>
              {/* <h1 className='font-mono text-2xl font-semibold '>{users?.userInfo[0]?.userName}</h1> */}
              <h1 className='font-semibold text-green-400 '>{"Onine"}</h1>
            </div>
            {/* USER PROFILE & ACTIONS - AFTER USER SELECTED */}
            <div className={`flex items-center gap-4 ${selectedUser ? "" : ""}`}>
              <Link to='/profile' className={`relative group `}>
                <div className='h-11 w-11 rounded-full p-[2px] bg-gradient-to-tr from-blue-500 to-purple-500 group-hover:scale-110 transition-transform duration-300'>
                  <div className='w-full h-full overflow-hidden border-2 border-white rounded-full bg-slate-100'>
                    <img
                      // src={authUser?.userInfo?.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}https://pin.it/2hbPOwMHr
                      src={authUser?.userInfo?.profileImage || dp}
                      className='object-cover w-full h-full'
                      alt="profile"
                    />
                  </div>
                </div>
                {/* Active Status Dot */}
                <div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full'></div>
              </Link>
              {authUser ? (
                <div className='flex items-center gap-3 pl-4 border-l border-slate-200'>
                  <div className='hidden leading-tight text-right sm:block'>
                    <p className='text-sm font-bold capitalize text-slate-300'>
                      {authUser?.userInfo?.userName || "User"}
                    </p>
                    <button
                      onClick={handleLogout}
                      className='text-[10px] font-bold text-red-500 uppercase tracking-wider hover:underline'
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <div className='flex items-center gap-2'>
                  <Link to="/signin" className='px-6 py-2 text-sm font-bold transition-colors text-slate-700 hover:text-blue-600'>
                    Sign In
                  </Link>
                  <Link to="/signup" className='px-6 py-2 text-sm font-bold text-white transition-all shadow-md bg-slate-900 rounded-xl hover:bg-slate-800 active:scale-95'>
                    Join Now
                  </Link>
                </div>
              )}
            </div>
          </div>

          

        </div>
      </div>
      
    <div className=' absolute top-0 right-6  w-auto z-[500] bg-blue-000 py-4 transition-all duration-200'>
      <div className=' h-[4.5rem] w-[4.5rem] flex justify-center items-center '>
        <Link to='/profile' className={` group relative ${selectedUser ? "" : ""}`}>
            <div className='h-11 w-11 rounded-full p-[2px] bg-gradient-to-tr from-blue-500 to-purple-500 group-hover:scale-110 transition-transform duration-300'>
              <div className='w-full h-full overflow-hidden border-2 border-white rounded-full bg-slate-100'>
                <img
                  src={authUser?.userInfo?.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                  className='object-cover w-full h-full'
                  alt="profile"
                />
              </div>
            </div>
            {/* Active Status Dot */}
            <div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full'></div>
          </Link>
      </div>
      </div>

    </nav>
  );
};

export default Hedaer;

