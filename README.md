# Course Finder ✨

A modern, creative React application for discovering courses with stunning UI and real-time search functionality.

## 🎨 Design Features

- **Animated Gradient Background**: Dynamic, shifting gradient with subtle pattern overlay
- **Glassmorphism UI**: Modern frosted glass effect on all cards and components
- **Smooth Animations**: Fade-in, slide-up, and hover animations throughout
- **Creative Typography**: Custom fonts with gradient text effects
- **Interactive Cards**: Hover effects with scale and shadow transformations
- **Responsive Design**: Seamlessly adapts from desktop to mobile

## ⚡ Features

- **Component-Based Architecture**: Modular, reusable components
- **Real-Time Search**: Filter courses by name or category instantly with smooth pill-shaped search bar
- **Public API Integration**: Displays motivational quotes using the Quotable API
- **Responsive Design**: Optimized for desktop (1600px × 900px) and mobile (414px width)
- **Modern UI**: Creative design with gradients, animations, and glassmorphism

## Project Structure

```
src/
├── components/
│   ├── SearchBar.js       # Search input component
│   ├── CourseList.js      # List container component
│   ├── CourseCard.js      # Individual course card
│   └── QuoteDisplay.js    # API-powered quote display
├── data/
│   └── courses.json       # Static course data
├── App.js                 # Main application component
└── index.js               # Entry point
```

## Installation

```bash
cd course-finder
npm install
```

## Running Locally

```bash
npm start
```

The app will open at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

## Deployment

This application can be deployed to:
- **Netlify**: Drag and drop the `build` folder or connect your GitHub repo
- **Vercel**: Import your GitHub repository for automatic deployment

## Technologies Used

- React 18
- CSS3 (Flexbox & Grid)
- Quotable API for motivational quotes
- Create React App

## Course Data

The application includes 10 sample courses across various categories:
- Web Development
- Programming
- Design
- Computer Science
- Data Science
- Mobile Development
- Database

## License

MIT
