# Deployment Guide

## Quick Start

### Run Locally
```bash
cd course-finder
npm start
```
Opens at `http://localhost:3000`

## Deploy to Vercel

1. Push code to GitHub (same as above)
2. Go to [Vercel](https://vercel.com)
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Vercel auto-detects Create React App settings
6. Click "Deploy"

## Environment Variables
No environment variables needed - the app uses a public API.

## Post-Deployment Checklist
- ✓ Test search functionality
- ✓ Verify quote API loads
- ✓ Check responsive design on mobile
- ✓ Test all course cards display correctly
