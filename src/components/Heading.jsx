export default function Heading({ number, children, caption }) {
  return (
    <div className="heading" data-reveal>
      <h2>
        {children}
        <sup className="mono">{number}</sup>
      </h2>
      {caption && <p>{caption}</p>}
    </div>
  );
}
