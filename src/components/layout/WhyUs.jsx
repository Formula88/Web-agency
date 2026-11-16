import { HiArrowLeft } from "react-icons/hi2";
import Button from "../common/Button";
import AdvantageCard from "../common/AdvantageCard";
import "./WhyUs.scss";

const WhyUs = () => {
  const advantages = [
    {
      id: "custom-design",
      number: "۱",
      title: "طراحی سفارشی و بدون قالب",
      description:
        "تمامی پروژه‌ها از پایه و متناسب با هویت برند شما طراحی می‌شوند و هیچ‌گونه استفاده از قالب‌های آماده وجود ندارد.",
      isOffset: false,
    },
    {
      id: "performance",
      number: "۲",
      title: "سرعت و بهینه‌سازی فوق‌العاده",
      description:
        "کدنویسی تمیز و استاندارد تضمین‌کننده بالاترین امتیاز در تست‌های عملکرد گوگل و لایت‌هاوس خواهد بود.",
      isOffset: true,
    },
    {
      id: "support",
      number: "۳",
      title: "پشتیبانی و تعهد زمانی",
      description:
        "پایبندی دقیق به جدول زمانی پروژه و ارائه خدمات پشتیبانی فنی مستمر پس از تحویل نهایی.",
      isOffset: false,
    },
    {
      id: "ux",
      number: "۴",
      title: "تجربه کاربری هوشمند (UX)",
      description:
        "تحلیل رفتار مخاطبان شما برای خلق مسیری آسان، لذت‌بخش و هدایت‌کننده به سوی خرید یا تعامل.",
      isOffset: true,
    },
  ];

  return (
    <section className="why-us-section" id="why-us">
      <div className="why-us-section__container">
        <div className="why-us-section__grid-wrapper">
          <div className="why-us-section__intro">
            <span className="why-us-section__badge-text">
              مزیت‌های رقابتی
            </span>
            <h2 className="why-us-section__title">
              چرا ما انتخاب اول کسب‌وکارهای برتر هستیم؟
            </h2>
            <p className="why-us-section__desc">
              ما فراتر از یک آژانس طراحی وب عمل می‌کنیم؛ ما شریک تجاری شما در مسیر رشد دیجیتال هستیم و به تمام جزئیات اهمیت می‌دهیم.
            </p>
            <div className="why-us-section__action">
              <Button
                variant="primary"
                size="lg"
                className="why-us-section__btn"
              >
                <span>شروع همکاری</span>
                <HiArrowLeft className="why-us-section__btn-icon" />
              </Button>
            </div>
          </div>

          <div className="why-us-section__cards">
            {advantages.map((item) => (
              <AdvantageCard
                key={item.id}
                number={item.number}
                title={item.title}
                description={item.description}
                isOffset={item.isOffset}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
