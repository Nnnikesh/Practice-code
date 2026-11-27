import { Link } from 'react-router-dom'
import { Parallax } from 'react-scroll-parallax'
// import Marquee from "react-fast-marquee";
import { useEffect } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import Banner from '../../Components/Banner/Banner.jsx'
import './Home.css'

function Home() {
    const { user } = useAuth()
    const marqueeItems = new Array(4).fill('Therapy is expensive. Fresh cuts are non-negotiable.')

    // const img1ref = useRef(null)
    // const img2ref = useRef(null)
    // const img3ref = useRef(null)
    // const img4ref = useRef(null)
    // const img5ref = useRef(null)

    // useEffect = (() => {
    //     const images = [
    //         { ref: img1Ref, speed: 0.25 },
    //         { ref: img2Ref, speed: 0.25 },
    //         { ref: img3Ref, speed: 0.25 },
    //         { ref: img4Ref, speed: 0.25 },
    //     ]

    //     let ticking = false

    //     const handleScroll = () => {
    //         if (ticking) return
    //         ticking = true

    //         requestAnimationFrame(() => {
    //             images.forEach(({ ref, speed }) => {
    //                 if (!ref.current) return

    //                 const rect = ref.current.getBoundingClientRect()
    //                 const offset = (window.innerHeight / 2 - rect.top) * speed
    //                 ref.current.style.transform = `translateY(${offset}px)`
    //             })
    //             ticking = false
    //         })
    //     }

    //     window.addEventListener('scroll', hanfleScroll)

    //     return () => window.removeEventListener('scroll', handlwScroll)
    // }, [])

    return (
        <div className='home-page'>
            <section className='hero'>
                <video
                    className='hero-video'
                    src='/images/barbervdo.mp4'
                    autoPlay
                    muted
                    loop
                    playsInline
                />
                <div className='hero-overlay'></div>
                <div className='hero-content'>
                    <p className='hero-eyebrow'>Fresh Chapter Barbers</p>
                    <h1 className='hero-title'>Look Sharp. Start Fresh.</h1>
                    <p className='hero-subtitle'>
                        {user
                            ? `Welcome back, ${user.name}! Ready for your next appointment?`
                            : 'Classic cuts, hot towel shaves, and grooming essentials - all in one place.'}
                    </p>
                    <Link to='/booking' className='hero-btn'>Book Appointment</Link>
                </div>
            </section>

            <Banner />

            <section className='showcase'>
                {/* <div ref={img1Ref} className='showcase-img-wrap showcase-img-1'>
                    <img src='/images/h1.webp' alt='' className='showcase-img' />
                </div>
                <div ref={img2Ref} className='showcase-img-wrap showcase-img-2'>
                    <img src='/images/h2.webp' alt='' className='showcase-img' />
                </div>
                <div ref={img3Ref} className='showcase-img-wrap showcase-img-3'>
                    <img src='/images/h3.webp' alt='' className='showcase-img' />
                </div>
                <div ref={img4Ref} className='showcase-img-wrap showcase-img-4'>
                    <img src='/images/h4.webp' alt='' className='showcase-img' />
                </div>
                <div ref={img5Ref} className='showcase-img-wrap showcase-img-5'>
                    <img src='/images/h5.webp' alt='' className='showcase-img' />
                </div> */}

                <Parallax speed={-5} className='showcase-img-wrap showcase-img-1'>
                    <img src='/images/h1.webp' alt='' className='showcase-img' />
                </Parallax>
                <Parallax speed={8} className='showcase-img-wrap showcase-img-2'>
                    <img src='/images/h2.webp' alt='' className='showcase-img' />
                </Parallax>
                <Parallax speed={-6} className='showcase-img-wrap showcase-img-3'>
                    <img src='/images/h3.webp' alt='' className='showcase-img' />
                </Parallax>
                <Parallax speed={10} className='showcase-img-wrap showcase-img-4'>
                    <img src='/images/h4.webp' alt='' className='showcase-img' />
                </Parallax>
                <Parallax speed={-7} className='showcase-img-wrap showcase-img-5'>
                    <img src='/images/h5.webp' alt='' className='showcase-img' />
                </Parallax>

                <div className='showcase-content'>
                    <h2 className='showcase-heading'>Find Your Perfect Haircut</h2>
                    <Link to='/services' className='showcase-btn'>Take the Quiz</Link>
                </div>
            </section>

            <section className='marquee'>
                <div className='marquee-track'>
                    <div className='marquee-group'>
                        {marqueeItems.map((text, i) => (
                            <span className='marquee-item' key={i}>
                                <span className='marquee-text'>{text}</span>
                                <span className='marquee-dot'>──</span>
                            </span>
                        ))}
                    </div>

                    <div className='marquee-group'>
                        {marqueeItems.map((text, i) => (
                            <span className='marquee-item' key={i}>
                                <span className='marquee-text'>{text}</span>
                                <span className='marquee-dot'>──</span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <section className='team'>
                <h2 className='team-heading'>Expert Barbers</h2>
                <div className='team-grid'>
                    <div className='team-card'>
                        <h3 className='team-name'>Pemba Tamang</h3>
                        <p className='team-experience'>9 Years Experience</p>
                        <p className='team-bio'>Specialist in fades, tapers, and modern cuts.</p>
                    </div>
                    <div className='team-card'>
                        <h3 className='team-name'>Nawang Tenzing</h3>
                        <p className='team-experience'>12 Years Experience</p>
                        <p className='team-bio'>Master of classic cuts and hot towel shaves.</p>
                    </div>
                    <div className='team-card'>
                        <h3 className='team-name'>Nirdesh Bist</h3>
                        <p className='team-experience'>4 Years Experience</p>
                        <p className='team-bio'>Beard sculpting and precision line-ups.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
