import {useEffect, useState} from "react";
import {Link, useLocation, useNavigate} from "react-router-dom";
import useAuth from "../hooks/useAuth";

export const Login = () => {
    const location = useLocation();
    const [reason] = useState(() => location.state?.reason?.message);
    const {login, loginError, result} = useAuth();
    const [loading,setLoading] = useState(false);

    const [form, setForm] = useState({email: "", password: ""});
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            await login(form);
        } finally {
            setLoading(false)
        }
    };
    if (result) {
        navigate("/dashboard");
    }
    useEffect(() => {
        if (reason) {
            navigate(location.pathname, {replace: true});
        }
    }, [location.state]);
    return (
        <>
            <div className="col-lg-5">
                <div className="card shadow-lg border-0 rounded-4">
                    <div className="card-body p-5">
                        {reason && <div className="alert alert-danger">{reason}</div>}
                        <h2 className="text-center text-primary fw-bold mb-4">Login Sistem</h2>
                        {loginError && (
                            <div className="alert alert-danger">
                                <ul>
                                    {loginError.error.map((el, index) => {
                                        return <li key={index}>{el.msg}</li>;
                                    })}
                                </ul>
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <div className="form-floating mb-3">
                                <input
                                    type="email"
                                    name="email"
                                    onChange={(e) => setForm((prev) => ({...prev, [e.target.name]: e.target.value}))}
                                    className="form-control"
                                    placeholder="Email"
                                    required={true}
                                />
                                <label>Email</label>
                            </div>
                            <div className="form-floating mb-4">
                                <input
                                    type="password"
                                    required={true}
                                    name="password"
                                    onChange={(e) => setForm((prev) => ({...prev, [e.target.name]: e.target.value}))}
                                    className="form-control"
                                    placeholder="Password"
                                />
                                <label>Password</label>
                            </div>
                            
                            {loading ? (<button className="btn btn-primary w-100 py-3 fw-semibold" disabled={true}>tunggu sebentar</button>) : (<button className="btn btn-primary w-100 py-3 fw-semibold">Masuk</button>)}
                        </form>
                        <div className="text-center mt-4">
                            <span className="text-secondary">Belum punya akun?</span>
                            <Link to="/register" className="text-decoration-none text-primary fw-semibold">
                                {" "}
                                Daftar
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
