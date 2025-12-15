import {useEffect, useState} from "react";
import authContext from "../context/auth.context";
import axios from "axios";
import {Loading} from "../components/Loading";

export default function AuthProvider({children}) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [regisError, setRegisError] = useState("");
    const [loginError, setLoginError] = useState("");
    const api = import.meta.env.VITE_BACKEND_API;
    const [result, setResult] = useState(false);
    useEffect(() => {
        const checkMe = async () => {
            try {
                const res = await axios.get(`${api}/api/auth/me`, {withCredentials: true});
                setUser(res.data);
            } catch (err) {
                setUser(null);
                setError(err.response.data);
            } finally {
                setLoading(false);
            }
        };
        checkMe();
    }, []);

    // untuk register
    const register = async (payload) => {
        try {
            await axios.post(`${api}/api/auth/register`, payload);
            setResult(true);
        } catch (error) {
            setRegisError(error.response.data);
        } finally {
            setLoading(false);
        }
    };

    // untuk login
    const login = async (payload) => {
        try {
            const res = await axios.post(`${api}/api/auth/login`, payload, {withCredentials: true});
            setUser(res.data);
            setResult(true);
        } catch (error) {
            setLoginError(error.response.data);
            setUser(null);
            setResult(false);
        } finally {
            setLoading(false);
        }
    };

    // untuk logout
    const logout = async () => {
        try {
            await axios.post(`${api}/api/auth/logout`, {}, {withCredentials: true});
            setResult(true);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <Loading />;
    }

    return (
        <authContext.Provider value={{user, error, result, register, regisError, login, loginError,logout}}>
            {children}
        </authContext.Provider>
    );
}
