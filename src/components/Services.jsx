import {
  FaTools,
  FaPlug,
  FaSnowflake,
  FaBroom,
  FaPaintRoller,
  FaFan,
} from 'react-icons/fa';

const services = [
  {
    icon: <FaTools />,
    title: 'Plumbing Service',
    description: 'Leak repair, basin fitting, pipe replacement, bathroom and kitchen plumbing support.',
    price: 'From ৳500',
  },
  {
    icon: <FaPlug />,
    title: 'Electrical Repair',
    description: 'Switch, socket, fan, light, wiring, circuit troubleshooting and installation service.',
    price: 'From ৳450',
  },
  {
    icon: <FaSnowflake />,
    title: 'AC Servicing',
    description: 'AC cleaning, gas check, water leakage repair, cooling issue diagnosis and maintenance.',
    price: 'From ৳900',
  },
  {
    icon: <FaBroom />,
    title: 'Deep Cleaning',
    description: 'Home, kitchen, bathroom, sofa, carpet, balcony and post-renovation cleaning support.',
    price: 'From ৳1,200',
  },
  {
    icon: <FaPaintRoller />,
    title: 'Painting Service',
    description: 'Interior wall painting, touch-up, damp repair support and modern color consultation.',
    price: 'Custom Quote',
  },
  {
    icon: <FaFan />,
    title: 'Appliance Repair',
    description: 'Fridge, washing machine, oven, water purifier and home appliance checking support.',
    price: 'From ৳600',
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Services</span>
          <h2>Everything your home needs, in one place.</h2>
          <p>Choose from popular home services and book a trained technician quickly.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-bottom">
                <span>{service.price}</span>
                <a href="#booking">Book Now</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
