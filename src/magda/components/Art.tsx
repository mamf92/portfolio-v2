/** A race bib held on by four safety pins. */
export function RaceBib({
  top,
  number,
  bottom,
}: {
  top: string;
  number: string;
  bottom: string;
}) {
  return (
    <div className="m30-bib">
      <p className="m30-bib-band">{top}</p>
      <p className="m30-bib-number">{number}</p>
      <p className="pb-4 text-base font-bold">{bottom}</p>
    </div>
  );
}
