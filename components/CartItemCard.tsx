import { BorderRadius, Colors, Shadows, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { CartItem } from '@/types';
import { formatPrice } from '@/utils/formatters';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CartItemCardProps {
    item: CartItem;
    onUpdateQuantity: (productId: number, quantity: number) => void;
    onRemove: (productId: number) => void;
}

export const CartItemCard: React.FC<CartItemCardProps> = ({
    item,
    onUpdateQuantity,
    onRemove,
}) => {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { product, quantity } = item;
    const subtotal = product.price * quantity;

    return (
        <View style={[styles.card, { backgroundColor: colors.backgroundCard }, Shadows.sm]}>
            <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
                        {product.title}
                    </Text>
                    <TouchableOpacity
                        onPress={() => onRemove(product.id)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <Ionicons name="trash-outline" size={20} color={colors.error} />
                    </TouchableOpacity>
                </View>
                <Text style={[styles.price, { color: colors.textSecondary }]}>
                    {formatPrice(product.price)} each
                </Text>
                <View style={styles.footer}>
                    <View style={styles.quantityContainer}>
                        <TouchableOpacity
                            style={[styles.quantityButton, { borderColor: colors.border }]}
                            onPress={() => onUpdateQuantity(product.id, quantity - 1)}
                        >
                            <Ionicons name="remove" size={18} color={colors.text} />
                        </TouchableOpacity>
                        <Text style={[styles.quantity, { color: colors.text }]}>{quantity}</Text>
                        <TouchableOpacity
                            style={[styles.quantityButton, { borderColor: colors.border }]}
                            onPress={() => onUpdateQuantity(product.id, quantity + 1)}
                        >
                            <Ionicons name="add" size={18} color={colors.text} />
                        </TouchableOpacity>
                    </View>
                    <Text style={[styles.subtotal, { color: colors.primary }]}>
                        {formatPrice(subtotal)}
                    </Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        padding: Spacing.md,
        marginHorizontal: Spacing.md,
        marginVertical: Spacing.sm,
        borderRadius: BorderRadius.lg,
    },
    image: {
        width: 80,
        height: 80,
        marginRight: Spacing.md,
    },
    content: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.xs,
    },
    title: {
        flex: 1,
        fontSize: Typography.fontSize.md,
        fontWeight: Typography.fontWeight.semibold,
        marginRight: Spacing.sm,
    },
    price: {
        fontSize: Typography.fontSize.sm,
        marginBottom: Spacing.sm,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityButton: {
        width: 32,
        height: 32,
        borderRadius: BorderRadius.sm,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantity: {
        marginHorizontal: Spacing.md,
        fontSize: Typography.fontSize.md,
        fontWeight: Typography.fontWeight.semibold,
        minWidth: 30,
        textAlign: 'center',
    },
    subtotal: {
        fontSize: Typography.fontSize.lg,
        fontWeight: Typography.fontWeight.bold,
    },
});
