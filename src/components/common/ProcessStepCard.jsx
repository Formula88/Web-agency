import "./ProcessStepCard.scss";

const ProcessStepCard = ({ step, title, description, className = "" }) => {
  return (
    <div className={`process-step-card ${className}`}>
      <div className="process-step-card__step">{step}</div>
      <h3 className="process-step-card__title">{title}</h3>
      <p className="process-step-card__desc">{description}</p>
    </div>
  );
};

export default ProcessStepCard;
