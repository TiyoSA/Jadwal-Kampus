import { useState } from "react";
import { StatusBar, StyleSheet, View } from "react-native";

import BottomNav from "./src/components/BottomNav";
import JadwalScreen from "./src/screens/JadwalScreen";
import PertemuanScreen from "./src/screens/PertemuanScreen";
import RingkasanScreen from "./src/screens/RingkasanScreen";

export default function App() {
  const [activeScreen, setActiveScreen] = useState("ringkasan");

  const renderScreen = () => {
    if (activeScreen === "ringkasan") {
      return <RingkasanScreen />;
    }

    if (activeScreen === "pertemuan") {
      return <PertemuanScreen />;
    }

    if (activeScreen === "jadwal") {
      return <JadwalScreen />;
    }

    return <RingkasanScreen />;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#38BDF8" />

      <View style={styles.screenContainer}>{renderScreen()}</View>

      <BottomNav
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF7FF",
  },
  screenContainer: {
    flex: 1,
  },
});
