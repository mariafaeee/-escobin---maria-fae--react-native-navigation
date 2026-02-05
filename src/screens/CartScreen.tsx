import React from "react";
import { View, Text, FlatList, Pressable, Image } from "react-native";
import Toast from "react-native-toast-message";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { cartStyles } from "../styles/cartStyles";

type Props = NativeStackScreenProps<RootStackParamList, "Cart">;

export default function CartScreen({ navigation }: Props) {
  const { items, increment, decrement, totalPrice, totalItems } = useCart();
  const { colors } = useTheme();
  const styles = cartStyles(colors);

  const formatPeso = (value: number) => `₱${value.toFixed(2)}`;

  const onMinus = (id: string, name: string, size?: string) => {
    decrement(id, size ?? null);
    Toast.show({
      type: "info",
      text1: "Removed / Updated",
      text2: `${name}${size ? ` (${size})` : ""} quantity decreased/removed.`,
      visibilityTime: 1200,
    });
  };

  const onPlus = (id: string, name: string, size?: string) => {
    increment(id, size ?? null);
    Toast.show({
      type: "success",
      text1: "Updated cart",
      text2: `${name}${size ? ` (${size})` : ""} quantity increased.`,
      visibilityTime: 1000,
    });
  };

  const empty = items.length === 0;

  return (
    <View style={styles.container}>
      {empty ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySub}>Add something from Iconic You ;)</Text>

          <Pressable
            onPress={() => navigation.navigate("Home")}
            style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
          >
            <Text style={styles.primaryBtnText}>Back to Home</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(i) => `${i.product.id}-${i.size ?? "default"}`}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const linePrice = item.product.price * item.quantity; // 3rd: functionality of adding or reducing/removing product quantity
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

                  {/* Info */}
                  <View style={styles.info}>
                    <Text numberOfLines={1} style={styles.name}>
                      {item.product.name}
                    </Text>
                    <Text style={styles.sub}>
                      {formatPeso(item.product.price)} × {item.quantity} ={" "}
                      <Text style={styles.linePrice}>{formatPeso(linePrice)}</Text>
                    </Text>
                    <Text style={styles.meta}>
                      Size: {sizeLabel} | Qty: {item.quantity}
                    </Text>
                  </View>

                  {/* Controls */}
                  <View style={styles.controls}>
                    <Pressable
                      onPress={() => onMinus(item.product.id, item.product.name, item.size)} // 3rd: Decrement
                      style={({ pressed }) => [styles.controlBtn, pressed && styles.pressed]}
                    >
                      <Text style={styles.controlText}>−</Text>
                    </Pressable>

                    <Text style={styles.qty}>{item.quantity}</Text>

                    <Pressable
                      onPress={() => onPlus(item.product.id, item.product.name, item.size)} // 3rd: Increment
                      style={({ pressed }) => [styles.controlBtn, pressed && styles.pressed]}
                    >
                      <Text style={styles.controlText}>+</Text>
                    </Pressable>
                  </View>
                </View>
              );
            }}
          />

         
          <View style={styles.footer}>
            <View style={styles.totalBox}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatPeso(totalPrice)}</Text>
              <Text style={styles.totalMeta}>{totalItems} item(s)</Text>
            </View>

            <Pressable
              onPress={() => navigation.navigate("Checkout")}
              style={({ pressed }) => [styles.checkoutBtn, pressed && styles.pressed]}
            >
              <Text style={styles.checkoutBtnText}>Go to Checkout</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}
