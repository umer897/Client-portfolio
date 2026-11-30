import { services } from "@/data/siteData";

export default function Services() {
  return (
    <section className="dark2" id="services">
      <div className="wrap">
        <div className="section-heading rv">
          <div>
            <div className="eyebrow">What I edit</div>
            <h2>Services</h2>
          </div>
          <p>Edits for every part of your story.</p>
        </div>
        {services.map((s, i) => (
          <div className="srow rv" key={s.title} style={{ "--d": `${(i + 1) * 70}ms` }}>
            <span className="si">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="price">{s.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
