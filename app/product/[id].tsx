import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { CustomButton } from '@/components/CustomButton';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useProduct } from '@/hooks/useProduct';
import { formatPrice } from '@/utils/formatters';

export default function ProductDetailsScreen() {
    const { id } = useLocalSearchParams();
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { product, loading, error } = useProduct(Number(id));
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);

    const handleAddToCart = async () => {
        if (!product) return;

        setAdding(true);
        try {
            addToCart(product, quantity);
            Alert.alert(
                'Added to Cart',
                `${quantity} ${quantity === 1 ? 'item' : 'items'} added to your cart`,
                [
                    { text: 'Continue Shopping', style: 'cancel' },
                    { text: 'View Cart', onPress: () => router.push('/(tabs)/cart') },
                ]
            );
            setQuantity(1);
        } catch (err) {
            Alert.alert('Error', 'Failed to add item to cart');
        } finally {
            setAdding(false);
        }
    };

    if (loading) {
        return <LoadingSpinner text="Loading product..." />;
    }

    if (error || !product) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <Text style={[styles.errorText, { color: colors.error }]}>
                    {error || 'Product not found'}
                </Text>
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={[styles.imageContainer, { backgroundColor: colors.backgroundCard }]}>
                    <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
                </View>

                <View style={styles.content}>
                    <Text style={[styles.category, { color: colors.textSecondary }]}>
                        {product.category.toUpperCase()}
                    </Text>
                    <Text style={[styles.title, { color: colors.text }]}>{product.title}</Text>
                    <Text style={[styles.price, { color: colors.primary }]}>
                        {formatPrice(product.price)}
                    </Text>

                    <View style={[styles.divider, { backgroundColor: colors.border }]} />

                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Description</Text>
                    <Text style={[styles.description, { color: colors.textSecondary }]}>
                        {product.description}
                    </Text>

                    <View style={[styles.divider, { backgroundColor: colors.border }]} />

                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Quantity</Text>
                    <View style={styles.quantityContainer}>
                        <TouchableOpacity
                            style={[styles.quantityButton, { borderColor: colors.border }]}
                            onPress={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                            <Ionicons name="remove" size={24} color={colors.text} />
                        </TouchableOpacity>
                        <Text style={[styles.quantity, { color: colors.text }]}>{quantity}</Text>
                        <TouchableOpacity
                            style={[styles.quantityButton, { borderColor: colors.border }]}
                            onPress={() => setQuantity(quantity + 1)}
                        >
                            <Ionicons name="add" size={24} color={colors.text} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            <View style={[styles.footer, { backgroundColor: colors.backgroundCard }]}>
                <CustomButton
                    title={`Add to Cart - ${formatPrice(product.price * quantity)}`}
                    onPress={handleAddToCart}
                    loading={adding}
                    size="large"
                    style={styles.addButton}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    imageContainer: {
        width: '100%',
        height: 400,
        padding: Spacing.xl,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    content: {
        padding: Spacing.lg,
    },
    category: {
        fontSize: Typography.fontSize.sm,
        fontWeight: Typography.fontWeight.semibold,
        letterSpacing: 1,
        marginBottom: Spacing.xs,
    },
    title: {
        fontSize: Typography.fontSize.xl,
        fontWeight: Typography.fontWeight.bold,
        marginBottom: Spacing.sm,
        lineHeight: Typography.fontSize.xl * Typography.lineHeight.tight,
    },
    price: {
        fontSize: Typography.fontSize.xxl,
        fontWeight: Typography.fontWeight.bold,
        marginBottom: Spacing.md,
    },
    divider: {
        height: 1,
        marginVertical: Spacing.lg,
    },
    sectionTitle: {
        fontSize: Typography.fontSize.lg,
        fontWeight: Typography.fontWeight.semibold,
        marginBottom: Spacing.sm,
    },
    description: {
        fontSize: Typography.fontSize.md,
        lineHeight: Typography.fontSize.md * Typography.lineHeight.relaxed,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.xxl,
    },
    quantityButton: {
        width: 48,
        height: 48,
        borderRadius: BorderRadius.md,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantity: {
        marginHorizontal: Spacing.xl,
        fontSize: Typography.fontSize.xl,
        fontWeight: Typography.fontWeight.bold,
        minWidth: 40,
        textAlign: 'center',
    },
    footer: {
        padding: Spacing.lg,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    addButton: {
        width: '100%',
    },
    errorText: {
        fontSize: Typography.fontSize.lg,
        textAlign: 'center',
        marginTop: Spacing.xxl,
    },
});
