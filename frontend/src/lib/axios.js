
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL:"http://localhost:5000/api",
    withCredentials: true,// send cookies, and jwt token
});

// module.exports = axiosInstance

export default axiosInstance

