import { FaQuoteRight } from "react-icons/fa6";
import "./TestimonialCard.scss";

const TestimonialCard = ({
  quote,
  author,
  role,
  initials,
  className = "",
}) => {
  return (
    <div className={`testimonial-card ${className}`}>
      <div className="testimonial-card__quote-wrap">
        <FaQuoteRight className="testimonial-card__quote-icon" />
        <p className="testimonial-card__quote">«{quote}»</p>
      </div>

      <div className="testimonial-card__author-info">
        <div className="testimonial-card__avatar">
          {initials}
        </div>
        <div className="testimonial-card__meta">
          <div className="testimonial-card__name">{author}</div>
          <div className="testimonial-card__role">{role}</div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
