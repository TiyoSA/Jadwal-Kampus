import { ScrollView, StyleSheet, Text, View } from "react-native";
import Header from "../components/Header";
import { mataKuliah } from "../data/jadwalData";

export default function RingkasanScreen() {
  const totalSks = mataKuliah.reduce((total, item) => total + item.sks, 0);

  return (
    <View style={styles.container}>
      <Header
        title="Ringkasan Matkul"
        subtitle="Daftar mata kuliah semester ini menggunakan rendering .map()"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.summaryBox}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>{mataKuliah.length}</Text>
            <Text style={styles.summaryLabel}>Mata Kuliah</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>{totalSks}</Text>
            <Text style={styles.summaryLabel}>Total SKS</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Mata Kuliah Semester Ini</Text>

        {mataKuliah.map((item, index) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.numberCircle}>
              <Text style={styles.numberText}>{index + 1}</Text>
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.courseName}>{item.nama}</Text>
              <Text style={styles.courseInfo}>
                {item.kode} • {item.sks} SKS
              </Text>
              <Text style={styles.lecturer}>{item.dosen}</Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.kategori}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF7FF",
  },
  content: {
    padding: 18,
    paddingBottom: 100,
  },
  summaryBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -4,
    marginBottom: 22,
    shadowColor: "#0F172A",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  summaryItem: {
    flex: 1,
    alignItems: "center",
  },
  summaryNumber: {
    fontSize: 28,
    fontWeight: "900",
    color: "#0284C7",
  },
  summaryLabel: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 3,
  },
  divider: {
    width: 1,
    height: 45,
    backgroundColor: "#E2E8F0",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 14,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#0F172A",
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  numberCircle: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: "#BAE6FD",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  numberText: {
    color: "#0369A1",
    fontWeight: "900",
    fontSize: 16,
  },
  cardContent: {
    flex: 1,
  },
  courseName: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 4,
  },
  courseInfo: {
    color: "#0284C7",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 3,
  },
  lecturer: {
    color: "#64748B",
    fontSize: 12,
  },
  badge: {
    backgroundColor: "#F0F9FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  badgeText: {
    color: "#0284C7",
    fontSize: 11,
    fontWeight: "800",
  },
});
