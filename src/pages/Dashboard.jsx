export const Dashboard = () => {
    return (
        <div className="container-fluid mt-4">
            <div className="row g-4">
                <div className="col-lg-4">
                    <div className="card shadow border-0">
                        <div className="card-body">
                            <h5 className="text-primary">Total Barang</h5>
                            <h2 className="fw-bold">120</h2>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card shadow border-0">
                        <div className="card-body">
                            <h5 className="text-info">Barang Masuk</h5>
                            <h2 className="fw-bold">75</h2>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card shadow border-0">
                        <div className="card-body">
                            <h5 className="text-success">Barang Keluar</h5>
                            <h2 className="fw-bold">45</h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card shadow mt-5 border-0">
                <div className="card-body">
                    <h4 className="text-primary mb-4">Daftar Barang</h4>
                    <table className="table table-striped">
                        <thead className="table-primary">
                            <tr>
                                <th>Nama</th>
                                <th>Kategori</th>
                                <th>Stok</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Mouse</td>
                                <td>Elektronik</td>
                                <td>30</td>
                                <td>
                                    <span className="badge bg-success">Tersedia</span>
                                </td>
                            </tr>
                            <tr>
                                <td>Keyboard</td>
                                <td>Elektronik</td>
                                <td>10</td>
                                <td>
                                    <span className="badge bg-warning">Menipis</span>
                                </td>
                            </tr>
                            <tr>
                                <td>Kabel LAN</td>
                                <td>Aksesoris</td>
                                <td>0</td>
                                <td>
                                    <span className="badge bg-danger">Habis</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
