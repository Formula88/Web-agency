import { useState } from "react";
import PortfolioCard from "../common/PortfolioCard";
import "./Portfolio.scss";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filterTabs = [
    { id: "all", label: "همه" },
    { id: "corporate", label: "شرکتی" },
    { id: "store", label: "فروشگاهی" },
  ];

  const projects = [
    {
      id: "aria-fintech",
      title: "آریا فین‌تک",
      category: "پلتفرم مالی و سرمایه‌گذاری",
      type: "corporate",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      alt: "رابط کاربری پلتفرم مالی آریا فین‌تک با طراحی تیره و مینیمال",
    },
    {
      id: "lotus-boutique",
      title: "بوتیک لوتوس",
      category: "فروشگاه مد و پوشاک",
      type: "store",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      alt: "وب‌سایت فروشگاه آنلاین لوکس بوتیک لوتوس",
    },
    {
      id: "sazand-architecture",
      title: "استودیو معماری سازند",
      category: "استودیو معماری",
      type: "corporate",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      alt: "پورتفلیو استودیو معماری سازند با تصاویر گسترده و گرید منظم",
    },
    {
      id: "datis-analytics",
      title: "تحلیلگران داده داتیس",
      category: "داشبورد هوش تجاری",
      type: "corporate",
      image:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
      alt: "داشبورد تحلیلی و بصری‌سازی داده‌های داتیس",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((item) => item.type === activeFilter);

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-section__container">
        <div className="portfolio-section__header">
          <div className="portfolio-section__heading-wrap">
            <span className="portfolio-section__badge-text">
              نمونه‌کارها
            </span>
            <h2 className="portfolio-section__title">
              آخرین آثار برجسته ما
            </h2>
          </div>

          <div className="portfolio-section__filters">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`portfolio-section__filter-btn ${
                  activeFilter === tab.id
                    ? "portfolio-section__filter-btn--active"
                    : ""
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-section__grid">
          {filteredProjects.map((project) => (
            <PortfolioCard
              key={project.id}
              title={project.title}
              category={project.category}
              image={project.image}
              alt={project.alt}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
