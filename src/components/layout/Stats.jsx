import React from "react";
import {
  HiOutlineBriefcase,
  HiOutlineFaceSmile,
  HiOutlineTrophy,
  HiOutlineClock,
} from "react-icons/hi2";
import StatCard from "../common/StatCard";
import "./Stats.scss";

const Stats = () => {
  const statsData = [
    {
      id: "projects",
      number: 150,
      prefix: "+",
      label: "پروژه موفق",
      description: "تحویل موفق در موعد مقرر",
      icon: <HiOutlineBriefcase />,
    },
    {
      id: "satisfaction",
      number: 98,
      prefix: "+",
      suffix: "٪",
      label: "رضایت مشتریان",
      description: "بر اساس نظرسنجی نهایی",
      icon: <HiOutlineFaceSmile />,
    },
    {
      id: "experience",
      number: 10,
      label: "سال تجربه تخصصی",
      description: "تمرکز بر مهندسی وب مدرن",
      icon: <HiOutlineTrophy />,
    },
    {
      id: "support",
      number: 24,
      suffix: "/۷",
      label: "پشتیبانی و نگهداری",
      description: "پایش فعال و مداوم سیستم‌ها",
      icon: <HiOutlineClock />,
    },
  ];

  return (
    <section className="stats-section">
      <div className="stats-section__container">
        <div className="stats-section__grid">
          {statsData.map((stat, idx) => (
            <StatCard
              key={stat.id}
              number={stat.number}
              prefix={stat.prefix}
              suffix={stat.suffix}
              label={stat.label}
              description={stat.description}
              icon={stat.icon}
              duration={1800 + idx * 200}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
