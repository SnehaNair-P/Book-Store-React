// import axios from "axios"

// const api = axios.create({
   
//     baseURL: "http://localhost:4000/api",
//     withCredentials: true,
// });

// api.interceptors.request.use(

//     function (config) {

//         return config;
//     }

// )
// api.interceptors.request.use(

// )
// export default api;

import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:4000/api", // backend base URL
    withCredentials: true,                 // include cookies if needed
});

// Optional: request interceptor
api.interceptors.request.use(
    function (config) {
        // you can modify headers here if needed
        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
);

export default api;
