import React from "react";
import { View, Text, FlatList, Pressable, Image } from "react-native";
import Toast from "react-native-toast-message";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { checkoutStyles } from "../styles/checkoutStyles";

type Props = NativeStackScreenProps<RootStackParamList, "Checkout">;

export default function CheckoutScreen({ navigation }: Props) {
  const { selectedItems, selectedTotalPrice, removeSelected } = useCart();
  const { colors } = useTheme();
  const styles = checkoutStyles(colors);

  const formatPeso = (value: number) => `₱${value.toFixed(2)}`;

  const onCheckout = () => {
    Toast.show({
      type: "checkoutSuccess",
      position: "top",
      visibilityTime: 1200,
      topOffset: 260,
    });

    setTimeout(() => {
      removeSelected();
      navigation.popToTop(); // back to Home
    }, 900);
  };

  const empty = selectedItems.length === 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Review your order</Text>

      {empty ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyTitle}>No items selected</Text>
          <Text style={styles.emptySub}>Go back and select items to checkout.</Text>

          <Pressable
            onPress={() => navigation.navigate("Cart")}
            style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
          >
            <Text style={styles.primaryBtnText}>Back to Cart</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={selectedItems}
            keyExtractor={(i) => `${i.product.id}-${i.size ?? "default"}`}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const linePrice = item.product.price * item.quantity;
              const sizeLabel = item.size ?? "Default";

              return (
                <View style={styles.itemRow}>
                  {item.product.image ? (
                    <View style={styles.thumb}>
                      <Image
                        source={item.product.image}
                        style={styles.thumbImage}
                        resizeMode="contain"
                      />
                    </View>
                  ) : (
                    <View style={styles.thumb}>
                      <Text style={styles.thumbText}>IMG</Text>
                    </View>
                  )}

                  <View style={styles.info}>
                    <Text numberOfLines={1} style={styles.name}>
                      {item.product.name}
                    </Text>
                    <Text style={styles.sub}>
                      {formatPeso(item.product.price)} × {item.quantity} ={" "}
                      <Text style={styles.price}>{formatPeso(linePrice)}</Text>
                    </Text>
                    <Text style={styles.meta}>Size: {sizeLabel}</Text>
                  </View>
                </View>
              );
            }}
          />

          <View style={styles.totalBox}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPeso(selectedTotalPrice)}</Text>

            <Pressable
              onPress={onCheckout}
              style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
            >
              <Text style={styles.primaryBtnText}>Checkout</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}
