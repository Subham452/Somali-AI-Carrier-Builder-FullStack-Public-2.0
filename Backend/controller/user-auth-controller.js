const users = require('../models/userModel.js');
const bcrypt = require('bcrypt');
const generateToken = require('../utills/generateToken.js');
const cloudinary = require('../config/cloudinary.js');

const signIn = async (req, res) => {
    try {
        const { userName, password } = req.body;

        if (!userName || !password) return res.status(400).json({ message: "Plaese fill all the fields" });

        // check user is if not exist
        const user = await users.findOne({ userName });

        if (!user) return res.status(401).json({ message: "No user found with this email id" });

        // comapair input password and user stored password
        const passwordIsSame = await bcrypt.compare(password, user.password);

        if (!passwordIsSame) return res.status(401).json({ message: "Password is missmatched, please try again!" });

        // now password is match, then generate a jwt to access dat for som day
        // ===> here, we are using cookie to sotore data t user access, login and logout

        // call the generate token function
        generateToken(user._id, res);

        // now token successfully generate for 7d access, and snd
        // to the cookie

        return res.status(200).json({
            messahe: "Successfully login user",
            sttaus: "success",
            success: true,
            loginUserInfo: user,
        });


    }
    catch (err) {
        res.status(500).json({
            message: err.message,
            status: "error",
            success: false,
        })
    }
}

const signUp = async (req, res) => {
    try {
        const { userName, email, password } = req.body;

        if (!userName || !email || !password) return res.status(401).json({ message: "Plaese fill all the fields" });

        if (password.length < 6) return res.status(200).json({ message: "you password length should > 6 gight" });

        // check user is already exist or not
        const ckeckUserIExist = await users.findOne({ email });

        if (ckeckUserIExist) return res.status(200).json({ message: `User with id:${ckeckUserIExist._id} is already exists, so please login` });

        salt = 10;
        hashPassword = await bcrypt.hash(password, salt);

        // now store all this info on mongodb
        const user = await users.create({
            userName,
            email,
            password: hashPassword,
        });

        return res.status(200).json({
            message: `Successfully created the user with id:${user._id}`,
            status: "success",
            success: true,
            userInfo: user,
        });

    }
    catch (err) {
        res.status(500).json({
            message: err.message,
            status: "error",
            success: false,
        });
    }
}

const authCheck = async(req, res) => {
    try{
        return res.status(200).json({
            message:`Authorize user with id ${req.user._id}`,
            status:"success",
            success:true,
            userInfo:req.user,
        });
    }
    catch(err){
        res.status(500).json({
            message:err.message,
            status:"error",
            success:false,
        });
    }
}

const getAllUsers = async (req, res) => {
    const allUser = await users.find({});

    if (!allUser) res.status(200).json({ message: "Database is empty" });

    return res.status(200).json({
        message: `Successfully fetch ${allUser.length} user`,
        status: "success",
        success: true,
        allUsers: allUser,
    });
}

const logout = (req, res) => {
    try {
        // for logout, we have to expaire the given token from user
        res.cookie("jwt", "", {
            maxAge: 0,// expire token immedietly
            httpOnly: true,
            secure: process.env.NODE_ENV !== 'development',
        });
        res.status(200).json({
            message: `Successfully logout with user`
        })
    }
    catch (err) {
        res.status(500).json({
            message: err.message,
            status: "error",
            success: false,
        });
    }
}

// const  profilePicture = async(req, res) =>{
//     try{
//         const { profilePicture, bio, userName } = req.body;

//         if(!profilePicture) return res.status(400).json({message:"Please upload a photo first"});

//         // get userId from prtectRoute middleware
//         const userId = req.user._id;

//         const uploadResponse = await cloudinary.uploader.upload(profilePicture);

//         // now we get the image, so lets update this users profile image
//         const setThisImageToProfile = await users.findByIdAndUpdate(
//             userId,
//             {
//                 $set:{
//                 profileImage:uploadResponse.secure_url,
//                 bio:bio,
//                 userName,userName,
//             }},
//             {new: true},
//         );



//         res.status(200).json({
//             message:`Successfully update profilpicture`,
//             status:"success",
//             success:true,
//         });
//     }
//     catch(err){
//         res.status(500).json({
//             message:err.message,
//             status:"error",
//             success:false,
//         });
//     }
// }

const profilePicture = async (req, res) => {
    try {
        const { profileImage, bio } = req.body;
        const userId = req.user._id;

        if (!profileImage) {
            return res.status(400).json({ message: "Please upload a photo first" });
        }

        // 1. Upload to Cloudinary
        const uploadResponse = await cloudinary.uploader.upload(profileImage);
        console.log("Cloudinary URL:", uploadResponse.secure_url);

        // 2. Create the update object
        const updateFields = {
            profileImage: uploadResponse.secure_url,
            bio: bio,
            // userName:userName,
        };

        // 3. Only include userName if it's different to avoid Duplicate Key Error
        // if (userName && userName !== req.user.userName) {
        //     updateFields.userName = userName;
        // }

        // 4. Update the Database
        const updatedUser = await users.findByIdAndUpdate(
            userId,
            { $set: updateFields },
            { new: true }
        ).select("-password");

        res.status(200).json({
            success: true,
            message: "Profile updated successfully!",
            loginUserInfo: updatedUser
        });

    } catch (err) {
        console.error("Update Error:", err.message);
        
        // Handle the specific "kyoka" duplicate error
        if (err.code === 11000) {
            return res.status(400).json({ 
                success: false, 
                message: "Username already exists. Please choose another or keep your current one." 
            });
        }

        res.status(500).json({ success: false, message: err.message });
    }
}

const profilePicture1 = async (req, res) => {
    try {
        // 1. Destructure using the exact key your MongoDB uses
        const { profileImage, bio, userName } = req.body;

        const userId = req.user._id;

        // 2. Log this to your terminal to ensure data is actually arriving
        console.log("Updating user:", userId);// req.user._id

        if (!profileImage) {
            return res.status(400).json({ message: "Please upload a photo first" });
        }

        // 3. Upload to Cloudinary
        const uploadResponse = await cloudinary.uploader.upload(profileImage);


        const updateData = {
            profileImage:uploadResponse.secure_url,
            bio:bio,
            userName:userName,
        }

        // if (userName && userName !== req.user.userName) {
        //     updateData.userName = userName;
        // }

        // 4. FIXED: Corrected spelling to findByIdAndUpdate
        const updatedUser = await users.findByIdAndUpdate(
            userId,
            {
                $set: {updateData
                }
            },
            { new: true } // Returns the fresh data from the DB
        ).select("-password");

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            loginUserInfo: updatedUser // Return this to update the React state
        });

    } catch (err) {
        console.error("Database Update Error:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
}


module.exports = {
    signIn,
    signUp,
    authCheck,
    getAllUsers,
    logout,
    profilePicture,
}
