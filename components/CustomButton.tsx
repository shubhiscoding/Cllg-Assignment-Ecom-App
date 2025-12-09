import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import {
    ActivityIndicator,
    Text,
    TextStyle,
    TouchableOpacity,
    ViewStyle
} from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'outline';
type ButtonSize = 'small' | 'medium' | 'large';

interface CustomButtonProps {
    title: string;
    onPress: () => void;
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'medium',
    loading = false,
    disabled = false,
    style,
}) => {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const getButtonStyle = (): ViewStyle => {
        const baseStyle: ViewStyle = {
            borderRadius: BorderRadius.md,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
        };

        // Size
        const sizeStyles: Record<ButtonSize, ViewStyle> = {
            small: { paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md },
            medium: { paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg },
            large: { paddingVertical: Spacing.lg, paddingHorizontal: Spacing.xl },
        };

        // Variant
        const variantStyles: Record<ButtonVariant, ViewStyle> = {
            primary: { backgroundColor: colors.primary },
            secondary: { backgroundColor: colors.secondary },
            outline: {
                backgroundColor: 'transparent',
                borderWidth: 2,
                borderColor: colors.primary,
            },
        };

        // Disabled state
        const disabledStyle: ViewStyle = disabled || loading ? { opacity: 0.5 } : {};

        return {
            ...baseStyle,
            ...sizeStyles[size],
            ...variantStyles[variant],
            ...disabledStyle,
        };
    };

    const getTextStyle = (): TextStyle => {
        const baseStyle: TextStyle = {
            fontWeight: Typography.fontWeight.semibold,
        };

        const sizeStyles: Record<ButtonSize, TextStyle> = {
            small: { fontSize: Typography.fontSize.sm },
            medium: { fontSize: Typography.fontSize.md },
            large: { fontSize: Typography.fontSize.lg },
        };

        const variantStyles: Record<ButtonVariant, TextStyle> = {
            primary: { color: '#FFFFFF' },
            secondary: { color: '#FFFFFF' },
            outline: { color: colors.primary },
        };

        return {
            ...baseStyle,
            ...sizeStyles[size],
            ...variantStyles[variant],
        };
    };

    return (
        <TouchableOpacity
            style={[getButtonStyle(), style]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.7}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'outline' ? colors.primary : '#FFFFFF'} />
            ) : (
                <Text style={getTextStyle()}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};
