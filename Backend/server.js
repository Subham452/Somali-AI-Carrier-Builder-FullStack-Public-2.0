// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const cookieParser = require('cookie-parser');
// const connectDB = require('./mongodb/mongodb');
// const routes = require('./routes/user-auth-routes.js');
// const msgRoutes = require('./routes/user-message-routes.js');
// const app = express();

// // middlewear
// app.use(cookieParser());// allow you to parse the userInfo through cookie
// app.use(express.json());
// app.use('/api/auth', routes);
// app.use('/api/msg', msgRoutes);

// app.use(cors({
//     origin: "http://localhost:3000", // No trailing slash!
//     credentials: true,               // Required for cookies/JWT
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization", "Cookie"]
// }));

// // call other function
// connectDB();


// const PORT = process.env.PORT;

// app.use((req, res) => {
//     console.log(`404 triggered for: ${req.method} ${req.url}`);
//     res.status(404).send("Route not found on server");
// });

// app.listen(PORT, ()=>{
//     console.log(`Server is running on port ${PORT}`);
// });


require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./mongodb/mongodb');
const routes = require('./routes/user-auth-routes.js');
const msgRoutes = require('./routes/user-message-routes.js');
const askToAi = require('./routes/user-ask-to-ai.js');

const app = express();

// 1. PLACE CORS FIRST 
app.use(cors({
    origin: "http://localhost:3000", 
    credentials: true,               
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Cookie"]
}));

// 2. PARSERS NEXT
app.use(cookieParser());
app.use(express.json({ limit: '5mb' })); // Increased limit for profile photos

// 3. ROUTES LAST
app.use('/api/auth', routes);
app.use('/api/msg', msgRoutes);
app.use('/api/ai', askToAi);


// Database and Port
connectDB();
const PORT = process.env.PORT || 5000;

// 404 handler
app.use((req, res) => {
    console.log(`404 triggered for: ${req.method} ${req.url}`);
    res.status(404).send("Route not found on server");
});

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});

