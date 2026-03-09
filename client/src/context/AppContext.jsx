import { createContext, useEffect, useState } from "react";

import { toast } from "react-toastify";
import axios from "axios";
import { useAuth, useUser } from "@clerk/clerk-react";

export const AppContext = createContext()

export const AppContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const { user } = useUser()
    const { getToken } = useAuth()


    const [searchFilter, setSearchFilter] = useState({
        title: '',
        location: ''
    })

    const [isSearched, setIsSearched] = useState(false)

    const [jobs, setJobs] = useState([])

    const [showRecruiterLogin, setShowRecruiterLogin] = useState(false)

    const [companyToken, setCompanyToken] = useState(null)

    const [companyData, setCompanyData] = useState(null)

    const [userData, setUserData] = useState(null)
    const [userApplications, setUserApplications] = useState([])
    const [loadingApplications, setLoadingApplications] = useState(false)


    //Function to fetch jobs based on search filter
    const fetchJobs = async () => {
        try {
            
            const {data} = await axios.get(backendUrl + '/api/jobs')

            if (data.success) {
                setJobs(data.jobs)
                console.log(data.jobs)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
        
    }

    //Function to fetch company data

    const fetchCompanyData = async () => {
        try {

            const { data } = await axios.get(
                backendUrl + '/api/company/company',
                { headers: { token: companyToken } }
            )

            if (data.success) {
                setCompanyData(data.company)
                console.log(data)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }


    //Function to fetch user data
    const fetchUserData = async () => {
        try {

            const token = await getToken()

            if (!token) {
                console.error("❌ No authentication token available. User may not be signed in.")
                return
            }

            console.log("📡 Fetching user data...")

            const { data } = await axios.get(backendUrl + '/api/users/user',
                {headers:{Authorization: `Bearer ${token}`}})

            if (data.success) {
                console.log("✅ User data fetched:", data.user)
                setUserData(data.user)
            } else {
                console.error("❌ Error fetching user:", data.message)
                toast.error(data.message)
            }

        }
     catch (error) {
        console.error("❌ Error in fetchUserData:", error.message)
        console.error("Error details:", error.response?.data || error)
        if (error.message !== 'Network Error') {
            toast.error(error.message)
        }
    }
}

    // Function to fetch user's applied  applications data


    //Function to fetch user applications
    const fetchUserApplications = async () => {
        try {

            setLoadingApplications(true)

            const token = await getToken()

            if (!token) {
                console.error("❌ No authentication token for applications")
                return
            }

            console.log("📡 Fetching user applications...")

            const { data } = await axios.get(backendUrl + '/api/users/applications',
                {headers:{Authorization: `Bearer ${token}`}})

            if (data.success) {
                console.log("✅ Applications fetched:", data.applications)
                setUserApplications(data.applications)
            } else {
                console.error("❌ Error fetching applications:", data.message)
                toast.error(data.message)
            }

        }
     catch (error) {
       toast.error(error.message)
    } finally {
        setLoadingApplications(false)
    }
}

    //Function to upload resume
    const uploadResume = async (resumeFile) => {
        try {

            const token = await getToken()

            if (!token) {
                return toast.error("Please login to upload resume")
            }

            const formData = new FormData()
            formData.append('resume', resumeFile)

            const { data } = await axios.post(backendUrl + '/api/users/update-resume',
                formData,
                {headers:{Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data'}})

            if (data.success) {
                setUserData(prev => ({...prev, resume: data.user.resume}))
                toast.success("Resume uploaded successfully")
                return true
            } else {
                toast.error(data.message)
                return false
            }

        }
     catch (error) {
        toast.error(error.message)
        return false
    }
}

    useEffect(() => {
        fetchJobs()

        const storedCompanyToken = localStorage.getItem('companyToken')
        if (storedCompanyToken) {
            setCompanyToken(storedCompanyToken)
        }

    }, [])

    useEffect(() => {
        if (companyToken) {
            fetchCompanyData()
        }
    }, [companyToken])

    useEffect(() => {
        if (user) {
            fetchUserData()
            fetchUserApplications()
        }   
    },[user])


    const value = {
        searchFilter, setSearchFilter,
        isSearched, setIsSearched,
        jobs, setJobs,
        showRecruiterLogin, setShowRecruiterLogin,
        companyToken, setCompanyToken,
        companyData, setCompanyData,
        backendUrl,
        userData,setUserData,
        userApplications, setUserApplications,
        loadingApplications,fetchUserData,
        fetchUserApplications,
        uploadResume
    }

    return (<AppContext.Provider value={value}>
        {props.children}
    </AppContext.Provider>)
}