# Link-in-Bio App

A beautiful, aesthetic link-in-bio application to showcase all your social media accounts in one place.

## Overview

This is a modern link-in-bio app built with React and Express that presents your social media profiles in an intuitive, mobile-optimized interface. The app features a clean design with smooth animations, a gradient background, and a profile section with customizable bio and social links.

## Features

- **Profile Section**: Displays profile picture, name, and bio
- **Social Links**: Shows all social media accounts with platform-specific icons
- **Responsive Design**: Optimized for both mobile and desktop viewing
- **Smooth Animations**: Hover effects and loading states for better UX
- **API-Driven**: Backend serves profile and links data via REST API
- **Easy Configuration**: Simple in-memory storage for quick customization

## Tech Stack

**Frontend:**
- React with TypeScript
- Tailwind CSS + Shadcn UI components
- TanStack Query for data fetching
- Wouter for routing
- React Icons for social media icons

**Backend:**
- Express.js
- TypeScript
- In-memory storage (MemStorage)

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProfileSection.tsx       # Profile display component
│   │   │   ├── SocialLinkCard.tsx       # Individual link card
│   │   │   └── SocialLinks.tsx          # Links container
│   │   ├── pages/
│   │   │   └── Home.tsx                 # Main page
│   │   └── App.tsx
├── server/
│   ├── routes.ts                        # API endpoints
│   └── storage.ts                       # Data storage layer
└── shared/
    └── schema.ts                        # Shared type definitions
```

## API Endpoints

- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile
- `GET /api/social-links` - Get all social links
- `POST /api/social-links` - Create a new social link
- `PUT /api/social-links/:id` - Update a social link
- `DELETE /api/social-links/:id` - Delete a social link

## Customization

To customize your profile and social links, edit the default data in `server/storage.ts`:

1. **Profile Information**: Update the `name`, `bio`, and `imageUrl` in the constructor
2. **Social Links**: Modify the `defaultLinks` array to add, remove, or update social accounts

### Supported Social Platforms

- Instagram
- Twitter/X
- Snapchat
- GitHub
- Reddit
- TikTok
- Website/Portfolio
- (Easily extensible to other platforms)

## Current Configuration

- **Name**: Alex Morgan
- **Bio**: Creative designer & developer sharing inspiration, tutorials, and projects across the web
- **Social Links**: 7 configured accounts (Instagram, Twitter, Snapchat, GitHub, Reddit, TikTok, Portfolio)

## Running the App

The app is already configured and running:
- Frontend: Served via Vite
- Backend: Express server on port 5000
- Workflow: "Start application" runs `npm run dev`

## Design Features

- **Gradient Background**: Subtle purple gradient from background to primary color
- **Card Hover Effects**: Smooth lift animation on social link cards
- **Loading States**: Skeleton loaders while data fetches
- **Mobile-First**: Optimized for mobile viewing with responsive breakpoints
- **Professional Typography**: Clean Inter/DM Sans font family

## Future Enhancements

- Database persistence (currently using in-memory storage)
- Admin panel for editing profile and links
- Analytics tracking for link clicks
- Custom themes and color schemes
- Link scheduling and prioritization
