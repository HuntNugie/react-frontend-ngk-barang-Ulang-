import {useEffect, useState} from "react";
import authContext from "../context/auth.context";
import axios from "axios";
import {Loading} from "../components/Loading";

export default function AuthProvider({children}) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const api = import.meta.env.VITE_BACKEND_API;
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

    if (loading) {
        return <Loading />;
    }

    return <authContext.Provider value={{user, error}}>{children}</authContext.Provider>;
}
