import './AdvantageCard.scss';

const AdvantageCard = ({ number, title, description, isOffset = false, className = '' }) => {
  return (
    <div className={`advantage-card ${isOffset ? 'advantage-card--offset' : ''} ${className}`}>
      <span className="advantage-card__number">{number}</span>
      <div className="advantage-card__content">
        <h3 className="advantage-card__title">{title}</h3>
        <p className="advantage-card__desc">{description}</p>
      </div>
    </div>
  );
};

export default AdvantageCard;
