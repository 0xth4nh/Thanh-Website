import { profile } from "../data";

export default function Profile() {
  return (
    <section className="profile" aria-labelledby="name">
      <div className="label">ADDRESS</div>
      <h1 id="name" className="name">
        {profile.name[0]}
        <br />
        {profile.name[1]}
      </h1>
      <div className="address">
        <span>{profile.handle}</span>
        <span className="verified">● verified</span>
      </div>
      <p className="tagline">{profile.tagline}</p>
      <dl className="facts">
        {profile.facts.map(([k, v]) => (
          <div key={k} className="fact">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
