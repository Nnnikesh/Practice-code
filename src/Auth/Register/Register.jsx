import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import './Register.css'

function Register() {
    const navigate = useNavigate()
    const { register } = useAuth()
    const [form, setForm] = useState({ name: '', email: '', password: '' })
    const [error, setError] = useState('')

    const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }) }
    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        if (!form.name || !form.email || !form.password) {
            setError('Please fill in all fields.')
            return
        }

        const result = register(form)
        if (!result.success) {
            setError('result.message')
        }

        navigate('/login')
    }

    return (
        <div className='register-page'>
            <div className='register-card'>
                <h1 className='register-title'>Create an account</h1>

                <form onSubmit={handleSubmit} className='register-form'>
                    <div className='form-group'>
                        <label className='form-label'>Name</label>
                        <input
                            type='text'
                            name='name'
                            value={form.name}
                            onChange={handleChange}
                            className='form-input'
                        />
                    </div>

                    <div className='form-group'>
                        <label className='form-label'>Email</label>
                        <input
                            type='email'
                            name='email'
                            value={form.email}
                            onChange={handleChange}
                            className='form-input'
                            placeholder="you@example.com"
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

                    <button type='submit' className='submit-btn'>Register</button>
                </form>

                <p className='switch-text'>Already have an account?{' '}
                    <Link to="/login" className='switch-link'>Login</Link>
                </p>
            </div>
        </div>
    )
}

export default Register
