import React from "react";
import { View, Text, FlatList, Pressable, Alert, Image } from "react-native";
import Toast from "react-native-toast-message";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { checkoutStyles } from "../styles/checkoutStyles";

type Props = NativeStackScreenProps<RootStackParamList, "Checkout">;

export default function CheckoutScreen({ navigation }: Props) {
  const { items, totalPrice, clearCart } = useCart();
  const { colors } = useTheme();
  const styles = checkoutStyles(colors);

  const formatPeso = (value: number) => `₱${value.toFixed(2)}`;

  const onCheckout = () => {
    Toast.show({
      type: "success",
      text1: "Checked out",
      text2: "Checkout successful!",
      visibilityTime: 1000,
    });

    Alert.alert("Success", "Checkout successful", [
      {
        text: "OK",
        onPress: () => {
          clearCart();
          navigation.popToTop(); // back to Home
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Review your order</Text>

      <FlatList
        data={items}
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
        <Text style={styles.totalValue}>{formatPeso(totalPrice)}</Text>

        <Pressable
          onPress={onCheckout}
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
        >
          <Text style={styles.primaryBtnText}>Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}
