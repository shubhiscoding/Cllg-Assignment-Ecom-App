import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { OrderCard } from '@/components/OrderCard';
import { Colors, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useOrders } from '@/hooks/useOrders';
import { router } from 'expo-router';

export default function OrdersScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { orders, loading } = useOrders();

    if (loading) {
        return <LoadingSpinner text="Loading orders..." />;
    }

    if (orders.length === 0) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <EmptyState
                    icon="receipt-outline"
                    title="No Orders Yet"
                    message="Your order history will appear here after you make your first purchase"
                    actionLabel="Start Shopping"
                    onAction={() => router.push('/')}
                />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <FlatList
                data={orders}
                renderItem={({ item }) => <OrderCard order={item} />}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listContent: {
        paddingVertical: Spacing.md,
    },
});
