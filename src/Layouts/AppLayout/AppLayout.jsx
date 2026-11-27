import { Outlet } from 'react-router-dom';
import Navbar from '../../Components/Navbar/Navbar.jsx';
import Footer from '../../Components/Footer/Footer.jsx';
import './AppLayout.css'

function AppLayout() {
    return (
        <div className='app-layout'>
            <Navbar />

            <main className='app-layout-content'>
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}

export default AppLayout
