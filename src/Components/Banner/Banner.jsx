import { Link } from 'react-router-dom'
import './Banner.css'

const tiles = [
    { number: '01', title: 'Hair Products', link: '/shop', image: '/images/barber1.jpg' },
    { number: '02', title: 'Services', link: '/services', image: '/images/barber4.jpg' },
    { number: '03', title: 'Clothes', link: '/shop', image: '/images/Shirt.jpg' },
]

function Banner() {
    return (
        <section className='banner-section'>
            <h2 className='banner-heading'>Explore Fresh Chapter</h2>

            <div className='banner'>
                {tiles.map((tile) => (
                    <Link
                        to={tile.link}
                        className='banner-tile'
                        key={tile.title}
                        style={tile.image ? { backgroundImage: `url(${tile.image})` } : undefined}
                    >
                        <div className='banner-tile-info'>
                            <span className='banner-tile-number'>{tile.number}</span>
                            <h3 className='banner-tile-title'>{tile.title}</h3>
                        </div>
                        {/* <span className='banner-tile-cta'>{tile.cta}</span> */}
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default Banner
