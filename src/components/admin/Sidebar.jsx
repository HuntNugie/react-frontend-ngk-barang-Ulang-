export const Sidebar = () => {
    return (
        <div className="offcanvas offcanvas-start bg-primary text-white" tabIndex={-1} id="sidebar">
            <div className="offcanvas-header">
                <h5 className="offcanvas-title">Menu</h5>
                <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" />
            </div>
            <div className="offcanvas-body">
                <ul className="list-group list-group-flush">
                    <li className="list-group-item bg-primary text-white">Dashboard</li>
                    <li className="list-group-item bg-primary text-white">Data Barang</li>
                    <li className="list-group-item bg-primary text-white">Kategori</li>
                    <li className="list-group-item bg-primary text-white">Laporan</li>
                    <li
                        className="list-group-item bg-primary text-white"
                        data-bs-toggle="offcanvas"
                        data-bs-target="#sidebar"
                    >
                        <button className="btn btn-danger">Logout</button>
                    </li>
                </ul>
            </div>
        </div>
    );
};
