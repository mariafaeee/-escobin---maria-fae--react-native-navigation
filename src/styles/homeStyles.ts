import { StyleSheet } from "react-native";
import type { AppColors } from "../theme/colors";

export const homeStyles = (c: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: c.background,
    },

    pressed: { opacity: 0.8 },

    // Header
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    headerTitle: {
      color: c.text,
      fontSize: 20,
      fontWeight: "900",
      letterSpacing: 0.3,
    },
    

    themeBtn: {
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 999,
      backgroundColor: c.pinkSoft,
      borderWidth: 1,
      borderColor: c.border,
    },
    themeBtnText: { color: c.text, fontWeight: "800" },

    // Search
    searchWrap: { marginBottom: 14 },
    searchInput: {
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 14,
      paddingHorizontal: 14,
      paddingVertical: 12,
      color: c.text,
      fontWeight: "600",
    },

    // Products row
    productsRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 10,
    },
    productsTitle: {
      color: c.text,
      fontSize: 16,
      fontWeight: "900",
    },

    goCartBtn: {
      backgroundColor: c.pink,
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderRadius: 16,
    },
    goCartText: {
      color: "#111",
      fontWeight: "900",
      fontSize: 12,
    },

    // Grid
    gridContent: { paddingBottom: 20 },
    gridRow: { justifyContent: "space-between" },

    productCard: {
      width: "48%",
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 18,
      padding: 10,
      marginBottom: 12,
    },

    // Image (real)
    productImage: {
      width: "100%",
      height: 160,
      borderRadius: 14,
      backgroundColor: c.pinkSoft,
      marginBottom: 10,
    },

    // Image placeholder (no crash)
    imagePlaceholder: {
      width: "100%",
      height: 110,
      borderRadius: 14,
      backgroundColor: c.pinkSoft,
      borderWidth: 1,
      borderColor: c.border,
      marginBottom: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    imagePlaceholderText: {
      color: c.muted,
      fontWeight: "800",
    },

    productName: {
      color: c.text,
      fontWeight: "800",
      fontSize: 13,
      marginBottom: 8,
    },

    cardBottomRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
    },

    productPrice: {
      color: c.text,
      fontWeight: "900",
      fontSize: 13,
    },

    addBtn: {
      backgroundColor: c.pink,
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: 16,
    },
    addBtnText: { color: "#111", fontWeight: "900", fontSize: 12 },

    // Modal
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.35)",
      justifyContent: "flex-end",
    },
    modalSheet: {
      backgroundColor: c.background,
      borderTopLeftRadius: 22,
      borderTopRightRadius: 22,
      borderWidth: 1,
      borderColor: c.border,
      padding: 16,
      paddingBottom: 24,
      gap: 10,
    },
    modalHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    modalTitle: { color: c.text, fontWeight: "900", fontSize: 16 },
    closeBtn: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: c.pinkSoft,
      borderWidth: 1,
      borderColor: c.border,
    },
    closeText: { color: c.text, fontSize: 18, fontWeight: "900", lineHeight: 20 },

    modalImage: {
      width: "100%",
      height: 280,
      borderRadius: 16,
      backgroundColor: c.pinkSoft,
      marginTop: 4,
    },
    modalImagePlaceholder: {
      width: "100%",
      height: 220,
      borderRadius: 16,
      backgroundColor: c.pinkSoft,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 4,
    },

    detailName: {
      color: c.text,
      fontWeight: "900",
      fontSize: 16,
      marginTop: 4,
    },
    detailPrice: { color: c.text, fontWeight: "900", fontSize: 20 },

    sectionRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 6,
    },
    sectionLabel: { color: c.text, fontWeight: "900" },
    sectionMeta: { color: c.muted, fontWeight: "700" },

    sizeRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginTop: 4,
    },
    sizeChip: {
      paddingVertical: 8,
      paddingHorizontal: 14,
      borderRadius: 999,
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
    },
    sizeChipActive: {
      backgroundColor: c.pink,
      borderColor: c.pink,
    },
    sizeText: { color: c.text, fontWeight: "800", fontSize: 12 },
    sizeTextActive: { color: "#111" },

    addToCartBtn: {
      backgroundColor: c.pink,
      paddingVertical: 14,
      borderRadius: 16,
      alignItems: "center",
      marginTop: 8,
    },
    addToCartText: { color: "#111", fontWeight: "900", fontSize: 14 },

    // Empty
    emptyWrap: { paddingTop: 30, alignItems: "center" },
    emptyTitle: { color: c.text, fontWeight: "900", fontSize: 16 },
    emptySub: { color: c.muted, fontWeight: "600", marginTop: 6 },
  });
