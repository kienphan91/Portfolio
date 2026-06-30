const PROJECTS = [
  { title: "E-Commerce App", category: "React" },
  { title: "Portfolio Website", category: "Web Design" },
  { title: "Dashboard UI", category: "UI/UX" },
  { title: "Blog Platform", category: "Full Stack" },
  { title: "Landing Page", category: "Marketing" },
  { title: "Mobile App UI", category: "Design" },
  { title: "API Integration", category: "Backend" },
  { title: "Admin Panel", category: "React" },
];

const PortfolioItem = ({ title, category, index }) => (
  <div
    className="group relative rounded-2xl overflow-hidden shadow-card cursor-pointer
      hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
    style={{ animationDelay: `${index * 80}ms` }}
  >
    <div className="aspect-[4/3] bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 relative overflow-hidden">
      <img
        src="../../img/item.png"
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        onError={(e) => { e.target.style.display = "none"; }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-violet-600/20" />
    </div>

    <div className="absolute inset-0 bg-brand-900/80 opacity-0 group-hover:opacity-100
      transition-opacity duration-300 flex flex-col items-center justify-center gap-2 p-4">
      <span className="text-brand-200 text-xs font-semibold uppercase tracking-wider">{category}</span>
      <h3 className="text-white font-bold text-lg text-center">{title}</h3>
      <span className="mt-2 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center
        group-hover:bg-white/30 transition-colors">
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </span>
    </div>
  </div>
);

const Portfolio = () => (
  <section id="portfolio" className="py-20 md:py-28 bg-white dark:bg-slate-900">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="flex flex-col items-center gap-4 mb-14 text-center">
        <p className="section-label">Portfolio</p>
        <h2 className="section-title">Dự án & Công việc</h2>
        <p className="section-desc">
          Một số dự án tiêu biểu mà tôi đã tham gia phát triển, từ giao diện người dùng
          đến ứng dụng web hoàn chỉnh.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PROJECTS.map((project, index) => (
          <PortfolioItem key={project.title} {...project} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
