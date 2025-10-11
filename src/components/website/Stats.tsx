export function Stats() {
  const stats = [
    { number: '500+', label: 'Clients Served' },
    { number: '20+', label: 'Programs Available' },
    { number: '95%', label: 'Success Rate' },
  ];

  return (
    <section className="relative bg-[var(--extra-light-purple)] py-16 lg:py-20">
      {/* Wavy divider at top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-full h-16"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 Q300,50 600,50 T1200,0 L1200,120 L0,120 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl lg:text-6xl font-bold text-[var(--primary-purple)] mb-3">
                {stat.number}
              </div>
              <div className="text-lg text-[var(--text-gray)] font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wavy divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg
          className="relative block w-full h-16"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 Q300,50 600,50 T1200,0 L1200,120 L0,120 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
