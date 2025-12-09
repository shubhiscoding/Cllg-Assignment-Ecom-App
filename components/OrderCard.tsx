import { BorderRadius, Colors, Shadows, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Order } from '@/types';
import { formatDate, formatPrice } from '@/utils/formatters';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface OrderCardProps {
    order: Order;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const [expanded, setExpanded] = useState(false);

    const itemCount = order.items.reduce((count, item) => count + item.quantity, 0);

    return (
        <View style={[styles.card, { backgroundColor: colors.backgroundCard }, Shadows.sm]}>
            <TouchableOpacity
                onPress={() => setExpanded(!expanded)}
                activeOpacity={0.7}
            >
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text style={[styles.orderId, { color: colors.text }]}>
                            Order #{order.id.slice(0, 8)}
                        </Text>
                        <Text style={[styles.date, { color: colors.textSecondary }]}>
                            {formatDate(order.date)}
                        </Text>
                    </View>
                    <Ionicons
                        name={expanded ? 'chevron-up' : 'chevron-down'}
                        size={24}
                        color={colors.textSecondary}
                    />
                </View>
                <View style={styles.summary}>
                    <View style={styles.summaryItem}>
                        <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                            Items
                        </Text>
                        <Text style={[styles.summaryValue, { color: colors.text }]}>
                            {itemCount}
                        </Text>
                    </View>
                    <View style={styles.summaryItem}>
                        <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                            Total
                        </Text>
                        <Text style={[styles.summaryValue, { color: colors.primary }]}>
                            {formatPrice(order.total)}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>

            {expanded && (
                <View style={[styles.details, { borderTopColor: colors.border }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>
                        Customer Information
                    </Text>
                    <View style={styles.customerInfo}>
                        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                            {order.customerInfo.name}
                        </Text>
                        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                            {order.customerInfo.phone}
                        </Text>
                        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                            {order.customerInfo.address}
                        </Text>
                    </View>

                    <Text style={[styles.sectionTitle, { color: colors.text }]}>
                        Items Ordered
                    </Text>
                    {order.items.map((item, index) => (
                        <View key={index} style={styles.item}>
                            <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>
                                {item.product.title}
                            </Text>
                            <Text style={[styles.itemDetail, { color: colors.textSecondary }]}>
                                {item.quantity} × {formatPrice(item.product.price)}
                            </Text>
                        </View>
                    ))}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        marginHorizontal: Spacing.md,
        marginVertical: Spacing.sm,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.md,
    },
    headerLeft: {
        flex: 1,
    },
    orderId: {
        fontSize: Typography.fontSize.md,
        fontWeight: Typography.fontWeight.semibold,
        marginBottom: Spacing.xs / 2,
    },
    date: {
        fontSize: Typography.fontSize.sm,
    },
    summary: {
        flexDirection: 'row',
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.md,
    },
    summaryItem: {
        flex: 1,
    },
    summaryLabel: {
        fontSize: Typography.fontSize.sm,
        marginBottom: Spacing.xs / 2,
    },
    summaryValue: {
        fontSize: Typography.fontSize.lg,
        fontWeight: Typography.fontWeight.semibold,
    },
    details: {
        borderTopWidth: 1,
        padding: Spacing.md,
    },
    sectionTitle: {
        fontSize: Typography.fontSize.md,
        fontWeight: Typography.fontWeight.semibold,
        marginTop: Spacing.sm,
        marginBottom: Spacing.sm,
    },
    customerInfo: {
        marginBottom: Spacing.md,
    },
    infoText: {
        fontSize: Typography.fontSize.sm,
        marginBottom: Spacing.xs / 2,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: Spacing.xs,
    },
    itemName: {
        flex: 1,
        fontSize: Typography.fontSize.sm,
        marginRight: Spacing.sm,
    },
    itemDetail: {
        fontSize: Typography.fontSize.sm,
    },
});
