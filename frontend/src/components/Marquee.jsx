const words = [
  "Developer",
  "Web Designer",
  "Minecraft Plugins",
  "JSON UI",
  "TouchDesigner",
  "Mediapipe",
  "UI / UX",
  "Documentary Edit",
];

export default function Marquee() {
  const loop = [...words, ...words];
  return (
    <div className="marquee" data-testid="editorial-marquee">
      <div className="marquee-track">
        {loop.map((w, i) => (
          <span key={i} className="flex items-center gap-14">
            <span className="text-white text-[8vw] md:text-[5.5vw] leading-none tracking-tight">
              {w}
            </span>
            <span className="text-white/40 text-[8vw] md:text-[5.5vw] leading-none">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
