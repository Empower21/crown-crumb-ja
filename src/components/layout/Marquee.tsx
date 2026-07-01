import Image from 'next/image';

/* Repeating "CROWN CRUMB" wordmark, separated by the crowned-bear face
   instead of dots. ITEMS is rendered twice inside a single animated
   track so the translateX(-50%) keyframe loops seamlessly. */
const ITEMS = [
  'Crown Crumb',
  'Islandwide Delivery',
  'Crown Crumb',
  'Prices in JMD',
  'Crown Crumb',
  'Order pon WhatsApp',
  'Crown Crumb',
  'Likkle but Tallawah',
];

function BearDot() {
  return (
    <Image
      src="/bear-face.png"
      alt=""
      width={26}
      height={26}
      className="rounded-full border-2 border-cc-lime/70 mx-3 inline-block align-middle"
    />
  );
}

export function Marquee() {
  // two passes of the list → seamless -50% scroll
  const sequence = [...ITEMS, ...ITEMS];
  return (
    <div className="cc-marquee" role="presentation">
      <div className="cc-marquee-track" aria-hidden>
        {sequence.map((text, i) => (
          <span key={i} className="inline-flex items-center">
            <span>{text}</span>
            <BearDot />
          </span>
        ))}
      </div>
    </div>
  );
}
