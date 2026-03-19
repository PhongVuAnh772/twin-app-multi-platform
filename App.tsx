
import React from "react";
import { LogBox } from "react-native";
import AppNavigator from "src/navigation";

// import "./reanmimatedConfig";

export default function App() {
    LogBox.ignoreAllLogs();

    return (
        <AppNavigator />
    );
}
