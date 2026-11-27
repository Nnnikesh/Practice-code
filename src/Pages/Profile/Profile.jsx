import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

function Profile() {
    const { user } = useAuth()
    const [bookings, setBookings] = useState(() => JSON.parse(localStorage.getItem('bookings')) || [])

    if (!user) {
        return (
            <div className='-mt-20 min-h-screen bg-neutral-900 flex items-center justify-center px-4'>
                <div className='flex flex-col items-center gap-4 text-center'>
                    <h1 className='text-2xl font-bold text-white'>Please log in to view your profile</h1>
                    <Link to='/login' className='inline-block rounded-full bg-white text-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-neutral-200 transition-colors'>Go to Login</Link>
                </div>
            </div>
        )
    }

    const now = new Date()

    const getBookingDateTime = (booking) => {
        const [time, meridiem] = booking.time.split(' ')
        let [hour, minute] = time.split(':').map(Number)
        if (meridiem === 'PM' && hour !== 12) hour += 12
        if (meridiem === 'AM' && hour === 12) hour = 0

        const [year, month, day] = booking.date.split('-').map(Number)
        return new Date(year, month - 1, day, hour, minute)
    }

    const isPast = (booking) => getBookingDateTime(booking) <= now

    const myBookings = bookings.filter((b) => b.userEmail === user.email)
    const completedCuts = myBookings.filter((b) => isPast(b) && b.status !== 'cancelled').length

    const cutsInCycle = completedCuts % 8
    const freeCutsEarned = Math.floor(completedCuts / 8)
    const hasFreeCutReady = completedCuts > 0 && cutsInCycle === 0

    const cancelBooking = (target) => {
        const updated = bookings.map((b) => b.createdAt === target.createdAt ? { ...b, status: 'cancelled' } : b)
        setBookings(updated)

        localStorage.setItem('bookings', JSON.stringify(updated))
    }

    const getStatusLabel = (booking) => {
        if (booking.status === 'cancelled') return 'Cancelled'
        if (isPast(booking)) return 'Completed'
        return 'Upcoming'
    }

    const getStatusStyle = (booking) => {
        const label = getStatusLabel(booking)
        if (label === 'Cancelled') return 'text-neutral-500'
        if (label === 'Completed') return 'text-green-500'
        return 'text-[#c65a68]'
    }

    return (
        <div className='-mt-20 min-h-screen bg-neutral-900 px-4 py-24'>
            <section className='flex flex-col item-center text-center gap-2 mb-12'>
                <div className='w-20 h-20 rounded-full bg-[#7a1220] text-white text-3xl font-bold flex items-center justify-center mb-2'>
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <h1 className="text-3xl font-bold text-white font-['Bebas_Neue']">{user.name}</h1>
                <p className='text-sm text-neutral-400'>{user.email}</p>
            </section>

            <section className='max-w-2xl mx-auto mb-10 bg-neutral-800 border border-neutral-700 rounded-md p-6 flex flex-col gap-3'>
                <div className='flex items-center justify-between'>
                    <h2 className='text-xs font-semibold text-neutral-300 uppercase tracking-widest'>Loyalty Rewards</h2>
                    <span className='text-sm text-neutral-400'>{completedCuts} cut{completedCuts === 1 ? '' : 's'} done</span>
                </div>

                <div className='w-full h-2 rounded-full bg-neutral-700 overflow-hidden'>
                    <div className='h-full bg-[#7a1220] transition-all'
                        style={{ width: `${hasFreeCutReady ? 100 : (cutsInCycle / 8) * 100}%` }}>
                    </div>
                </div>

                <p className='text-sm text-neutral-300'>{hasFreeCutReady ? "🎉 You've earned a free haircut! Mention it at your next visit."
                    : `${8 - cutsInCycle} more visit${8 - cutsInCycle === 1 ? '' : 's'} until your next free cut.`}
                </p>
                {freeCutsEarned > 0 && (
                    <p className='text-xs text-neutral-500'>Free cuts earned so far: {freeCutsEarned}</p>
                )}
            </section>

            <section className='max-w-2xl mx-auto flex flex-col gap-4'>
                <h2 className='text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-2'>Your Appointments</h2>
                {myBookings.length === 0 ? (
                    <p className='text-sm text-neutral-400'>You haven't booked an appointment yet.</p>
                ) : (
                    <div className='flex flex-col gap-3'>
                        {myBookings.map((booking) => (
                            <div key={booking.createdAt}
                                className='bg-neutral-800 border border-neutral-700 rounded-md p-4 flex flex-col gap-1'>
                                <div className='flex items-center justify-between'>
                                    <h3 className='text-white font-semibold'>{booking.serviceName}</h3>
                                    <span className={`text-xs font-semibold uppercase tracking-widest ${getStatusStyle(booking)}`}>{getStatusLabel(booking)}</span>
                                </div>

                                <p className='text-sm text-neutral-400'>{booking.date} at {booking.time}</p>
                                <p className='text-sm text-neutral-400'>Barber: {booking.barber}</p>

                                {!isPast(booking) && booking.status !== 'cancelled' && (
                                    <button
                                        onClick={() => cancelBooking(booking)}
                                        className='mt-2 self-start text-xs font-semibold text-[#c65a68] hover:text-white transition-colors'>
                                        Cancel Appointment
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                <Link to='/booking' className='mt-4 inline-block text-center rounded-full bg-white text-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-neutral-200 transition-colors w-fit mx-auto'>
                    Book Another Appointment
                </Link>
            </section>
        </div>
    )
}

export default Profile