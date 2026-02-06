import React, { useState } from 'react'
import myContext from './myContext'; // Import the ID from the file above
import axiosInstance from '../../lib/axios';
import { useNavigate } from 'react-router-dom'

const MyContextProvider = ({ children }) => {
  const [count, setCount] = useState(0);

  const navigate = useNavigate();

  // check use auth
  const [authUser, setAuthUser] = useState(null);// authUser
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);
  const [users, setUsers] = useState(null);// all messaging users
  const [messages, setMessages] = useState([]);// all messages
  const [selectedUser, setSelectedUser] = useState(null);// select a use for chat

  const [image, setImage] = useState('');

  const [askedData, setAskedData] = useState('');

  const [aiResumeData, setAiResumeData] = useState('');
  const [aiInterviewPrep, setAiInterviewPrep] = useState('');

  // ai operations
    const [messagesToAi, setMessagesToAi] = useState([]);
    const [textToAi, setTextToAi] = useState('');
    const [imageToAi, setImageToAi] = useState('');

    // ai interview
    const [messagesInterview, setMessagesInterview] = useState([]);


  const onlineUsers = [];

  const checkAuthFun1 = async () => {
    setIsCheckingAuth(true);
    try {
      // const axiosInstance = axios.create({
      // baseURL:"https://localhost:5000/api",
      // withCredentials: true,// send cookies, and jwt token

      const res = await axiosInstance.get('/auth/check');
      console.log('user data', res.data);
      isCheckingAuth(true);
      setAuthUser(res.data);
    }
    catch (err) {
      console.error(err);
      setAuthUser(null);
      setIsCheckingAuth(false);
    }
  }

  const checkAuthFun = async () => {
    setIsCheckingAuth(true); // Start the "Loading Bunny"
    try {
      const response = await fetch("http://localhost:5000/api/auth/check", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // THIS SENDS YOUR COOKIE
      });

      if (response.ok) {
        const data = await response.json();
        setIsCheckingAuth(true);
        // toast.success("Successfully signup");
        setAuthUser(data); // User is logged in!
      } else {
        setAuthUser(null); // Token expired or missing
      }
    } catch (err) {
      setAuthUser(null);
    } finally {
      setIsCheckingAuth(false); // Stop the "Loading Bunny"
    }
  };


  const SignUp = async (formData) => {

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // THIS SENDS YOUR COOKIE,
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      const userInfo = data;

      if (!userInfo)
        return console.log("Signup failed");

      console.log("New user : ", userInfo);
      setAuthUser(userInfo);
      console.log("____", authUser);

      setIsCheckingAuth(true);

      navigate('/');
    }
    catch (err) {
      console.error("Error while signup", err);
    }
  }

  const SignIn = async (formData) => {

    try {
      const res = await fetch("http://localhost:5000/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // THIS SENDS YOUR COOKIE,
        body: JSON.stringify(formData)
      });

      if (res) {
        const data = await res.json();
        console.log("login user: ", data);

        setAuthUser(data);
        isCheckingAuth(true);

        navigate('/');


      }


    }
    catch (err) {
      console.error("error from login: ", err.message);
    }
  }

  const updateProfileFun1 = async (formData) => {

    try {
      const res = await fetch("http://localhost:5000/api/auth/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // THIS SENDS YOUR COOKIE,
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (data) {
        console.log("uploaded prfile image: ", data);
        const userInfo = res.loginUserInfo;

        setAuthUser(userInfo);

        // setUpdatingProfile(true);
      }

      else {
        console.log("error while upload profile image");
      }

    }

    catch (err) {
      console.log("error while updating profle picture: ", err.message);
      setUpdatingProfile(false);
    }
  }


  // Inside myState.jsx
  const updateProfileFun = async (formData) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData)
      });

      // Use the fixed method call
      const data = await res.json();

      if (data) {
        setAuthUser(data.loginUserInfo); // Keep user logged in with new data

        console.log(authUser);
        // return { success: true };
      }
      return { success: false, message: data.message };
    } catch (err) {
      console.error(err);
      // DO NOT setAuthUser(null) here! Just return the error.
      return { success: false };
    }
  }

  const getUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/getalluser", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        // body: JSON.stringify(),
      });

      const data = await res.json();

      if (data) {
        setUsers(data);

        console.log("all users: ", users);
      }

    }

    catch (err) {
      console.error("errow while get all users: ", err);
    }
  }


  const getMessages = async (userId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/msg/${userId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        // body: JSON.stringify(formData)
      });

      const data = await res.json();
      console.log("all messages of user are: ", data);
      if (data) {
        setMessages(data);
        console.log("messages: ", messages);
      }
    }
    catch (err) {
      console.error("error while loading messages: ", err);
    }
  }

  const sendMessage = async (text, receiverId, image) => {
    try {
      const res = await fetch(`http://localhost:5000/api/msg/${receiverId}/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ text, image }),
      });

      console.log("MY MESSAGE - ", text, "MY ID - ", receiverId);

      const data = await res.json();

      if (!data)
        console.log("no message was send");


      if (res.ok) {
        // setMessages((prev) => [...(prev || []), data.messageInfo]);
        setMessages((prev) => [
          ...(Array.isArray(prev) ? prev : []),
          data.messageInfo
        ]);
      }

    }


    catch (err) {
      console.error("error while send message: ", err);
    }
  }

  const getAllMessages = async (userId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/msg/${userId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      const data = await res.json();

      // ✅ Always verify you are setting an array
      if (data && Array.isArray(data)) {
        setMessages(data);
      } else if (data && data.allMessages) {
        // Use this if your API wraps the array in a key named 'allMessages'
        setMessages(data.allMessages);
      } else {
        setMessages([]); // Fallback to empty array to prevent 'not iterable' errors
      }
    } catch (err) {
      console.error("Error loading messages:", err);
      setMessages([]); // Ensure state is an array even on failure
    }

  }
  

  const askToAi = async (userSpeechText, targetLang) => {
    try {
      const response = await fetch('http://localhost:5000/api/ai/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: userSpeechText,targetLang: targetLang }),
      });
  
      const data = await response.json();
      setAskedData(data.text);
  
      if (!response.ok) {
        throw new Error(data.error || 'Server error');
      }
  
      return data.text; // This is the AI's response string
    } catch (error) {
      console.error("Frontend Error:", error);
      return "Sorry, I couldn't connect to the AI server.";
    }
  };
  // module.exports = askAI


  const aiBuildResume = async(aiResumeData)=>{
     try {
      const response = await fetch('http://localhost:5000/api/ai/build-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: aiResumeData, }),
      });
  
      const data = await response.json();
      setAiResumeData(data.text);

      console.log("AiResume Data : ", aiResumeData);
  
      if (!response.ok) {
        throw new Error(data.error || 'Server error');
      }
  
      return data.text; // This is the AI's response string
    } catch(err){
      console.err("AIResume-Backend-Error: ", err);
    }
  }

  const aiInterview = async (userText) => {
    try {
      const response = await fetch('http://localhost:5000/api/ai/interview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: userText}),
      });
  
      const data = await response.json();
      setAskedData(data.text);
  
      if (!response.ok) {
        throw new Error(data.error || 'Server error');
      }
  
      return data.text; // This is the AI's response string
    } catch (error) {
      console.error("Frontend Error:", error);
      return "Sorry, I couldn't connect to the AI server.";
    }
  };

  return (
    <myContext.Provider value={{
      count, setCount,

      //auth
      checkAuthFun, isCheckingAuth, setIsCheckingAuth,
      authUser, setAuthUser, isLoading, setIsLoading, isSignUp, setIsSignUp,
      updatingProfile, setUpdatingProfile,

      // signup
      SignUp,

      // Signin
      SignIn,

      // update profile
      updateProfileFun,

      // get all messing users
      getUsers,
      users, setUsers,

      // get all messaged
      getMessages, getAllMessages,
      selectedUser, setSelectedUser, messages, setMessages, sendMessage,

      
      image, setImage,

      askToAi,askedData, setAskedData,
      messagesToAi, setMessagesToAi,
      textToAi, setTextToAi,
      imageToAi, setImageToAi,
      aiInterviewPrep,setAiInterviewPrep,
      aiResumeData, setAiResumeData,

      aiBuildResume,

      aiInterview,
      messagesInterview, setMessagesInterview,
      



    }}>
      {children}
    </myContext.Provider>
  )
}

export default MyContextProvider;