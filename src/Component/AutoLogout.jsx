// CheckAutoLogout.jsx

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../redux/userSlice';

const AutoLogout = () => {
    const dispatch = useDispatch();
    const FIVE_DAYS_IN_MS = 5 * 24 * 60 * 60 * 1000;  

    const checkAutoLogout = () => {
        const loginTimestamp = localStorage.getItem('loginTimestamp');  

        if (loginTimestamp) {
            const currentTime = Date.now();
            const timeElapsed = currentTime - parseInt(loginTimestamp, 10);

            if (timeElapsed >= FIVE_DAYS_IN_MS) {  
                console.log("5 days have passed. Logging out...");
                dispatch(logoutUser());
                localStorage.clear(); 
                window.location.reload()
                window.location.href = '/login';  
            }
        }
    };

    useEffect(() => {
        checkAutoLogout();
        const intervalId = setInterval(checkAutoLogout, 60000);  

        return () => clearInterval(intervalId);  
    }, []);

    return null;
};

export default AutoLogout;
