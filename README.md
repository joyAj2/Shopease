# ShopEase — Product Catalogue (React Native + Expo SDK 54 + TypeScript)

A small eCommerce app flow built with Expo and React Navigation, based on the
[ShopEase Figma UI kit](https://www.figma.com/community/file/1539127084554643436/shopease-ecommerce-mobile-app-ui-kit).

## Features

- **Reusable `ProductCard` component** (`src/components/ProductCard.tsx`) — receives `image`,
  `name`, `price`, and `rating` as props.
- **Home screen** (`src/screens/HomeScreen.tsx`) — renders a 2-column product grid by mapping
  over product data (`src/data/products.ts`) with `FlatList`.
- **Bottom tab navigator** — Home, Cart, Profile (`src/navigation/RootTabNavigator.tsx`).
- **Stack navigator** nested inside the Home tab — tapping a product pushes a
  **Product Details** screen, passing the product through route params
  (`src/navigation/HomeStackNavigator.tsx`, `src/navigation/types.ts`).
- **Product Details screen** — quantity selector (`+`/`-`) built with `useState`, and an
  **Add to Cart** button that dispatches into a global cart context.
- **Cart context** (`src/context/CartContext.tsx`) — `useReducer`-based global state shared
  across screens (add/remove/increase/decrease), with a live badge count on the Cart tab.
- **Cart screen** — lists items with quantity controls and an order total.
- **Profile screen** — simple static profile/menu screen.

## Project structure

```
App.tsx
src/
  components/       ProductCard, QuantitySelector, StarRating
  context/          CartContext (global cart state)
  data/             products.ts (sample catalogue data)
  navigation/       HomeStackNavigator, RootTabNavigator, types.ts
  screens/          HomeScreen, ProductDetailsScreen, CartScreen, ProfileScreen
  theme/            colors.ts (flat color palette)
  types/            product.ts
```

## Getting started

Requires Node.js (LTS) and the Expo CLI (installed automatically via `npx`).

```bash
# 1. Install dependencies
npm install

# 2. Start the Expo dev server
npm start

# then press:
#   i  -> open iOS simulator
#   a  -> open Android emulator
#   w  -> open in a web browser
# or scan the QR code with the Expo Go app on your phone
```

## Notes

- Product images are loaded from remote URLs (Unsplash) for simplicity — swap in your own
  local assets under `assets/` if you prefer offline images.
- Colors and spacing follow the flat, minimal style of the reference Figma design;
  no decorative illustrations were added beyond what's in the kit.
