import React, { useMemo, useState } from "react";
import { View, Text, FlatList, Pressable, TextInput, Image, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { PRODUCTS, Product } from "../data/products";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { homeStyles } from "../styles/homeStyles";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { addToCart, totalItems } = useCart();
  const { colors, toggleTheme, mode } = useTheme();
  const styles = homeStyles(colors);

  const [query, setQuery] = useState("");
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));
  }, [query]);

  const formatPeso = (value: number) => `₱${value.toFixed(2)}`;

  const openDetails = (p: Product) => {
    setSelected(p);
    setSelectedSize(p.sizes?.[0] ?? null);
    setDetailOpen(true);
  };

  const closeDetails = () => {
    setDetailOpen(false);
  };

  const onAdd = (p: Product, sizeLabel?: string | null) => {
    addToCart(p, sizeLabel ?? null);
    Toast.show({
      type: "success",
      text1: "Added to cart",
      text2: `${p.name}${sizeLabel ? ` (${sizeLabel})` : ""} added successfully.`,
      visibilityTime: 1200,
    });
  };

  const renderProductCard = ({ item }: { item: Product }) => {
    return (
      <View style={styles.productCard}>
        {item.image ? (
          <Image source={item.image} style={styles.productImage} resizeMode="contain" />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imagePlaceholderText}>Image</Text>
          </View>
        )}

       
        <Text numberOfLines={1} style={styles.productName}> 
          {item.name}
        </Text>

        {/* PRICE + ADD */}
        <View style={styles.cardBottomRow}>
          <Text style={styles.productPrice}>{formatPeso(item.price)}</Text>

          <Pressable
            onPress={() => openDetails(item)}
            style={({ pressed }) => [styles.addBtn, pressed && styles.pressed]}
          >
           {/* 2nd: add button */}
            <Text style={styles.addBtnText}>+</Text>  
          </Pressable> 
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Iconic You</Text>
        <Pressable // 5th Theme toggle 
          onPress={toggleTheme} 
          style={({ pressed }) => [styles.themeBtn, pressed && styles.pressed]}
        >
          <Text style={styles.themeBtnText}>{mode === "light" ? "Dark" : "Light"}</Text>
        </Pressable> 
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search item"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
        />
      </View>

      {/* Products row */}
      <View style={styles.productsRow}>
        <Text style={styles.productsTitle}>Products</Text>

        <Pressable
          onPress={() => navigation.navigate("Cart")}
          style={({ pressed }) => [styles.goCartBtn, pressed && styles.pressed]}
        >
          {/* 2nd: Go to Cart*/}
          <Text style={styles.goCartText}>Go to Cart ({totalItems})</Text>
        </Pressable>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.gridContent}
        renderItem={renderProductCard}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>No results</Text>
            <Text style={styles.emptySub}>Try a different keyword.</Text>
          </View>
        }
      />

      {/* pag pindot sa add to cart lalabas tong details */}
      <Modal animationType="slide" transparent visible={detailOpen} onRequestClose={closeDetails}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Details</Text>
              <Pressable
                onPress={closeDetails}
                style={({ pressed }) => [styles.closeBtn, pressed && styles.pressed]}
              >
                <Text style={styles.closeText}>×</Text>
              </Pressable>
            </View>

            {selected ? (
              <>
                {selected.image ? (
                  <Image
                    source={selected.image}
                    style={styles.modalImage}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={styles.modalImagePlaceholder}>
                    <Text style={styles.imagePlaceholderText}>Image</Text>
                  </View>
                )}

                <Text numberOfLines={1} style={styles.detailName}>
                  {selected.name}
                </Text>
                <Text style={styles.detailPrice}>{formatPeso(selected.price)}</Text>

                <View style={styles.sectionRow}>
                  <Text style={styles.sectionLabel}>Size</Text>
                  <Text style={styles.sectionMeta}>{selectedSize ?? "Default"}</Text>
                </View>

                <View style={styles.sizeRow}>
                  {(selected.sizes ?? ["Default"]).map((s) => {
                    const active = s === selectedSize;
                    return (
                      <Pressable
                        key={`${selected.id}-${s}`}
                        onPress={() => setSelectedSize(s)}
                        style={({ pressed }) => [
                          styles.sizeChip,
                          active && styles.sizeChipActive,
                          pressed && styles.pressed,
                        ]}
                      >
                        <Text style={[styles.sizeText, active && styles.sizeTextActive]}>{s}</Text>
                      </Pressable>
                    );
                  })}
                </View>

                <Pressable
                  onPress={() => {
                    onAdd(selected, selectedSize);
                    closeDetails();
                  }}
                  style={({ pressed }) => [styles.addToCartBtn, pressed && styles.pressed]}
                >
                  <Text style={styles.addToCartText}>Add to Cart</Text>
                </Pressable>
              </>
            ) : null}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
