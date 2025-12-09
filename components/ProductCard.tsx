import { BorderRadius, Colors, Shadows, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Product } from '@/types';
import { formatPrice } from '@/utils/formatters';
import { router } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const handlePress = () => {
        router.push(`/product/${product.id}`);
    };

    return (
        <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.backgroundCard }, Shadows.md]}
            onPress={handlePress}
            activeOpacity={0.7}
        >
            <View style={styles.imageContainer}>
                <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
            </View>
            <View style={styles.content}>
                <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
                    {product.title}
                </Text>
                <Text style={[styles.category, { color: colors.textSecondary }]}>
                    {product.category}
                </Text>
                <View style={styles.footer}>
                    <Text style={[styles.price, { color: colors.primary }]}>
                        {formatPrice(product.price)}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flex: 1,
        margin: Spacing.sm,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
    },
    imageContainer: {
        width: '100%',
        height: 180,
        padding: Spacing.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    content: {
        padding: Spacing.md,
    },
    title: {
        fontSize: Typography.fontSize.md,
        fontWeight: Typography.fontWeight.semibold,
        marginBottom: Spacing.xs,
        lineHeight: Typography.fontSize.md * Typography.lineHeight.tight,
    },
    category: {
        fontSize: Typography.fontSize.sm,
        textTransform: 'capitalize',
        marginBottom: Spacing.sm,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: Typography.fontSize.lg,
        fontWeight: Typography.fontWeight.bold,
    },
});
