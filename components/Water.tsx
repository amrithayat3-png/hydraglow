// One global pair of ripples, drawn above the page and fading across every section.
// Both rings come from the same point, move at the same speed, half a cycle apart.
function Rings() {
  return (
    <span className="emit" style={{ left: "10%", top: "82%" }}>
      {[0, 1].map((i) => (
        <span key={i} className="ring" style={{ animationDelay: `${i * 21}s` }} />
      ))}
    </span>
  );
}

export function WaterBackdrop() {
  return (
    <>
      <div className="water" aria-hidden="true"><span className="tint" /></div>
      <div className="ripples" aria-hidden="true"><Rings /></div>
    </>
  );
}

// Kept so existing pages still compile: the global ripples now cover navy sections too.
export function WaterGlow() {
  return null;
}
