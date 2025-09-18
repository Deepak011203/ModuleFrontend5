import axios from 'axios';

// Create an instance of Axios
const API = axios.create({
  baseURL: 'http://localhost:8081/api', // Your backend API base URL
});

// Request interceptor to add the JWT token to headers for every request
API.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      config.headers['Authorization'] = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Export the configured API instance as the default export
export default API;