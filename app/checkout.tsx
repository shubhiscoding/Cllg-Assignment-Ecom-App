import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { CartItemCard } from '@/components/CartItemCard';
import { CustomButton } from '@/components/CustomButton';
import { CustomInput } from '@/components/CustomInput';
import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useOrders } from '@/hooks/useOrders';
import { Order } from '@/types';
import { formatPrice } from '@/utils/formatters';
import { validateAddress, validateName, validatePhone } from '@/utils/validators';

interface FormData {
    name: string;
    phone: string;
    address: string;
}

interface FormErrors {
    name?: string;
    phone?: string;
    address?: string;
}

export default function CheckoutScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { cart, getCartTotal, clearCart, updateQuantity, removeFromCart } = useCart();
    const { saveOrder } = useOrders();

    const [formData, setFormData] = useState<FormData>({
        name: '',
        phone: '',
        address: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [submitting, setSubmitting] = useState(false);

    const total = getCartTotal();

    const handleInputChange = (field: keyof FormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        const nameValidation = validateName(formData.name);
        if (!nameValidation.isValid) {
            newErrors.name = nameValidation.error;
        }

        const phoneValidation = validatePhone(formData.phone);
        if (!phoneValidation.isValid) {
            newErrors.phone = phoneValidation.error;
        }

        const addressValidation = validateAddress(formData.address);
        if (!addressValidation.isValid) {
            newErrors.address = addressValidation.error;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handlePlaceOrder = async () => {
        if (!validateForm()) {
            Alert.alert('Validation Error', 'Please fill in all required fields correctly');
            return;
        }

        if (cart.length === 0) {
            Alert.alert('Error', 'Your cart is empty');
            return;
        }

        setSubmitting(true);

        try {
            const order: Order = {
                id: Date.now().toString(),
                items: cart,
                total,
                customerInfo: {
                    name: formData.name.trim(),
                    phone: formData.phone.trim(),
                    address: formData.address.trim(),
                },
                date: new Date().toISOString(),
            };

            await saveOrder(order);
            await clearCart();

            Alert.alert(
                'Order Placed Successfully! 🎉',
                `Thank you for your order, ${formData.name}! Your order has been confirmed.`,
                [
                    {
                        text: 'View Orders',
                        onPress: () => {
                            router.replace('/(tabs)/orders');
                        },
                    },
                ]
            );
        } catch (error) {
            Alert.alert('Error', 'Failed to place order. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                style={[styles.scrollView, { backgroundColor: colors.background }]}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Order Summary</Text>
                    {cart.map((item) => (
                        <CartItemCard
                            key={item.product.id}
                            item={item}
                            onUpdateQuantity={updateQuantity}
                            onRemove={removeFromCart}
                        />
                    ))}
                    <View style={[styles.totalContainer, { backgroundColor: colors.backgroundCard }]}>
                        <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
                        <Text style={[styles.totalAmount, { color: colors.primary }]}>
                            {formatPrice(total)}
                        </Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>
                        Delivery Information
                    </Text>
                    <CustomInput
                        label="Full Name *"
                        value={formData.name}
                        onChangeText={(value) => handleInputChange('name', value)}
                        placeholder="Enter your full name"
                        error={errors.name}
                    />
                    <CustomInput
                        label="Phone Number *"
                        value={formData.phone}
                        onChangeText={(value) => handleInputChange('phone', value)}
                        placeholder="Enter your phone number"
                        keyboardType="phone-pad"
                        error={errors.phone}
                    />
                    <CustomInput
                        label="Delivery Address *"
                        value={formData.address}
                        onChangeText={(value) => handleInputChange('address', value)}
                        placeholder="Enter your complete delivery address"
                        multiline
                        error={errors.address}
                    />
                </View>

                <View style={styles.buttonContainer}>
                    <CustomButton
                        title={`Place Order - ${formatPrice(total)}`}
                        onPress={handlePlaceOrder}
                        loading={submitting}
                        disabled={cart.length === 0}
                        size="large"
                    />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    section: {
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        fontSize: Typography.fontSize.xl,
        fontWeight: Typography.fontWeight.bold,
        marginHorizontal: Spacing.lg,
        marginTop: Spacing.lg,
        marginBottom: Spacing.md,
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginHorizontal: Spacing.lg,
        marginTop: Spacing.md,
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
    },
    totalLabel: {
        fontSize: Typography.fontSize.lg,
        fontWeight: Typography.fontWeight.semibold,
    },
    totalAmount: {
        fontSize: Typography.fontSize.xxl,
        fontWeight: Typography.fontWeight.bold,
    },
    buttonContainer: {
        padding: Spacing.lg,
        paddingBottom: Spacing.xxl,
    },
});
