import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-[#0a0a0a] border-t border-neutral-800 px-6 pt-12 pb-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">
                <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-white uppercase tracking-wide font-['Bebas Neue']">Fresh Chapter Barbers</h3>
                    <p className="text-sm text-neutral-400">Classic cuts, hot towel shaves, and grooming essentials.</p>
                </div>

                <div className="flex flex-col gap-2">
                    <h4 className="text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1">Quick Links</h4>
                    <Link to='/' className="text-sm text-neutral-400 hover:text-[#c65a68] transition-colors w-fit">Home</Link>
                    <Link to='/services' className="text-sm text-neutral-400 hover:text-[#c65a68] transition-colors w-fit">Services</Link>
                    <Link to='/booking' className="text-sm text-neutral-400 hover:text-[#c65a68] transition-colors w-fit">Booking</Link>
                </div>

                <div className="flex flex-col gap-2">
                    <h4 className="text-xs font-semibold tracking-widest mb-1">Visit Us</h4>
                    <p className="text-sm text-neutral-400">Thamel, Kathmandu</p>
                    <p className="text-sm text-neutral-400">Mon - Sat: 10AM - 7PM</p>
                    <p className="text-sm text-neutral-400">9850002833</p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-neutral-800 text-center">
                <p className="text-xs text-neutral-500">&copy; {new Date().getFullYear()} Fresh Chapter Barbers. All Right Reserved</p>
            </div>
        </footer>
    );
}

export default Footer;
