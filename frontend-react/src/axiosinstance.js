import axios from "axios";
const baseURL=import.meta.env.VITE_BACKEND_BASE_API
const axiosInstance =  axios.create({
    baseURL:baseURL,
    headers:{
        'Content-Type':'application/json'

    }
})



axiosInstance.interceptors.request.use(
    function(config){
        const accessToken=localStorage.getItem('accessToken')
        if(accessToken)
        {
            config.headers['Authorization'] = `Bearer ${accessToken}`
        }
        return config
    },function(error)
    {
        return Promise.reject(error);
    }
)


axiosInstance.interceptors.response.use(
    function(response)
    {
        return response
    },
    async function(error)
    {
        const orgRequest =  error.config;
        console.log(orgRequest)
        if(error.response.status === 401 && !orgRequest.retry)
        {
            orgRequest.retry=true;
            const refreshToken =  localStorage.getItem("refreshToken")
            try{
                const response =await axiosInstance.post('/token/refresh/',{refresh:refreshToken})
                localStorage.setItem('accessToken',response.data.access)
                console.log(response.data.access)
                orgRequest.headers['Authorization'] = `Bearer ${response.data.access}`
                return axiosInstance(orgRequest)
            }
            catch(error){
                localStorage.removeItem('accessToken')
                localStorage.removeItem('refreshToken')
                window.location.href ='/login'


            }
        }
        return Promise.reject(error);
    }
)
export default axiosInstance