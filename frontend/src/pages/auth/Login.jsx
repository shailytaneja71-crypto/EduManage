import { useState } from 'react';
import API from '../../api/axios';
import { useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError('');

        try {

            const response = await API.post(
                'auth/login/',
                form
            );

            localStorage.setItem(
                'access',
                response.data.access
            );

            localStorage.setItem(
                'refresh',
                response.data.refresh
            );

            const profile = await API.get('auth/profile/');

            localStorage.setItem(
                'user',
                JSON.stringify(profile.data)
            );

            const role = profile.data.role;

            if (role === 'admin') {
                navigate('/admin');
            }
            else if (role === 'teacher') {
                // Teacher navigation
            }
            else if (role === 'student') {
                // Student navigation
            }

        } catch (error) {
            // Screenshot mein lines 60-68 clear nahi hain.
            setError('Invalid username or password');
        }

    };

    return (

        <div className="login-page">

            <div className="login-shell">

                <div className="login-card">

                    <div className="login-brand">
                        <div className="login-brand-mark">E</div>
                        <h1>EduManage</h1>
                        <p>School management portal</p>
                    </div>

                    <h2 className="login-title">Welcome back</h2>
                    <p className="login-subtitle">Sign in to continue to your dashboard.</p>

                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        <form className="login-form" onSubmit={handleSubmit}>

                            <input
                                className="login-input"
                                name="username"
                                placeholder="Username"
                                value={form.username}
                                onChange={handleChange}
                                required
                            />

                            <input
                                className="login-input"
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />

                            <button className="login-button">
                                Login
                            </button>

                        </form>

                </div>

            </div>

        </div>

    );
}

export default Login;