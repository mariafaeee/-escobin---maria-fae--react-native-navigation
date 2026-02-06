import { StyleSheet } from "react-native";
import type { AppColors } from "../theme/colors";

export const checkoutStyles = (c: AppColors) =>
  StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: c.background },
    pressed: { opacity: 0.8 },

    title: { color: c.text, fontSize: 16, fontWeight: "900", marginBottom: 10 },
    listContent: { paddingBottom: 170 },

    itemRow: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 18,
      padding: 14,
      marginBottom: 12,
      gap: 10,
    },

    thumb: {
      width: 80,
      height: 80,
      borderRadius: 16,
      backgroundColor: c.pinkSoft,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
    thumbImage: {
      width: "100%",
      height: "100%",
      borderRadius: 16,
      backgroundColor: c.pinkSoft,
    },
    thumbText: {
      color: c.muted,
      fontWeight: "900",
      fontSize: 12,
    },

    info: {
      flex: 1,
    },
    name: { color: c.text, fontWeight: "800", fontSize: 14 },
    sub: { color: c.muted, marginTop: 6, fontWeight: "700", fontSize: 12 },
    meta: { color: c.muted, marginTop: 4, fontWeight: "700", fontSize: 11 },
    price: { color: c.text, fontWeight: "900" },

    totalBox: {
      position: "absolute",
      left: 16,
      right: 16,
      bottom: 16,
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 18,
      padding: 14,
      gap: 10,
    },
    totalLabel: { color: c.muted, fontWeight: "700" },
    totalValue: { color: c.text, fontSize: 22, fontWeight: "900" },

    primaryBtn: {
      backgroundColor: c.pink,
      paddingVertical: 14,
      borderRadius: 16,
      alignItems: "center",
    },
    primaryBtnText: { color: "#111", fontWeight: "900" },

    emptyWrap: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
    },
    emptyTitle: { color: c.text, fontSize: 18, fontWeight: "900" },
    emptySub: { color: c.muted, fontWeight: "600" },
  });
