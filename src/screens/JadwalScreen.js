import { SectionList, StyleSheet, Text, View } from "react-native";
import Header from "../components/Header";
import { jadwalPerHari } from "../data/jadwalData";

export default function JadwalScreen() {
  const renderItem = ({ item }) => {
    return (
      <View style={styles.scheduleCard}>
        <View style={styles.timeCircle}>
          <Text style={styles.timeIcon}>⏰</Text>
        </View>

        <View style={styles.scheduleInfo}>
          <Text style={styles.courseName}>{item.mataKuliah}</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📍</Text>
            <Text style={styles.detailText}>{item.ruangan}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>🕒</Text>
            <Text style={styles.detailText}>{item.jam}</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderSectionHeader = ({ section }) => {
    return (
      <View style={styles.dayHeader}>
        <Text style={styles.dayText}>{section.title}</Text>
        <Text style={styles.dayCount}>{section.data.length} kelas</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title="Jadwal Mingguan"
        subtitle="Jadwal kuliah dikelompokkan berdasarkan hari menggunakan SectionList"
      />

      <SectionList
        sections={jadwalPerHari}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Agenda Kuliah Minggu Ini</Text>
            <Text style={styles.infoText}>
              Cek ruangan dan jam kuliah agar tidak terlambat masuk kelas.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF7FF",
  },
  listContent: {
    padding: 18,
    paddingBottom: 100,
  },
  infoBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    marginBottom: 18,
    shadowColor: "#0F172A",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 6,
  },
  infoText: {
    fontSize: 13,
    color: "#64748B",
    lineHeight: 20,
  },
  dayHeader: {
    backgroundColor: "#38BDF8",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dayText: {
    fontSize: 17,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  dayCount: {
    fontSize: 12,
    fontWeight: "800",
    color: "#E0F2FE",
  },
  scheduleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#0F172A",
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  timeCircle: {
    width: 48,
    height: 48,
    borderRadius: 17,
    backgroundColor: "#E0F2FE",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  timeIcon: {
    fontSize: 22,
  },
  scheduleInfo: {
    flex: 1,
  },
  courseName: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  detailIcon: {
    fontSize: 13,
    marginRight: 7,
  },
  detailText: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "600",
  },
});
