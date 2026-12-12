import React from "react";
import Marquee from "react-fast-marquee";

const CLIENT_LOGOS = [
  { id: 1, name: "Laasya", src: "/clients/laasya.jpg" },
  { id: 2, name: "Aaroohee Healthcare", src: "/clients/aaroohee-healthcare.png" },
  { id: 3, name: "Doyen", src: "/clients/doyen-logo.png" },
  { id: 4, name: "AM", src: "/clients/am.png" },
  { id: 5, name: "TEK", src: "/clients/tek.png" },
  { id: 6, name: "Quiklee", src: "/clients/quiklee.png" },
  { id: 7, name: "Reginald Men", src: "/clients/reginald-men.png" },
  { id: 8, name: "Av Agust", src: "/clients/av.jpg" },
];

const ClientLogos = () => {
  return (
    <section className="client-logos-section">
      <div className="container text-center mb-4">
        <span className="client-logos-badge">Trusted Partners</span>
        <h2 className="client-logos-heading">Our Clients</h2>
      </div>

      <Marquee
        speed={45}
        pauseOnHover={true}
        gradient={true}
        gradientColor="#ffffff"
        gradientWidth={80}
      >
        {CLIENT_LOGOS.map((client) => (
          <div key={client.id} className="client-logo-item">
            <img
              src={client.src}
              alt={client.name}
              className="client-logo-img"
              loading="lazy"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};

export default ClientLogos;