import { createContext, useEffect, useState } from "react";
import { doctors } from "../assets/assets";
import axios from 'axios'
import { toast } from "react-toastify"


export const AppContext = createContext()

const AppContextProvider = (props)=>{

    const currencySymbol = '$'
    const backendUrl= import.meta.env.VITE_BACKEND_URL
    const [doctors, setDoctors] = useState([])
    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '')
    const [userData, setUserData] = useState(false)

    // Getting doctors list (public, for patients)
 const getDoctorsData = async () => {
    try {
        const { data } = await axios.get(backendUrl + '/api/doctor/list')

        if (data.success) {
            setDoctors(data.doctors)
        } else {
            toast.error(data.message)
        }

    } catch (error) {
        toast.error(error.message)
    }
}

  // Function to load user profile data
const loadUserProfileData = async () => {
    try {
        const { data } = await axios.get(backendUrl + '/api/user/get-profile', { headers: { token } })

        if (data.success) {
            setUserData(data.userData)
        } else {
            toast.error(data.message)
        }

    } catch (error) {
        console.log(error)
        toast.error(error.message)
    }
}

 const updateUserProfileData = async (image) => {
    try {
        const formData = new FormData()

        formData.append('name', userData.name)
        formData.append('phone', userData.phone)
        formData.append('address', JSON.stringify(userData.address))
        formData.append('gender', userData.gender)
        formData.append('dob', userData.dob)

        image && formData.append('image', image)

        const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { headers: { token } })

        if (data.success) {
            toast.success(data.message)
            await loadUserProfileData()
        } else {
            toast.error(data.message)
        }

    } catch (error) {
        console.log(error)
        toast.error(error.message)
    }
}

const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split('_')
    return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
}

    const value = {
        doctors,
        getDoctorsData, 
        currencySymbol,
        backendUrl,
        token, setToken,           
        userData, setUserData,     
        loadUserProfileData ,
        updateUserProfileData,
        slotDateFormat  
    }

    useEffect(() => {
    getDoctorsData()
    }, [])

    useEffect(() => {
    if (token) {
        loadUserProfileData()
    } else {
        setUserData(false)
    }
    }, [token]) 

    return(
        <AppContext.Provider value={value}>
           {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider;