import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { CartItemCard } from '@/components/CartItemCard';
import { CustomButton } from '@/components/CustomButton';
import { EmptyState } from '@/components/EmptyState';
import { Colors, Shadows, Spacing, Typography } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { formatPrice } from '@/utils/formatters';
import { router } from 'expo-router';

export default function CartScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();

    const total = getCartTotal();

    if (cart.length === 0) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <EmptyState
                    icon="cart-outline"
                    title="Your Cart is Empty"
                    message="Add some products to your cart to get started"
                    actionLabel="Browse Products"
                    onAction={() => router.push('/')}
                />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <FlatList
                data={cart}
                renderItem={({ item }) => (
                    <CartItemCard
                        item={item}
                        onUpdateQuantity={updateQuantity}
                        onRemove={removeFromCart}
                    />
                )}
                keyExtractor={(item) => item.product.id.toString()}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
            <View style={[styles.footer, { backgroundColor: colors.backgroundCard }, Shadows.lg]}>
                <View style={styles.totalContainer}>
                    <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
                    <Text style={[styles.totalAmount, { color: colors.primary }]}>
                        {formatPrice(total)}
                    </Text>
                </View>
                <CustomButton
                    title="Proceed to Checkout"
                    onPress={() => router.push('/checkout')}
                    size="large"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listContent: {
        paddingVertical: Spacing.md,
        paddingBottom: 120,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: Spacing.lg,
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    totalLabel: {
        fontSize: Typography.fontSize.lg,
        fontWeight: Typography.fontWeight.semibold,
    },
    totalAmount: {
        fontSize: Typography.fontSize.xxl,
        fontWeight: Typography.fontWeight.bold,
    },
});
