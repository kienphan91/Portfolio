import { useEffect, useState } from "react";

const ROLES = ["Developer", "Designer", "Author"];
const TYPING_SPEED = 100;
const DELETING_SPEED = 60;
const PAUSE_DURATION = 2000;

const useTypewriter = (words) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));
        if (text === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? DELETING_SPEED : TYPING_SPEED);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words]);

  return text;
};

const Banner = () => {
  const typedRole = useTypewriter(ROLES);
  const [imageError, setImageError] = useState(false);

  return (
    <section className="container mx-auto px-4 sm:px-6 pt-28 pb-16 lg:pt-32 lg:pb-0 relative min-h-[75vh] lg:min-h-[calc(100vh-80px)] flex items-center">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
        {/* Text content */}
        <div className="order-2 lg:order-1 space-y-6 animate-slide-up">
          <p className="section-label">Xin chào, tôi là</p>
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-tight">
            <span className="text-slate-700 dark:text-slate-200">Fresher </span>
            <span className="text-gradient">{typedRole}</span>
            <span className="inline-block w-[3px] h-[1em] bg-brand-500 ml-1 animate-pulse align-middle" />
          </h1>

          <div className="lg:hidden card p-6 space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Hi, I'm Kien</h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Tìm kiếm công việc lâu dài với mức lương phù hợp. Mong muốn được đóng góp
              một phần vào sự phát triển của Công ty.
            </p>
            <a href="#contact" className="btn-primary">
              Liên hệ ngay
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Image + card */}
        <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-72 h-72 sm:w-96 sm:h-96 bg-brand-600/10 dark:bg-brand-500/10 rounded-full blur-2xl" />
          </div>

          <div className="relative">
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-gradient-to-br from-brand-500 to-violet-600 rounded-3xl -z-10 opacity-20" />
            {imageError ? (
              <div className="relative w-64 sm:w-80 lg:w-[22rem] h-80 sm:h-96 rounded-3xl shadow-card
                bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center animate-float">
                <span className="text-6xl font-bold text-white/80">KP</span>
              </div>
            ) : (
              <img
                loading="lazy"
                src="../../img/kien.png"
                alt="Ảnh chân dung Kien"
                className="relative w-64 sm:w-80 lg:w-[22rem] h-80 sm:h-96 object-cover rounded-3xl shadow-card animate-float"
                onError={() => setImageError(true)}
              />
            )}
          </div>

          <div className="hidden lg:flex flex-col gap-5 card absolute top-1/2 -translate-y-1/2 -left-8 xl:-left-16 p-8 w-72 xl:w-80">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Hi, I'm Kien</h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
              Tìm kiếm công việc lâu dài với mức lương phù hợp. Mong muốn được đóng góp
              một phần vào sự phát triển của Công ty.
            </p>
            <a href="#contact" className="btn-primary text-sm">
              Liên hệ ngay
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
