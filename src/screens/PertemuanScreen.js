import { FlatList, StyleSheet, Text, View } from "react-native";
import Header from "../components/Header";
import { daftarPertemuan } from "../data/jadwalData";

export default function PertemuanScreen() {
  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        <View style={styles.leftAccent} />

        <View style={styles.cardContent}>
          <View style={styles.rowHeader}>
            <Text style={styles.courseName}>{item.mataKuliah}</Text>
            <View style={styles.meetingBadge}>
              <Text style={styles.meetingText}>P{item.pertemuan}</Text>
            </View>
          </View>

          <Text style={styles.topic}>{item.topik}</Text>

          <View style={styles.dateBox}>
            <Text style={styles.dateIcon}>📅</Text>
            <Text style={styles.dateText}>{item.tanggal}</Text>
          </View>
        </View>
      </View>
    );
  };

  const ListHeader = () => {
    return (
      <View style={styles.listHeader}>
        <Text style={styles.listHeaderTitle}>Daftar Pertemuan Kuliah</Text>
        <Text style={styles.listHeaderSubtitle}>
          Total {daftarPertemuan.length} pertemuan • Semester Ganjil
        </Text>
      </View>
    );
  };

  const EmptyComponent = () => {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyIcon}>📭</Text>
        <Text style={styles.emptyTitle}>Data pertemuan kosong</Text>
        <Text style={styles.emptyText}>
          Belum ada data pertemuan yang tersedia.
        </Text>
      </View>
    );
  };

  const Separator = () => {
    return <View style={styles.separator} />;
  };

  return (
    <View style={styles.container}>
      <Header
        title="Daftar Pertemuan"
        subtitle="Seluruh pertemuan ditampilkan menggunakan FlatList"
      />

      <FlatList
        data={daftarPertemuan}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={EmptyComponent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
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
  listHeader: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#0F172A",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  listHeaderTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 5,
  },
  listHeaderSubtitle: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    flexDirection: "row",
    overflow: "hidden",
    shadowColor: "#0F172A",
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  leftAccent: {
    width: 7,
    backgroundColor: "#38BDF8",
  },
  cardContent: {
    flex: 1,
    padding: 16,
  },
  rowHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  courseName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
    marginRight: 10,
  },
  meetingBadge: {
    backgroundColor: "#E0F2FE",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  meetingText: {
    color: "#0284C7",
    fontSize: 12,
    fontWeight: "900",
  },
  topic: {
    marginTop: 8,
    fontSize: 14,
    color: "#475569",
    lineHeight: 20,
  },
  dateBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    backgroundColor: "#F0F9FF",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
  },
  dateIcon: {
    fontSize: 13,
    marginRight: 6,
  },
  dateText: {
    fontSize: 12,
    color: "#0369A1",
    fontWeight: "700",
  },
  separator: {
    height: 13,
  },
  emptyBox: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 28,
    marginTop: 20,
  },
  emptyIcon: {
    fontSize: 42,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 5,
  },
  emptyText: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
  },
});
