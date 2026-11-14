import React, { useState, useEffect, useRef } from "react";
import { toPersianDigits } from "../../utils/numbers";
import "./StatCard.scss";

const StatCard = ({
  icon,
  number,
  prefix = "",
  suffix = "",
  label,
  description,
  duration = 2000,
}) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // تابع Easing ملایم (ease-out expo)
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOut * number));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(number);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, number, duration]);

  return (
    <div
      ref={cardRef}
      className={`stat-card ${isVisible ? "stat-card--visible" : ""}`}
    >
      <div className="stat-card__inner">
        {icon && <div className="stat-card__icon">{icon}</div>}
        <div className="stat-card__value-wrap">
          {prefix && <span className="stat-card__prefix">{prefix}</span>}
          <span className="stat-card__number">{toPersianDigits(count)}</span>
          {suffix && <span className="stat-card__suffix">{suffix}</span>}
        </div>
        <div className="stat-card__label">{label}</div>
        {description && (
          <div className="stat-card__desc">{description}</div>
        )}
      </div>
      <div className="stat-card__glow" />
    </div>
  );
};

export default StatCard;
