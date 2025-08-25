import axios from 'axios';
import { apiURL } from '../utilities/utilityFunctions';


const kimaxios = axios.create({
    baseURL: apiURL(),
    timeout: 10000,
    headers:{
        "OffsetTime":(new Date()).getTimezoneOffset()
    },
    params:{}
});

kimaxios.interceptors.request.use((request)=>{
    return request;
})

kimaxios.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
        console.dir(error);
      if (error.response) {
        // The request was made and the server responded with a status code
        console.error('Response error:', error.response.status, error.response.data);
      } else if (error.request) {
        // The request was made but no response was received
        console.error('Request error:', error.request);
      } else {
        // Something happened in setting up the request that triggered an error
        console.error('Error:', error.message);
      }
      return Promise.reject(error);
    }
  );

export default kimaxios;