import {Navigate} from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({children}) {
    const {user, error} = useAuth();
    if (!user) {
        return <Navigate to={"/login"} state={{reason: error}} replace />;
    }
    return children;
}
