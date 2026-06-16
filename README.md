# Lettuce Mobile Challenge

React Native newsfeed application built with Expo and TypeScript for the Lettuce Entertain You Mobile Development Challenge.

## Features

- Fetches blog content from the Lettuce API
- Displays a mobile newsfeed of articles
- Shows a `NEW!` badge for blogs created within the last 7 days
- Filters articles by topic:
  - All Articles
  - Openings
  - Guides
- Navigates from the newsfeed to a full article detail screen
- Renders article HTML content, including:
  - Images
  - Links
  - Headings
  - Lists
  - Inline formatting
- Uses reusable components, hooks, services, and theme constants

## Tech Stack

- React Native
- Expo
- TypeScript
- React Navigation
- react-native-render-html

## API

```txt
https://www.lettuce.com/wp-json/lettuce/blog-content
```

## Prerequisites

- Node.js 20+
- npm
- Xcode (for iOS simulator testing)

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/pjose92/lettuce-mobile-challenge.git
cd lettuce-mobile-challenge
```

### Install Dependencies

```bash
npm install
```

### Start the Expo Development Server

```bash
npx expo start
```

### Run on iOS Simulator

```bash
npx expo start --ios
```

### Run on Web

```bash
npx expo start --web
```

## Project Structure

```txt
src
├── components
│   ├── BlogCard.tsx
│   ├── FilterTabs.tsx
│   └── NewBadge.tsx
├── constants
│   └── theme.ts
├── hooks
│   └── useBlogs.ts
├── navigation
│   └── AppNavigator.tsx
├── screens
│   ├── BlogDetailScreen.tsx
│   └── BlogListScreen.tsx
├── services
│   └── blogApi.ts
├── types
│   └── blog.ts
└── utils
    └── dateHelpers.ts
```

## Notes

- The reset tab is labeled **All Articles** to match the provided design mockup while fulfilling the challenge requirement to reset the list to all blogs.
- Blog data is fetched directly from the Lettuce API and normalized before being rendered in the application.
- Article content is rendered using `react-native-render-html` to support images, links, headings, lists, and formatted content.

## Author

Jose Perez Guerrero
