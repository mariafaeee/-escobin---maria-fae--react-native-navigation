import { StyleSheet } from "react-native";
import type { AppColors } from "../theme/colors";

export const cartStyles = (c: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: c.background,
    },
    pressed: { opacity: 0.8 },

    listContent: {
      paddingBottom: 140,
    },

    // Cart row (like your wireframe list)
    itemRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 18,
      padding: 12,
      marginBottom: 12,
    },
    itemRowSelected: {
      borderColor: c.pink,
    },

    checkWrap: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: c.border,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: c.background,
    },
    checkWrapSelected: {
      borderColor: c.pink,
      backgroundColor: c.pink,
    },
    checkMark: {
      color: "#111",
      fontWeight: "900",
      fontSize: 14,
      lineHeight: 16,
    },

    // Image placeholder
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

    name: {
      color: c.text,
      fontSize: 14,
      fontWeight: "900",
    },

    sub: {
      color: c.muted,
      marginTop: 6,
      fontWeight: "700",
      fontSize: 12,
    },

    meta: {
      color: c.muted,
      marginTop: 4,
      fontWeight: "700",
      fontSize: 11,
    },

    linePrice: {
      color: c.text,
      fontWeight: "900",
    },

    // Quantity controls (right)
    controls: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },

    controlBtn: {
      width: 34,
      height: 34,
      borderRadius: 12,
      backgroundColor: c.pinkSoft,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: "center",
      justifyContent: "center",
    },

    controlText: {
      color: c.text,
      fontWeight: "900",
      fontSize: 18,
      lineHeight: 20,
    },

    qty: {
      minWidth: 18,
      textAlign: "center",
      color: c.text,
      fontWeight: "900",
    },

    // Footer sticky
    footer: {
      position: "absolute",
      left: 16,
      right: 16,
      bottom: 16,
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 18,
      padding: 14,
      gap: 12,
    },

    totalBox: {
      flexDirection: "row",
      alignItems: "baseline",
      justifyContent: "space-between",
    },

    totalLabel: {
      color: c.muted,
      fontWeight: "800",
    },

    totalValue: {
      color: c.text,
      fontWeight: "900",
      fontSize: 22,
    },

    totalMeta: {
      color: c.muted,
      fontWeight: "700",
      fontSize: 12,
    },

    checkoutBtn: {
      backgroundColor: c.pink,
      paddingVertical: 14,
      borderRadius: 16,
      alignItems: "center",
    },
    checkoutBtnDisabled: {
      opacity: 0.5,
    },

    checkoutBtnText: {
      color: "#111",
      fontWeight: "900",
      fontSize: 14,
    },

    emptyWrap: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
    },
    emptyTitle: { color: c.text, fontSize: 18, fontWeight: "900" },
    emptySub: { color: c.muted, fontWeight: "600" },

    primaryBtn: {
      backgroundColor: c.pink,
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderRadius: 16,
    },
    primaryBtnText: {
      color: "#111",
      fontWeight: "900",
    },
  });
