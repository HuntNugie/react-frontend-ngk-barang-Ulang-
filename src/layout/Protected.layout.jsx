import {Outlet} from "react-router-dom";
import {Navbar} from "../components/admin/Navbar";
import {Sidebar} from "../components/admin/Sidebar";

export const ProtectedLayout = () => {
    return (
        <>
            {/* DASHBOARD */}
            <Sidebar />

            <section className="min-vh-100 bg-light">
                <Navbar />
                <Outlet />
            </section>
        </>
    );
};
