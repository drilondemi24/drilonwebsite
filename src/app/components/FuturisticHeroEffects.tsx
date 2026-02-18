export function FuturisticHeroEffects() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {/* Holographic Corner Brackets */}
      <div className="absolute inset-0">
        {/* Top Left */}
        <div className="absolute top-20 left-20 opacity-40">
          <div className="w-16 h-16 border-l-2 border-t-2 border-cyan-400/50 rounded-tl-lg" />
        </div>
        {/* Top Right */}
        <div className="absolute top-20 right-20 opacity-40">
          <div className="w-16 h-16 border-r-2 border-t-2 border-blue-400/50 rounded-tr-lg" />
        </div>
        {/* Bottom Left */}
        <div className="absolute bottom-20 left-20 opacity-40">
          <div className="w-16 h-16 border-l-2 border-b-2 border-purple-400/50 rounded-bl-lg" />
        </div>
        {/* Bottom Right */}
        <div className="absolute bottom-20 right-20 opacity-40">
          <div className="w-16 h-16 border-r-2 border-b-2 border-pink-400/50 rounded-br-lg" />
        </div>
      </div>

      {/* Static Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
        <div className="absolute inset-0 border border-cyan-400/10 rounded-full" />
        <div className="absolute inset-8 border border-blue-400/10 rounded-full" />
        <div className="absolute inset-16 border border-purple-400/10 rounded-full" />
      </div>

      {/* Static Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-cyan-500/20 blur-3xl opacity-30" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl opacity-30" />

      {/* Hexagonal Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%2306b6d4' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Static Circuit Lines */}
      
    </div>
  );
}
