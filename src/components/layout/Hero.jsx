import React from "react";
import { HiCodeBracket, HiPaintBrush, HiSparkles } from "react-icons/hi2";
import { BsArrowLeft } from "react-icons/bs";
import Button from "../common/Button";
import Badge from "../common/Badge";
import "./Hero.scss";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-section__ambient">
        <div className="hero-section__glow hero-section__glow--primary" />
        <div className="hero-section__glow hero-section__glow--secondary" />
        <div className="hero-section__grid-overlay" />
      </div>

      <div className="hero-section__container">
        <div className="hero-section__content">
          <Badge icon={<HiSparkles />} className="hero-section__badge">
            آژانس پیشرو در مهندسی وب
          </Badge>

          <h1 className="hero-section__title">
            ایده شما، شروع یک
            <span className="hero-section__title--highlight">
              تجربه دیجیتال
            </span>{" "}
            متفاوت
          </h1>

          <p className="hero-section__description">
            ما با تلفیق هنر مینیمالیسم و فناوری‌های نوین، محصولات وب
            منحصربه‌فردی خلق می‌کنیم که برند شما را در بالاترین سطح متمایز
            می‌سازند.
          </p>

          <div className="hero-section__actions">
            <Button
              variant="primary"
              size="lg"
              className="hero-section__btn-primary"
            >
              مشاهده نمونه‌کارها
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="hero-section__btn-secondary"
            >
              مشاوره رایگان
            </Button>
          </div>
        </div>

        <div className="hero-section__visual">
          <div className="hero-section__card-container">
            <div className="hero-section__card-bg" />

            <div className="hero-section__cards-grid">
              <div className="hero-card hero-card--code">
                <div className="hero-card__icon-wrap">
                  <HiCodeBracket className="hero-card__icon" />
                </div>
                <div className="hero-card__info">
                  <div className="hero-card__number">۱۰۰٪</div>
                  <div className="hero-card__label">کدنویسی اختصاصی</div>
                </div>
              </div>

              <div className="hero-card hero-card--design">
                <div className="hero-card__icon-wrap">
                  <HiPaintBrush className="hero-card__icon" />
                </div>
                <div className="hero-card__info">
                  <div className="hero-card__number">طراحی</div>
                  <div className="hero-card__label">محور و مدرن</div>
                </div>
              </div>
            </div>

            <div className="hero-section__floating-pill">
              <span className="hero-section__pulsing-dot" />
              <span>آماده دریافت پروژه‌های جدید</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
