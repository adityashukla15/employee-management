import { createContext,useEffect,useState } from "react";
import {users} from '../data/dumyData'

const AuthProvider = ({ children }) => {

    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {

        const loggedInUser = localStorage.getItem("currentUser");

        if(loggedInUser){

            setCurrentUser(JSON.parse(loggedInUser));

        }

    }, []);

    const login = (email,password)=>{

        const user = users.find((user)=>

            user.email===email &&
            user.password===password

        );

        if(user){

            setCurrentUser(user);

            localStorage.setItem(
                "currentUser",
                JSON.stringify(user)
            );

            return true;

        }

        return false;

    };

    const logout=()=>{

        setCurrentUser(null);

        localStorage.removeItem("currentUser");

    };

    return(

        <AuthContext.Provider
        value={{
            currentUser,
            login,
            logout
        }}
        >

            {children}

        </AuthContext.Provider>

    );

};