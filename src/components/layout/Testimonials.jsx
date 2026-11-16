import TestimonialCard from "../common/TestimonialCard";
import "./Testimonials.scss";

const Testimonials = () => {
  const testimonials = [
    {
      id: "rad",
      author: "صادق راد",
      role: "مدیر عامل آریا فین‌تک",
      initials: "ص ر",
      quote:
        "همکاری با این تیم یکی از بهترین تجربه‌های کاری ما بود. دقت نظر در جزئیات UI و سرعت فوق‌العاده سایت نهایی فراتر از انتظارات ما بود.",
    },
    {
      id: "zand",
      author: "مینا زند",
      role: "بنیان‌گذار بوتیک لوتوس",
      initials: "م ز",
      quote:
        "طراحی فروشگاه اینترنتی ما با ظاهری بسیار لوکس و مینیمال انجام شد که تاثیر مستقیم و شگفت‌انگیزی روی فروش آنلاین ما گذاشت.",
    },
    {
      id: "sharifi",
      author: "کامران شریفی",
      role: "مدیر مارکتینگ استودیو سازند",
      initials: "ک ش",
      quote:
        "تخصص، تعهد زمانی و پاسخگویی ۲۴ ساعته تیم پشتیبانی باعث شد تا با خیال راحت روی توسعه کسب‌وکارمان تمرکز کنیم.",
    },
  ];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-section__container">
        <div className="testimonials-section__header">
          <span className="testimonials-section__badge-text">
            نظرات مشتریان
          </span>
          <h2 className="testimonials-section__title">
            داستان موفقیت همراهان ما
          </h2>
        </div>

        <div className="testimonials-section__grid">
          {testimonials.map((item) => (
            <TestimonialCard
              key={item.id}
              quote={item.quote}
              author={item.author}
              role={item.role}
              initials={item.initials}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
