import { useContext } from "react";
import authContext from "../context/auth.context";

export default function useAuth (){
    const data = useContext(authContext);
    return data
}