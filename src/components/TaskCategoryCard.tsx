import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { TaskCategoryOption } from '@/constants/tasks';
import { accessibility, palette, radii, spacing, typography } from '@/theme/tokens';

interface TaskCategoryCardProps {
  category: TaskCategoryOption;
  selected?: boolean;
  onPress: (category: TaskCategoryOption) => void;
}

export function TaskCategoryCard({ category, selected = false, onPress }: TaskCategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`${category.label}. ${category.description}`}
      onPress={() => onPress(category)}
      style={({ pressed }) => [
        styles.card,
        selected && styles.cardSelected,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.headerRow}>
        <Text style={[styles.title, selected && styles.titleSelected]}>{category.label}</Text>
      </View>
      <Text style={styles.description}>{category.description}</Text>
      <Text style={styles.example}>Ejemplo: {category.exampleNeed}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: accessibility.minTouchTarget,
    backgroundColor: palette.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    gap: spacing.xs,
  },
  cardSelected: {
    backgroundColor: palette.accentSoft,
    borderColor: palette.brandPrimary,
  },
  cardPressed: {
    opacity: 0.9,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    ...typography.titleMd,
    color: palette.textPrimary,
  },
  titleSelected: {
    color: palette.brandPrimaryDark,
  },
  description: {
    ...typography.bodySm,
    color: palette.textSecondary,
  },
  example: {
    ...typography.caption,
    color: palette.textMuted,
    marginTop: spacing.xs,
  },
});
