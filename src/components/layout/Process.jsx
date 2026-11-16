import ProcessStepCard from "../common/ProcessStepCard";
import "./Process.scss";

const Process = () => {
  const steps = [
    {
      id: "consultation",
      step: "۱",
      title: "ثبت درخواست و مشاوره",
      description:
        "بررسی نیازها، اهداف و تعیین استراتژی اولیه پروژه طی جلسه حضوری یا آنلاین.",
    },
    {
      id: "design",
      step: "۲",
      title: "طراحی رابط کاربری (UI/UX)",
      description:
        "پیاده‌سازی وایرفریم‌ها و طراحی بصری کاملاً اختصاصی و منطبق با سلیقه شما.",
    },
    {
      id: "development",
      step: "۳",
      title: "توسعه و کدنویسی",
      description:
        "تبدیل طرح‌ها به کدهای بهینه، امن و سریع با پشتیبانی کامل از تمام دستگاه‌ها.",
    },
    {
      id: "delivery",
      step: "۴",
      title: "تست، ارزیابی و تحویل",
      description:
        "بازبینی نهایی، رفع ایرادات احتمالی، انتشار سایت و شروع پشتیبانی رسمی.",
    },
  ];

  return (
    <section className="process-section" id="process">
      <div className="process-section__container">
        <div className="process-section__header">
          <span className="process-section__badge-text">مراحل همکاری</span>
          <h2 className="process-section__title">مسیر خلق تا تحویل پروژه</h2>
        </div>

        <div className="process-section__grid">
          {steps.map((item) => (
            <ProcessStepCard
              key={item.id}
              step={item.step}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
