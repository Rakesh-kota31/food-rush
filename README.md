# Food Rush 🍕

A modern food ordering application built with React, allowing users to browse restaurants, view menus, and add items to cart.

## Features

- **Home Page**: Browse all available restaurants with ratings and cuisine types
- **Restaurant Menu**: Click on a restaurant to view its complete menu
- **Shopping Cart**: Add items to cart and manage your orders
- **Responsive Design**: Built with Tailwind CSS for beautiful UI
- **State Management**: Uses Redux Toolkit for global cart state management
- **Online Status**: Real-time online/offline status detection
- **Shimmer Loading**: Smooth loading states while fetching data

## Tech Stack

- **Frontend Framework**: React
- **State Management**: Redux Toolkit & Context API
- **Styling**: Tailwind CSS
- **Build Tool**: Parcel
- **Testing**: Jest

## Project Structure

```
src/
├── components/           # React components
│   ├── Header.js        # Navigation header
│   ├── Body.js          # Home page with restaurants
│   ├── RestaurantMenu.js # Menu for selected restaurant
│   ├── Cart.js          # Shopping cart page
│   ├── RestaurantCard.js # Restaurant card component
│   ├── MenuItemCard.js  # Menu item component
│   ├── Shimmer.js       # Loading skeleton
│   └── __test__/        # Test files
├── utils/               # Utility functions
│   ├── appStore.js      # Redux store configuration
│   ├── cartSlice.js     # Redux cart slice
│   ├── constants.js     # Constants and API keys
│   ├── useOnlineStatus.js # Online status hook
│   └── useRestaurantMenu.js # Menu data fetch hook
└── App.js               # Main app component
```

## Getting Started

### Installation

```bash
npm install
```

### Running the App

```bash
npm start
```

The app will open at `http://localhost:1234`

### Building for Production

```bash
npm run build
```

## Key Components

- **Header**: Contains logo, navigation links (Home, About, Contact), and online status
- **Home Page**: Displays list of restaurants, search functionality, and loading states
- **Restaurant Menu**: Shows all menu items for selected restaurant
- **Cart**: Displays added items with remove functionality and total price
- **Shimmer**: Displays loading skeleton while fetching data

## State Management

- **Redux**: Manages global cart state (add/remove items, calculate total)
- **Context API**: Used for additional application-wide configurations
- **Custom Hooks**: Fetch restaurant data and menu items from API