export const Register = () => {
    return (
        <div className="col-lg-7">
            <div className="card shadow-lg border-0 rounded-4">
                <div className="card-body p-5">
                    <h2 className="text-center text-primary fw-bold mb-4">Registrasi Akun</h2>

                    <form className="row g-3">
                        <div className="col-12">
                            <label className="form-label">Nama Lengkap</label>
                            <input type="text" className="form-control" />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-control" />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Jenis Kelamin</label>
                            <select className="form-select">
                                <option value="">Pilih</option>
                                <option>Laki-laki</option>
                                <option>Perempuan</option>
                            </select>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Tanggal Lahir</label>
                            <input type="date" className="form-control" />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Password</label>
                            <input type="password" className="form-control" />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Konfirmasi Password</label>
                            <input type="password" className="form-control" />
                        </div>

                        <div className="col-12 mt-3">
                            <button type="submit" className="btn btn-info text-white w-100 py-3 fw-semibold">
                                Daftar Sekarang
                            </button>
                        </div>
                    </form>

                    {/* Link ke Login */}
                    <div className="text-center mt-4">
                        <span className="text-secondary">Sudah punya akun?</span>
                        <a href="/login" className="text-decoration-none text-primary fw-semibold ms-1">
                            Kembali ke Login
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
