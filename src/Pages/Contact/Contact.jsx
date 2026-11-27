import { useState } from 'react'

function Contact() {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [sent, setSent] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSent(true)
        setName('')
        setEmail('')
        setMessage('')
    }

    return (
        <div className='-mt-20 min-h-screen bg-neutral-900 px-4 py-24'>
            <section className='flex flex-col items-center text-center gap-2 mb-12'>
                <p className='text-sm font-medium text-[#c65a68] uppsercase tracking-widest'>Fresh Chapter Barbers</p>
                <h1 className="text-5xl font-bold text-white tracking-wide font-['Bebas_Neue']">Get In Touch</h1>
                <p className='text-sm text-neutral-400 max-w-md'>Questions, feedback or a special request? Send us a message and we'll get back to you.</p>
            </section>

            <div className='max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8'>
                <div className='bg-neutral-800 border border-neutral-700 rounded-md p-8 flex flex-col gap-6'>
                    <div>
                        <h2 className='text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1'>Visit Us</h2>
                        <p className='text-sm text-neutral-400'>Thamel Kathmandu</p>
                    </div>

                    <div>
                        <h2 className='text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1'>Hours</h2>
                        <p className='text-sm text-neutral-400'>Mon - Sat: 10AM -7PM</p>
                        <p className='text-sm text-neutral-400'>Sunday: Closed</p>
                    </div>

                    <div>
                        <h2 className='text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1'>Phone</h2>
                        <p className='text-sm text-neutral-400'>9850002833</p>
                    </div>

                    <div>
                        <h2 className='text-xs font-semibold text-neutral-300 uppercase tracking-widest mb-1'>Email</h2>
                        <p className='text-sm text-neutral-400'>hello@freshchapterbarbers.com</p>
                    </div>
                </div>

                <div className='bg-neutral-800 border border-neutral-700 rounded-md p-8'>
                    {sent ? (
                        <div className='h-full flex flex-col items-center justify-center text-center gap-3'>
                            <h3 className='text-xl font-bold text-white'>Message sent!</h3>
                            <p className='text-sm text-neutral-400'>Thanks for reaching out, we'll get back to you soon.</p>
                            <button
                                onClick={() => setSent(false)}
                                className='mt-2 inline-block rounded-full bg-white text-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-neutral-200 transition-colors'>Send Another Message</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}
                            className='flex flex-col gap-4'>
                            <div className='flex flex-col gap-1'>
                                <label className='text-xs font-semiboldtext-neutral-300 uppercase tracking-widest'>Name</label>
                                <input
                                    type='text'
                                    value={name}
                                    onChange={(e) =>
                                        setName(e.target.value)}

                                    className='w-full rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-[#7a1220]'
                                    required />
                            </div>

                            <div>
                                <label className='text-xs font-semiboldtext-neutral-300 uppercase tracking-widest'>Email</label>
                                <input
                                    type='email'
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)}

                                    className='w-full rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-[#7a1220]'
                                    required />
                            </div>

                            <div>
                                <label className='text-xs font-semiboldtext-neutral-300 uppercase tracking-widest'>Email</label>
                                <textarea
                                    value={message}
                                    onChange={(e) =>
                                        setMessage(e.target.value)}
                                    rows={5}
                                    className='w-full rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-[#7a1220] resize-none'
                                    required >
                                </textarea>
                            </div>

                            <button
                                type='submit'
                                className='mt-2 inline-blocktext-center rounded-full bg-white text-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-neutral-200 transition-colors'>Send Message</button>
                        </form>
                    )}
                </div>
            </div>
        </div >
    )
}

export default Contact
