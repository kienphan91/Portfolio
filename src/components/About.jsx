const SKILLS = [
  { name: "HTML & CSS", level: 85 },
  { name: "Javascript", level: 80 },
  { name: "React", level: 85 },
];

const SkillBar = ({ name, level }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{name}</span>
      <span className="text-sm font-medium text-brand-600 dark:text-brand-400">{level}%</span>
    </div>
    <div className="w-full bg-slate-100 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-brand-500 to-violet-500 rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
);

import { useState } from "react";

const About = () => {
  const [imageError, setImageError] = useState(false);

  return (
  <section id="about" className="py-20 md:py-28 bg-white dark:bg-slate-900">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="flex flex-col-reverse lg:flex-row gap-16 items-center">
        <div className="relative flex-shrink-0">
          <div className="absolute -top-4 -left-4 w-full h-full border-2 border-brand-200 dark:border-brand-800 rounded-3xl" />
          <div className={`relative w-64 sm:w-80 h-64 sm:h-80 rounded-3xl overflow-hidden shadow-card
            ${imageError ? "bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center" : ""}`}>
            {imageError ? (
              <span className="text-5xl font-bold text-white/80">KP</span>
            ) : (
              <img
                src="../../img/portrait.png"
                alt="Ảnh giới thiệu"
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            )}
          </div>
        </div>

        <div className="flex-1 space-y-6">
          <div className="space-y-3">
            <p className="section-label">Giới thiệu</p>
            <h2 className="section-title">
              Better Developer,
              <br />
              <span className="text-gradient">Better Experience</span>
            </h2>
          </div>

          <p className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
            Tôi là lập trình viên trẻ đam mê xây dựng giao diện web hiện đại, thân thiện
            với người dùng. Luôn học hỏi và cải thiện kỹ năng để mang lại trải nghiệm tốt nhất.
          </p>

          <div className="space-y-4 pt-2">
            {SKILLS.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </div>

          <a href="#contact" className="btn-primary inline-flex mt-4">
            Tải CV
          </a>
        </div>
      </div>
    </div>
  </section>
  );
};

export default About;
