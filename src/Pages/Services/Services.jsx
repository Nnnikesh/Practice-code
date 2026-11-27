import { Link } from 'react-router-dom'
import './Services.css'

const services = [
    { name: 'Classic Haircut', duration: '45 min', price: 'Rs.700', description: 'Precision cut tailored to your style.' },
    { name: 'Beard Trim', duration: '20 min', price: 'Rs.300', description: 'Shape and line-up for a clean finish.' },
    { name: 'Hot Towel Shave', duration: '40 min', price: 'Rs.600', description: 'Traditional straight-razor shave experience.' },
    { name: 'Fade & Design', duration: '1 hour', price: 'Rs.850', description: 'Modern fades with custom line art.' },
    { name: 'Haircut + Beard Combo', duration: '50 min', price: 'Rs.1350', description: 'Full grooming package, cut and beard together.' },
    { name: 'Kids Haircut', duration: '25 min', price: 'Rs.350', description: 'Gentle cuts for our younger clients.' },
]

function Services() {
    return (
        <div className='services-page'>
            <section className='services-hero'>
                <p className='services-eyebrow'>Fresh Chapter babers</p>
                <h1 className='services-title'>Our Services</h1>
                <p className='services-subtitle'>Pick a service and book your next appointment in seconds.</p>
            </section>

            <section className='services-list'>{services.map((service) => (
                <div className='service-card'>
                    <div className='service-card-header'>
                        <h3 className='service-name'>{service.name}</h3>
                        <span className='service-price'>{service.price}</span>
                    </div>

                    <p className='service-duration'>{service.duration}</p>
                    <p className='service-description'>{service.description}</p>
                    <Link to='/booking' state={{ serviceName: service.name, servicePrice: service.price }} className='service-btn'>Book Now</Link>

                </div>
            ))}
            </section>
        </div>
    )
}

export default Services
