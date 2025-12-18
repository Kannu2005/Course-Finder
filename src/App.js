import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import CourseList from './components/CourseList';
import QuoteDisplay from './components/QuoteDisplay';
import coursesData from './data/courses.json';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = coursesData.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">Course Finder</h1>
          <p className="app-subtitle">Discover your next learning adventure</p>
        </header>

        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        <CourseList courses={filteredCourses} />

        <QuoteDisplay />
      </div>
    </div>
  );
}

export default App;
