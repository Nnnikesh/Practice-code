import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const barbers = ['Pemba Tamang', 'Nawang Tenzing', 'Nirdesh Bist']
const services = ['Classic Haircut', 'Beard Trim', 'Hot Towel Shave', 'Fade & Design', 'Haircut + Beard Combo', 'Kids Haircut']
const timeSlots = ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM']

function Booking() {
    const loaction = useLocation()
    const { user } = useAuth()
    const today = new Date().toISOString().split('T')[0]
    const isSlotDisabled = (slot) => {
        if (date !== today) return false

        const [time, meridiem] = slot.split(' ')
        let [hour, minute] = time.split(':').map(Number)
        if (meridiem === 'PM' && hour !== 12) hour += 12
        if (meridiem === 'AM' && hour === 12) hour = 0

        const now = new Date()
        const slotTime = new Date()
        slotTime.setHours(hour, minute, 0, 0)

        return slotTime <= now
    }


    const [serviceName, setServiceName] = useState(location.state?.serviceName || '')
    const [barber, setBarber] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [confirmed, setConfirmed] = useState(false)
    const [conflictMessage, setConflictMessage] = useState('')

    if (!user) {
        return (
            <div className='bg-neutral-900 flex items-center justify-center px-4 py-20'>
                <div className='w-full max-w-md bg-neutral-800 border border-neutral-700 rounded-md p-8 flex flex-col items-center text-center gap-3'>
                    <h1 className='text-3xl font-bold text-white'>Please log in to book</h1>
                    <p className='text-sm text-neutral-400'>You need an account to book an appointment</p>
                    <Link to='/login' className='mt-2 inline-block text-center rounded-full bg-white text-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-neutral-200 transition-colors'>Go to Login</Link>
                </div>
            </div>
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const bookings = JSON.parse(localStorage.getItem('bookings')) || []

        const clash = bookings.find((b) => b.barber === barber && b.date === date && b.time === time)

        if (clash) {
            setConflictMessage(`${barber} is already booked at ${time} on ${date}. Please pick a different time or barber.`)
            return
        }

        bookings.push({
            userEmail: user.email,
            serviceName,
            barber,
            date,
            time,
            status: 'upcoming',
            createdAt: new Date().toISOString(),
        })

        localStorage.setItem('bookings', JSON.stringify(bookings))
        setConfirmed(true)
    }

    if (confirmed) {
        return (
            <div className='bg-neutral-900 flex items-center justify-center px-4 py-20'>
                <div className='w-full max-w-md bg-neutral-800 border border-neutral-700 rounded-md p-8 flex flex-col items-center text-center gap-3'>
                    <h1 className='text-3xl font-bold text-white'>You're all set, {user.name}!</h1>
                    <p className='text-sm text-neutral-400'>
                        {serviceName} with {barber} on {date} at {time}.
                    </p>
                    <Link to='/' className='mt-2 inline-block text-center rounded-full bg-white text-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-neutral-200 transition-colors'>Back to Home</Link>
                </div>
            </div>
        )
    }

    return (
        <div
            className='-mt-20 min-h-screen bg-cover bg-center flex items-center justify-center px-4 py-20'
            style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('/images/barber2.jpg')" }}
        >
            <div className='w-full max-w-lg bg-black/10 backdrop-blur-md rounded-md p-8'>
                <h1 className="text-3xl font-bold text-white text-center md-2 font-['Bebas_Neue']">Book Your Appointment</h1>
                <p className='text-sm text-neutral-400 text-center mb-6'>Pick a barber, date and time that works for you.</p>

                <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                    <div className='flex flex-col gap-1'>
                        <label className='text-xs font-semibold text-neutral-300 uppercase tracking-widest'>Service</label>
                        <div className='grid grid-cols-2 gap-2'>
                            {services.map((name) => (
                                <button
                                    type='button'
                                    key={name}
                                    onClick={() => setServiceName(name)}
                                    className={`rounded-md border px-2 py-2 text-xs font-medium transition-colors ${serviceName === name
                                        ? 'bg-[#7a1220] border-[#7a1220] text-white'
                                        : 'bg-black/30 backdrop-blur-md border-neutral-700 text-neutral-300 hover:border-[#7a1220]'
                                        }`}
                                >{name}</button>
                            ))}
                        </div>
                    </div>

                    <div className='flex flex-col gap-1'>
                        <label className='text-xs font-semibold text-neutral-300 uppercase tracking-widest'>Barder</label>
                        <div className='grid grid-cols-3 gap-2'>
                            {barbers.map((name) => (
                                <button
                                    type='button'
                                    key={name}
                                    onClick={() => setBarber(name)}
                                    className={`rounded-md border px-2 py-2 text-xs font-medium transition-colors ${barber === name ? 'bg-[#7a1220] border-[#7a1220] text-white'
                                        : 'bg-black/30 backdrop-blur-md border-neutral-700 text-neutral-300 hover:border-[#7a1220]'
                                        }`}
                                >{name}</button>
                            ))}
                        </div>
                    </div>

                    <div className='flex flex-col gap-1'>
                        <label className='text-xs font-semibold text-neutral-300 uppercase tracking-widest'>Date</label>
                        <input
                            type='date'
                            value={date}
                            min={today}
                            onChange={(e) => setDate(e.target.value)}
                            className='w-full rounded-md border border-neutral-700 bg-black/30 backdrop-blur-md px-3 py-2 text-white outline-none focus:ring-2 focus:ring-[#7a1220]' required
                        />
                    </div>

                    <div className='flex flex-col gap-1'>
                        <label className='text-xs font-semibold text-neutral-300 uppercase tracking-widest'>Time</label>
                        <div className='grid grid-cols-3 gap-2'>
                            {timeSlots.map((slot) => {
                                const disabled = isSlotDisabled(slot)
                                return (
                                    <button
                                        type='button'
                                        key={slot}
                                        disabled={disabled}
                                        onClick={() => setTime(slot)}
                                        className={`rounded-md border text-xs py-2 transition-colors ${time === slot
                                            ? 'bg-[#7a1220] border-[#7a1220] text-white'
                                            : disabled
                                                ? 'bg-black/10 border-neutral-800 text-neutral-600 cursor-not-allowed'
                                                : 'bg-black/30 backdrop-blur-md border-neutral-700 text-neutral-300 hover:border-[#7a1220]'
                                            }`}
                                    >{slot}</button>
                                )
                            })}
                        </div>
                    </div>

                    <button
                        type='submit'
                        disabled={!serviceName || !barber || !date || !time}
                        className='mt-2 inline-block text-center rounded-full bg-white text-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-neutral-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed'>Book</button>
                </form>
            </div>

            {conflictMessage && (
                <div className='fixed inset-0 bg-black/70 flex items-center justify-center px-4 z-50'>
                    <div className='w-full max-w-sm bg-neutral-800 border border-neutral-700 rounded-md p-6 flex flex-col items-center text-center gap-3'>
                        <h2 className='text-lg font-bold text-white'>Time Slot Unavailable</h2>
                        <p className='text-sm text-neutral-400'>{conflictMessage}</p>
                        <button
                            onClick={() =>
                                setConflictMessage('')}
                            className='mt-2 rounded-full bg[#7a1220] text-white px-5 py-2 text-sm font-semibold hover:bg-[#932738] transitioin-colors'>Got it</button>
                    </div>
                </div>
            )}
        </div >
    )
}

export default Booking
