import { Link } from 'react-router-dom'
import './TopBar.css'

function TopBar() {
    return (
        <div className='topbar'>
            <p className='topbar-text'>
                Become a Member — Get Your First Cut Free.{' '}
                <Link to='/register' className='topbar-link'>Join Now</Link>
            </p>
        </div>
    )
}

export default TopBar
