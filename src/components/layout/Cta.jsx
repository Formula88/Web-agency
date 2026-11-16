import { HiArrowLeft } from "react-icons/hi2";
import Button from "../common/Button";
import "./Cta.scss";

const Cta = () => {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="cta-section" id="cta">
      <div className="cta-section__container">
        <div className="cta-section__box">
          <div className="cta-section__ambient">
            <div className="cta-section__glow" />
          </div>

          <div className="cta-section__content">
            <h2 className="cta-section__title">
              آماده‌اید کسب‌وکارتان را وارد دنیای دیجیتال کنید؟
            </h2>
            <p className="cta-section__desc">
              همین امروز با ما تماس بگیرید و قدم اول را برای تحول کسب‌وکار خود بردارید. کارشناسان ما آماده پاسخگویی هستند.
            </p>
            <div className="cta-section__action">
              <Button
                variant="primary"
                size="lg"
                className="cta-section__btn"
                onClick={handleScrollToContact}
              >
                <span>شروع پروژه جدید</span>
                <HiArrowLeft className="cta-section__btn-icon" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
