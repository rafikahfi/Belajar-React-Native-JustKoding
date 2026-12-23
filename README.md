# Recipe App

**Recipe App** is a mobile application built with React Native and Expo that allows users to explore various recipes, discover random dishes, and view detailed cooking instructions.

The application integrates with the [DummyJSON Recipes API](https://dummyjson.com/docs/recipes) to retrieve recipe information, including images, cooking times, ingredients, instructions, and other recipe details.

This project was developed as part of my learning journey in React Native, Expo, TypeScript, and mobile application development.

## Tech Stack

- **React Native** — Building cross-platform mobile user interfaces.
- **Expo** — Simplifying React Native development and native application tooling.
- **TypeScript** — Providing static typing and improving code maintainability.
- **Expo Router** — Managing file-based navigation and dynamic routing.
- **Axios** — Handling HTTP requests and API integration.
- **Expo Linear Gradient** — Creating gradient backgrounds.
- **React Native StyleSheet** — Managing component styling.
- **Expo Vector Icons** — Providing icons using Ionicons.
- **DummyJSON API** — Providing recipe data for the application.

## Features

### 1. Home Screen

- Display a randomly selected featured recipe.
- Show a collection of random recipes.
- Display recipe images, names, and cooking times.
- Navigate to recipe details by selecting a recipe card.

### 2. Recipe Screen

- Display a collection of available recipes in a grid layout.
- Browse recipe categories through horizontally scrollable tags.
- Filter recipes based on selected tags.
- Navigate to the corresponding recipe detail screen.

### 3. Recipe Detail

- Display detailed recipe information.
- Show recipe images and descriptions.
- Display cooking time and preparation time.
- Show serving portions, difficulty levels, and cuisine information.
- Display ingredients in an organized list.
- Display cooking instructions in sequential order.
- Navigate back to the previous screen.

## Navigation Structure

The application uses Expo Router with file-based navigation.

- **Home (`/`)** — Main screen featuring random recipes.
- **Recipe (`/recipe`)** — Recipe collection and tag-based filtering.
- **Recipe Detail (`/recipe/[id]`)** — Dynamic route displaying individual recipe details.

## Project Structure

```text
recipe-app/
├── assets/
├── components/
│   ├── Header.tsx
│   ├── RecipeItem.tsx
│   └── TagItem.tsx
│
├── constants/
│   └── color.ts
│
├── src/
│   └── app/
│       ├── (tabs)/
│       │   ├── _layout.tsx
│       │   ├── index.tsx
│       │   └── recipe.tsx
│       │
│       ├── recipe/
│       │   └── [id].tsx
│       │
│       └── _layout.tsx
│
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

## API Integration

This application uses the DummyJSON Recipes API to retrieve recipe data.

**API Base URL:**

`https://dummyjson.com/recipes`

The following endpoints are used:

| Endpoint             | Description                      |
| -------------------- | -------------------------------- |
| `/recipes`           | Retrieve a collection of recipes |
| `/recipes/{id}`      | Retrieve recipe details by ID    |
| `/recipes/tags`      | Retrieve available recipe tags   |
| `/recipes/tag/{tag}` | Filter recipes by tag            |

API requests are handled using Axios.

## UI Components

The application uses reusable components to maintain consistency and simplify UI development.

| Component    | Responsibility                         |
| ------------ | -------------------------------------- |
| `Header`     | Application header and back navigation |
| `RecipeItem` | Displays individual recipe cards       |
| `TagItem`    | Displays selectable recipe tags        |

## Development Environment

- Node.js
- npm
- Visual Studio Code
- Expo
- TypeScript

## Learning Objectives

This project explores several fundamental concepts of React Native and Expo development:

- Understanding React Native components and layouts.
- Building reusable UI components.
- Managing application state using React Hooks.
- Implementing navigation with Expo Router.
- Working with dynamic routes and route parameters.
- Integrating external REST APIs using Axios.
- Applying TypeScript interfaces and type definitions.
- Styling mobile interfaces using React Native StyleSheet.
- Building cross-platform application interfaces.

## Acknowledgements

- [JustKoding](https://www.youtube.com/@justkoding25) — React Native and Expo learning resources.
- [Expo Documentation](https://docs.expo.dev/) — Official documentation and development guides.
- [DummyJSON](https://dummyjson.com/) — Recipe API and sample data.

---

Developed as a personal learning project to explore React Native, Expo, and cross-platform mobile application development.
