import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const menus = [
  {
    id: "ringkasan",
    label: "Matkul",
    icon: "📚",
  },
  {
    id: "pertemuan",
    label: "Pertemuan",
    icon: "📝",
  },
  {
    id: "jadwal",
    label: "Jadwal",
    icon: "🗓️",
  },
];

export default function BottomNav({ activeScreen, setActiveScreen }) {
  return (
    <View style={styles.container}>
      {menus.map((menu) => {
        const isActive = activeScreen === menu.id;

        return (
          <TouchableOpacity
            key={menu.id}
            style={[styles.menuItem, isActive && styles.activeMenu]}
            onPress={() => setActiveScreen(menu.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.icon}>{menu.icon}</Text>
            <Text style={[styles.label, isActive && styles.activeLabel]}>
              {menu.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    shadowColor: "#0F172A",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  menuItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 18,
  },
  activeMenu: {
    backgroundColor: "#E0F2FE",
  },
  icon: {
    fontSize: 20,
    marginBottom: 3,
  },
  label: {
    fontSize: 12,
    color: "#64748B",
    fontWeight: "600",
  },
  activeLabel: {
    color: "#0284C7",
    fontWeight: "800",
  },
});
