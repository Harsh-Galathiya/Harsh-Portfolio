import './Marquee.css';

export default function Marquee() {
  const marqueeItems = [
    'React Native', 'Flutter', 'Firebase', 'Node.js', 'TypeScript', 
    'AWS · GCP', 'iOS · Android', 'UI/UX Design', 'Expo · EAS'
  ];

  // Repeat twice for seamless infinite scrolling
  const repeatedItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee-wrap">
      <div className="marquee-inner">
        {repeatedItems.map((item, idx) => (
          <div key={idx} className="marquee-item">
            <span className="m-dot"></span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
