import {
  HiOutlineBuildingOffice2,
  HiOutlineShoppingCart,
  HiOutlineUser,
  HiOutlineSquare3Stack3D,
  HiOutlineCommandLine,
  HiOutlineLifebuoy,
} from "react-icons/hi2";
import ServiceCard from "../common/ServiceCard";
import "./Services.scss";

const Services = () => {
  const servicesData = [
    {
      id: "corporate",
      title: "طراحی سایت شرکتی",
      description:
        "معرفی حرفه‌ای برند و خدمات شما با ساختاری استاندارد، ریسپانسیو و بهینه‌سازی شده برای موتورهای جستجو.",
      icon: <HiOutlineBuildingOffice2 />,
    },
    {
      id: "ecommerce",
      title: "فروشگاه اینترنتی",
      description:
        "پلتفرم‌های تجارت الکترونیک قدرتمند، امن و با تجربه کاربری روان برای افزایش نرخ تبدیل فروش.",
      icon: <HiOutlineShoppingCart />,
    },
    {
      id: "portfolio",
      title: "سایت شخصی و پورتفلیو",
      description:
        "نمایش آثار و رزومه هنرمندان، اساتید و متخصصان با ظاهری کاملاً منحصربه‌فرد و لوکس.",
      icon: <HiOutlineUser />,
    },
    {
      id: "custom",
      title: "پروژه‌های اختصاصی",
      description:
        "توسعه اپلیکیشن‌های تحت وب پیچیده متناسب با منطق بیزینس شما با بالاترین استانداردهای معماری.",
      icon: <HiOutlineSquare3Stack3D />,
    },
    {
      id: "development",
      title: "فرانت‌اند و بک‌اند",
      description:
        "استفاده از مدرن‌ترین استک‌های تکنولوژی مانند React، Next.js، Node.js و پایگاه‌داده‌های مقیاس‌پذیر.",
      icon: <HiOutlineCommandLine />,
    },
    {
      id: "support",
      title: "پشتیبانی و نگهداری",
      description:
        "پایش مداوم امنیت، سرعت، رفع اشکال و به‌روزرسانی مستمر سیستم‌ها برای پایداری ۱۰۰ درصدی.",
      icon: <HiOutlineLifebuoy />,
    },
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-section__container">
        <div className="services-section__header">
          <div className="services-section__heading-wrap">
            <span className="services-section__badge-text">
              خدمات تخصصی ما
            </span>
            <h2 className="services-section__title">
              راهکارهای جامع دیجیتال
            </h2>
          </div>
          <p className="services-section__subtitle">
            ما تمام نیازهای وب شما را از ایده تا اجرا و توسعه پایدار پوشش می‌دهیم.
          </p>
        </div>

        <div className="services-section__grid">
          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
