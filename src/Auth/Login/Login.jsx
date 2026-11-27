import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import './Login.css'

function Login() {
    const navigate = useNavigate()
    const { login } = useAuth()
    const [form, setForm] = useState({ email: '', password: '' })
    const [error, setError] = useState('')

    const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }) }
    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        const result = login(form.email, form.password)
        if (!result.success) {
            setError(result.message)
            return
        }

        navigate('/')
    }

    return (
        <div className='login-page'>
            <div className='login-card'>
                <h1 className='login-title'>Welcome back</h1>

                <form onSubmit={handleSubmit} className='login-form'>
                    <div className='form-group'>
                        <label className='form-label'>Email</label>
                        <input
                            type='email'
                            name='email'
                            value={form.email}
                            onChange={handleChange}
                            className='form-input'
                        />
                    </div>

                    <div className='form-group'>
                        <label className='form-label'>Password</label>
                        <input
                            type='password'
                            name='password'
                            value={form.password}
                            onChange={handleChange}
                            className='form-input'
                        />
                    </div>

                    {error && <p className='error-text'>{error}</p>}

                    <button type='submit' className='submit-btn'>Login</button>
                </form>

                <p className='switch-text'>
                    Don't have an account?{' '}
                    <Link to="/register" className='switch-link'>Register</Link>
                </p>
            </div>
        </div>
    )
}

export default Login
