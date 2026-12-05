const toothPositions = [1, 2, 3, 4, 5, 6, 7, 8];
const fdiNumbers = [
  ...[1, 2].flatMap((quadrant) => toothPositions.map((position) => quadrant * 10 + position)),
  ...[3, 4].flatMap((quadrant) => toothPositions.map((position) => quadrant * 10 + position))
];

export function FdiNumberingGuide() {
  return (
    <section className="fdi-section" aria-labelledby="fdi-title">
      <div className="fdi-copy">
        <p className="eyebrow">PCC · Typhodont teeth</p>
        <h2 id="fdi-title">Know your FDI tooth number.</h2>
        <p>Choose an individual typodont tooth by its FDI number. Every tooth is ₹55.</p>
        <a href="#tooth-products">Shop individual teeth <span aria-hidden="true">↓</span></a>
      </div>
      <div className="fdi-chart" role="img" aria-label={`FDI tooth numbering chart: ${fdiNumbers.join(", ")}`}>
        <p>UPPER ARCH</p>
        <div className="tooth-number-row">
          {[...Array(8)].map((_, index) => <span key={`upper-left-${index}`}>{18 - index}</span>)}
          {[...Array(8)].map((_, index) => <span key={`upper-right-${index}`}>{21 + index}</span>)}
        </div>
        <div className="chart-divider"><span>MAXILLA</span></div>
        <p>LOWER ARCH</p>
        <div className="tooth-number-row">
          {[...Array(8)].map((_, index) => <span key={`lower-left-${index}`}>{48 - index}</span>)}
          {[...Array(8)].map((_, index) => <span key={`lower-right-${index}`}>{31 + index}</span>)}
        </div>
      </div>
    </section>
  );
}
