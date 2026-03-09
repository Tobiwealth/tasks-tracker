# Task Tracker

A simple mobile application built with React Native, Expo, and TypeScript to help users build a task list.

## Features
- **Create Tasks**: Add new tasks seamlessly.
- **Toggle State**: Mark tasks as complete or active.
- **Filter**: View tasks by All, Active, or Completed.
- **Delete Tasks**: Remove tasks you no longer need.
- **Local Persistence**: Tasks are saved locally on the device and remain across app restarts.

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the app**:
   ```bash
   npx expo start
   ```

   You can press `i` to open in an iOS simulator, `a` for Android emulator, or scan the QR code using the Expo Go app on your physical device.

3. **Running Type Checks**:
   ```bash
   npx tsc --noEmit
   ```

## Libraries Chosen & Why

- **expo & expo-router**: Provides a robust, standard setup for React Native with easy file-based routing.
- **expo-secure-store**: A secure key-value storage system. Chosen over `AsyncStorage` because it is built into Expo Go natively without requiring additional configuration or custom dev clients in newer SDKs, fitting the "Persist tasks locally" requirement perfectly.
- **@expo/vector-icons**: Provides easily accessible icon sets (like Ionicons used for checkboxes and delete buttons) without complex native linking.

## Future Improvements (If I had more time)

- **State Management**: Instead of prop drilling or a custom hook bounded to the top-level route, I would implement **Zustand** or **Redux Toolkit** if the app scaled to multiple screens needing task state access.
- **Animations / UX Improvements**: Adding `LayoutAnimation` or `react-native-reanimated` for smooth entrance/exit of list items when deleted or filtered.
- **Storage Optimization**: Using a more robust local database (like WatermelonDB or react-native-mmkv) or connect to firebase. if the list of tasks were expected to grow to thousands of items.
