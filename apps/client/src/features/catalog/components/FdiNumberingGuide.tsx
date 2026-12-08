import { ArrowDown } from "lucide-react";

const upperArch = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const lowerArch = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

function ArchRow({ numbers }: { numbers: number[] }) {
  return (
    <div className="tooth-number-row">
      {numbers.map((number, index) => (
        <span key={number} className={index === 7 ? "arch-midline" : undefined}>{number}</span>
      ))}
    </div>
  );
}

export function FdiNumberingGuide() {
  return (
    <section className="fdi-section" aria-labelledby="fdi-title">
      <div className="fdi-copy">
        <p className="kicker">PCC · typodont teeth</p>
        <h2 id="fdi-title">Know your FDI number</h2>
        <p>Choose an individual typodont tooth by its FDI number. Every tooth is ₹55.</p>
        <a href="#tooth-products">
          Shop individual teeth <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
      <div className="fdi-chart" role="img" aria-label={`FDI tooth numbering chart, upper arch ${upperArch.join(", ")}, lower arch ${lowerArch.join(", ")}`}>
        <div className="fdi-arch">
          <span className="fdi-arch-label">Upper arch</span>
          <ArchRow numbers={upperArch} />
        </div>
        <div className="fdi-divider" aria-hidden="true" />
        <div className="fdi-arch">
          <span className="fdi-arch-label">Lower arch</span>
          <ArchRow numbers={lowerArch} />
        </div>
      </div>
    </section>
  );
}
