import {useState} from "react";
import useAuth from "../hooks/useAuth";
import {Link, useNavigate} from "react-router-dom";

export const Register = () => {
    const {register, regisError, result} = useAuth();
    const [form, setForm] = useState({
        email: "",
        password: "",
        confirm_password: "",
        nama: "",
        jenis_kelamin: "",
        tgl_lahir: "",
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await register(form);
        } finally {
            setLoading(false);
        }
    };

    if (result) {
        navigate("/login");
    }
    return (
        <div className="col-lg-7">
            <div className="card shadow-lg border-0 rounded-4">
                <div className="card-body p-5">
                    <h2 className="text-center text-primary fw-bold mb-4">Registrasi Akun</h2>
                    {regisError && (
                        <div className="alert alert-danger">
                            <ul>
                                {regisError.error.map((el, index) => {
                                    return <li key={index}>{el.msg}</li>;
                                })}
                            </ul>
                        </div>
                    )}
                    <form className="row g-3" onSubmit={handleSubmit}>
                        <div className="col-12">
                            <label className="form-label">Nama Lengkap</label>
                            <input
                                type="text"
                                className="form-control"
                                name="nama"
                                required={true}
                                onChange={(e) => setForm((prev) => ({...prev, [e.target.name]: e.target.value}))}
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                required={true}
                                onChange={(e) => setForm((prev) => ({...prev, [e.target.name]: e.target.value}))}
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Jenis Kelamin</label>
                            <select
                                className="form-select"
                                required={true}
                                name="jenis_kelamin"
                                value={form.jenis_kelamin}
                                onChange={(e) => setForm((prev) => ({...prev, [e.target.name]: e.target.value}))}
                            >
                                <option value="" disabled={true}>
                                    Pilih
                                </option>
                                <option value="L">Laki-laki</option>
                                <option value="P">Perempuan</option>
                            </select>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Tanggal Lahir</label>
                            <input
                                type="date"
                                className="form-control"
                                name="tgl_lahir"
                                required={true}
                                onChange={(e) => setForm((prev) => ({...prev, [e.target.name]: e.target.value}))}
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                required={true}
                                onChange={(e) => setForm((prev) => ({...prev, [e.target.name]: e.target.value}))}
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Konfirmasi Password</label>
                            <input
                                type="password"
                                className="form-control"
                                name="confirm_password"
                                required={true}
                                onChange={(e) => setForm((prev) => ({...prev, [e.target.name]: e.target.value}))}
                            />
                        </div>

                        <div className="col-12 mt-3">
                            {loading ? (
                                <button
                                    type="submit"
                                    className="btn btn-info text-white w-100 py-3 fw-semibold"
                                    disabled={true}
                                >
                                    tunggu sebentar
                                </button>
                            ) : (
                                <button type="submit" className="btn btn-info text-white w-100 py-3 fw-semibold">
                                    Daftar Sekarang
                                </button>
                            )}
                        </div>
                    </form>

                    {/* Link ke Login */}
                    <div className="text-center mt-4">
                        <span className="text-secondary">Sudah punya akun?</span>
                        <Link to="/login" className="text-decoration-none text-primary fw-semibold ms-1">
                            Kembali ke Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
