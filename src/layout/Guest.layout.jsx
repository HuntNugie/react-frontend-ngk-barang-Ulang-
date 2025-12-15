import {Outlet} from "react-router-dom"
export const GuestLayout = () => {
    return (
        <>
            {/* LOGIN PAGE */}
            <section className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
                <div className="container">
                    <div className="row justify-content-center">
                       <Outlet/>
                    </div>
                </div>
            </section>
        </>
    );
};
