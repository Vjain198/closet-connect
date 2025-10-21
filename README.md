# CLO-SET Connect Store Page Clone

A modern React + TypeScript + TailwindCSS application that replicates the CLO-SET Connect store page with advanced features like filtering, searching, and infinite scroll.

## 🚀 Features

- **Content Display**: Beautiful grid layout showing CLO-SET content with images, titles, creators, and pricing
- **Advanced Filtering**: Filter content by Paid, Free, or View Only options
- **Search Functionality**: Search content by creator name or title
- **Infinite Scroll**: Seamlessly load more content as you scroll
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **State Management**: Built with Redux Toolkit for clean state handling
- **Loading States**: Skeleton loaders for smooth user experience

## 🛠 Tech Stack

- **React 18** - Modern React with hooks and TypeScript
- **TypeScript** - Type-safe development
- **Redux Toolkit** - State management
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Vite** - Fast build tool and dev server

## 📦 Installation

1. Navigate to the project directory:
```bash
cd closet-connect
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🏗 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ContentCard.tsx  # Individual content card
│   ├── FilterBar.tsx    # Filter controls
│   ├── SearchBar.tsx    # Search input
│   └── SkeletonLoader.tsx # Loading skeleton
├── hooks/               # Custom React hooks
│   └── useInfiniteScroll.ts
├── pages/               # Page components
│   └── StorePage.tsx    # Main store page
├── store/               # Redux store setup
│   ├── contentSlice.ts  # Content state slice
│   └── index.ts         # Store configuration
├── types/               # TypeScript type definitions
│   └── content.ts       # Content interface
└── utils/               # Utility functions
    └── filterUtils.ts   # Content filtering logic
```

## 🎯 Key Features Explained

### Content Filtering
- **Paid Content**: Shows items with pricing information
- **Free Content**: Displays free-to-access content
- **View Only**: Shows preview-only content
- **Combined Filters**: Mix and match filters for precise results

### Search Implementation
- Real-time search across creator names and titles
- Case-insensitive matching
- Instant results as you type

### Infinite Scroll
- Automatically loads more content when scrolling near the bottom
- Smooth loading experience with skeleton placeholders
- Prevents unnecessary API calls when no more data is available

### Responsive Design
- **Mobile**: Single column layout with touch-friendly controls
- **Tablet**: Two-column grid for better content visibility
- **Desktop**: Multi-column grid maximizing screen real estate

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Quality

- Fully typed with TypeScript
- Clean component architecture
- Reusable hooks and utilities
- Modern React patterns (hooks, functional components)

## 🌟 Performance Optimizations

- **Lazy Loading**: Images load only when visible
- **Memoization**: Components optimized to prevent unnecessary re-renders
- **Efficient State Management**: Redux Toolkit for predictable state updates
- **Skeleton Loading**: Immediate visual feedback during data fetching

## 📱 Browser Support

Compatible with all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔮 Future Enhancements

- [ ] Price range slider for advanced filtering
- [ ] Sort options (price, popularity, newest)
- [ ] User authentication and favorites
- [ ] Content categories and tags
- [ ] Dark mode support
- [ ] PWA capabilities

---

Built with ❤️ using React, TypeScript, and TailwindCSS
