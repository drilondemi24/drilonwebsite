export function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Static Aurora Blobs */}
      <div className="absolute inset-0">
        {/* Blob 1 - Blue/Cyan */}
        <div
          className="absolute top-[10%] left-[15%] w-[600px] h-[600px]"
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/25 via-cyan-500/20 to-blue-600/25 blur-[120px]" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-tl from-cyan-400/15 via-transparent to-blue-500/10 blur-[80px] scale-75" />
        </div>

        {/* Blob 2 - White/Pink */}
        <div
          className="absolute w-[600px] h-[600px]"
          style={{ left: '60%', top: '20%' }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/25 via-fuchsia-500/20 to-pink-500/25 blur-[120px]" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-fuchsia-400/15 via-transparent to-white/10 blur-[90px] scale-[0.6]" />
        </div>

        {/* Blob 3 - Cyan/Blue */}
        <div
          className="absolute bottom-[15%] left-[25%] w-[650px] h-[650px]"
          style={{ transform: 'translate(-50%, 50%)' }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/25 via-blue-500/20 to-indigo-500/25 blur-[120px]" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-bl from-blue-300/15 via-transparent to-cyan-600/10 blur-[70px] scale-[0.7]" />
        </div>

        {/* Blob 4 - White/Blue */}
        <div
          className="absolute bottom-[25%] right-[15%] w-[550px] h-[550px]"
          style={{ transform: 'translate(50%, 50%)' }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/25 via-white/20 to-blue-500/25 blur-[120px]" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/15 via-transparent to-white/10 blur-[85px] scale-[0.65]" />
        </div>

        {/* Blob 5 - Cyan center */}
        <div
          className="absolute top-[50%] left-[50%] w-[500px] h-[500px]"
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-300/20 via-blue-400/15 to-indigo-400/20 blur-[100px]" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-tl from-blue-300/12 via-transparent to-cyan-500/8 blur-[60px] scale-[0.8]" />
        </div>

        {/* Blob 6 - Floating accent */}
        <div
          className="absolute top-[40%] right-[30%] w-[450px] h-[450px]"
          style={{ transform: 'translate(50%, -50%)' }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400/20 via-white/15 to-white/20 blur-[110px]" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/12 via-transparent to-indigo-600/8 blur-[75px] scale-[0.7]" />
        </div>

        {/* Blob 7 - Deep layer */}
        <div
          className="absolute top-[60%] left-[40%] w-[580px] h-[580px]"
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-600/20 via-cyan-600/15 to-indigo-600/20 blur-[130px]" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-bl from-cyan-500/12 via-transparent to-blue-700/8 blur-[95px] scale-[0.6]" />
        </div>
      </div>

      {/* Noise Overlay */}
      <div
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/60 pointer-events-none" />

      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
    </div>
  );
}
