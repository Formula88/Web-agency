import { HiArrowUpLeft } from "react-icons/hi2";
import "./PortfolioCard.scss";

const PortfolioCard = ({
  title,
  category,
  image,
  alt = "",
  link = "#",
  className = "",
}) => {
  return (
    <a
      href={link}
      className={`portfolio-card ${className}`}
      aria-label={`مشاهده جزئیات ${title}`}
    >
      <div className="portfolio-card__media">
        <img
          src={image}
          alt={alt || title}
          className="portfolio-card__img"
          loading="lazy"
        />
        <div className="portfolio-card__overlay" />
      </div>

      <div className="portfolio-card__body">
        <div className="portfolio-card__info">
          <span className="portfolio-card__category">{category}</span>
          <h3 className="portfolio-card__title">{title}</h3>
        </div>

        <div className="portfolio-card__btn" aria-hidden="true">
          <HiArrowUpLeft />
        </div>
      </div>
    </a>
  );
};

export default PortfolioCard;
