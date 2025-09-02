// styles/globalStyles.js
import { StyleSheet } from 'react-native';

export const colors = {
  // Primary Colors
  primary: '#007bff',
  primaryDark: '#0056b3',
  primaryLight: '#e7f3ff',
  
  // Secondary Colors
  secondary: '#6c757d',
  secondaryLight: '#f8f9fa',
  
  // Success Colors
  success: '#28a745',
  successLight: '#d4edda',
  
  // Danger Colors
  danger: '#dc3545',
  dangerLight: '#f8d7da',
  
  // Warning Colors
  warning: '#ffc107',
  warningLight: '#fff3cd',
  
  // Favorite Colors
  favorite: '#ff6b6b',
  favoriteLight: '#ffe6e6',
  
  // Text Colors
  textPrimary: '#333',
  textSecondary: '#666',
  textLight: '#999',
  textWhite: '#fff',
  
  // Background Colors
  background: '#f8f9fa',
  backgroundWhite: '#fff',
  backgroundDark: '#1a1a1a',
  
  // Border Colors
  border: '#ddd',
  borderLight: '#f0f0f0',
  
  // Chuck Norris Brand Colors
  chuckGold: '#ffc107',
  chuckDark: '#1a1a1a',
};

export const fonts = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    huge: 36,
    massive: 80,
  },
  weights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

export const spacing = {
  xs: 5,
  sm: 10,
  md: 15,
  lg: 20,
  xl: 25,
  xxl: 30,
  xxxl: 40,
  huge: 50,
  massive: 80,
};

export const borderRadius = {
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  xxl: 15,
  round: 25,
};

export const shadows = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  heavy: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
};

// Common component styles
export const globalStyles = StyleSheet.create({
  // Container Styles
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  safeArea: {
    flex: 1,
    backgroundColor: colors.backgroundWhite,
  },
  
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  
  // Text Styles
  heading1: {
    fontSize: fonts.sizes.huge,
    fontWeight: fonts.weights.bold,
    color: colors.textPrimary,
  },
  
  heading2: {
    fontSize: fonts.sizes.xxxl,
    fontWeight: fonts.weights.bold,
    color: colors.textPrimary,
  },
  
  heading3: {
    fontSize: fonts.sizes.xxl,
    fontWeight: fonts.weights.semibold,
    color: colors.textPrimary,
  },
  
  bodyText: {
    fontSize: fonts.sizes.md,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  
  captionText: {
    fontSize: fonts.sizes.sm,
    color: colors.textSecondary,
  },
  
  // Button Styles
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.medium,
  },
  
  primaryButtonText: {
    color: colors.textWhite,
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.semibold,
  },
  
  secondaryButton: {
    backgroundColor: colors.secondary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.light,
  },
  
  secondaryButtonText: {
    color: colors.textWhite,
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.medium,
  },
  
  // Card Styles
  card: {
    backgroundColor: colors.backgroundWhite,
    borderRadius: borderRadius.xxl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.medium,
  },
  
  cardWithBorder: {
    backgroundColor: colors.backgroundWhite,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    ...shadows.light,
  },
  
  // Input Styles
  textInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fonts.sizes.md,
    backgroundColor: colors.secondaryLight,
    color: colors.textPrimary,
  },
  
  // Layout Styles
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  rowSpaceBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Spacing Styles
  marginBottomSm: { marginBottom: spacing.sm },
  marginBottomMd: { marginBottom: spacing.md },
  marginBottomLg: { marginBottom: spacing.lg },
  marginBottomXl: { marginBottom: spacing.xl },
  
  paddingHorizontalMd: { paddingHorizontal: spacing.md },
  paddingHorizontalLg: { paddingHorizontal: spacing.lg },
  paddingVerticalMd: { paddingVertical: spacing.md },
  paddingVerticalLg: { paddingVertical: spacing.lg },
});

export default {
  colors,
  fonts,
  spacing,
  borderRadius,
  shadows,
  globalStyles,
};