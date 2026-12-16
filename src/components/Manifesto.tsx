import type { LocalizedPortfolio } from '../types/portfolio';

// Closing statement before Contact; words rise in one by one when scrolled into view.
export function Manifesto({ labels }: { labels: LocalizedPortfolio['labels'] }) {
  const words = labels.manifestoLead.split(' ');
  return (
    <div className="manifesto px-4 py-28 sm:px-6 lg:px-8">
      <div data-reveal="" className="manifesto-inner mx-auto max-w-5xl text-center">
        <p className="section-eyebrow">{labels.manifestoEyebrow}</p>
        <p className="manifesto-text mt-5">
          {words.map((word, index) => (
            <span key={`${word}-${index}`} className={`manifesto-word ${index >= words.length - 2 ? 'manifesto-word-gold' : ''}`} style={{ ['--n' as string]: index }}>{word} </span>
          ))}
          <span className="manifesto-highlight" style={{ ['--n' as string]: words.length }}>{labels.manifestoHighlight}</span>
        </p>
      </div>
    </div>
  );
}
