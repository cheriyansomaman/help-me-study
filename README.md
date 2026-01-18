# HelpMeStudy - Indian University Academic Platform

HelpMeStudy is a modern React Native application designed for students in Indian Universities. It simplifies academic life by providing easy access to syllabus, question papers, and a peer-to-peer book marketplace.

## Features

- **Syllabus Explorer**: Access university-specific and department-specific syllabus.
- **Previous Year Papers**: View and download previous year question papers.
- **Peer Marketplace**: Sell and buy academic books within your own college community.
- **Smart Registration**: Personalized experience based on your College, Department, and Year of Joining.

## Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (File-based routing)
- **State Management**: React Context API
- **Persistance**: AsyncStorage
- **Icons**: Lucide React Native
- **Styling**: Vanilla StyleSheet with Premium Color Palettes and Linear Gradients

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Run on your platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for Web browser

## Project Structure

- `app/`: Expo Router screens and layouts.
- `src/components/`: Reusable UI components.
- `src/context/`: Global state management.
- `src/data/`: Mock data for syllabus, universities, and books.
- `constants/`: Theme and color configuration.
