import React from 'react';
import './CourseCard.css';

const CourseCard = ({ course }) => {
  return (
    <a 
      href={course.link} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="course-card"
      style={{ '--card-color': course.color }}
    >
      <div className="course-icon">{course.icon}</div>
      <h3 className="course-name">{course.name}</h3>
      <p className="course-category">{course.category}</p>
      <div className="course-arrow">→</div>
    </a>
  );
};

export default CourseCard;
