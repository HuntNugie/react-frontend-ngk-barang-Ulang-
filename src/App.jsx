import {Navigate, Route, Routes} from "react-router-dom";
import {GuestLayout} from "./layout/Guest.layout";
import {Login} from "./pages/Login";
import {Register} from "./pages/Register";
import {ProtectedLayout} from "./layout/Protected.layout";
import {Dashboard} from "./pages/Dashboard";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to={"/login"} replace />} />
            <Route element={<GuestLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Route>
            <Route element={<ProtectedLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
            </Route>
        </Routes>
    );
}

export default App;
