const SERVICES = [
  {
    icon: "💻",
    title: "Web Development",
    description: "Xây dựng website responsive, hiệu năng cao với React và các công nghệ hiện đại.",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description: "Thiết kế giao diện đẹp mắt, trực quan và tối ưu trải nghiệm người dùng.",
  },
  {
    icon: "📱",
    title: "Responsive Design",
    description: "Đảm bảo website hoạt động mượt mà trên mọi thiết bị từ mobile đến desktop.",
  },
  {
    icon: "⚡",
    title: "Performance",
    description: "Tối ưu tốc độ tải trang và hiệu suất ứng dụng web.",
  },
  {
    icon: "🔧",
    title: "Maintenance",
    description: "Bảo trì, cập nhật và hỗ trợ kỹ thuật liên tục cho dự án.",
  },
  {
    icon: "🚀",
    title: "Deployment",
    description: "Triển khai ứng dụng lên các nền tảng cloud một cách an toàn.",
  },
];

const ServicesItem = ({ icon, title, description }) => (
  <div className="card p-6 flex flex-col gap-4 group">
    <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="font-bold text-lg text-slate-900 dark:text-white">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed flex-1">{description}</p>
    <a
      href="#contact"
      className="inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 font-semibold text-sm
        hover:gap-2 transition-all duration-200"
    >
      Tìm hiểu thêm
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </a>
  </div>
);

const Services = () => (
  <section id="services" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-800/50">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="flex flex-col items-center gap-4 mb-14 text-center">
        <p className="section-label">Dịch vụ</p>
        <h2 className="section-title">Tôi có thể giúp gì?</h2>
        <p className="section-desc">
          Cung cấp các giải pháp phát triển web toàn diện, từ thiết kế giao diện
          đến triển khai và bảo trì sản phẩm.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <ServicesItem key={service.title} {...service} />
        ))}
      </div>
    </div>
  </section>
);

export default Services;
