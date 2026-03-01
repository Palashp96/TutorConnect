const stats = [
  { value: "50,000+", label: "Verified Tutors" },
  { value: "2.5L+", label: "Students Enrolled" },
  { value: "500+", label: "Subjects Covered" },
  { value: "4.8★", label: "Avg. Rating" },
];

export default function StatsBar() {
  return (
    <div className="bg-hero-gradient py-10">
      <div className="section-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="font-display text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm" style={{ color: "hsl(210 60% 80%)" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
