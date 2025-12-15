export const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm">
            <div className="container-fluid">
                <button className="btn btn-primary" data-bs-toggle="offcanvas" data-bs-target="#sidebar">
                    ☰
                </button>
                <span className="navbar-brand fw-bold text-primary ms-3">Dashboard Barang</span>
            </div>
        </nav>
    );
};
