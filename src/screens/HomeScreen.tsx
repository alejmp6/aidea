import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppButton } from '@/components/AppButton';
import { TaskCategoryCard } from '@/components/TaskCategoryCard';
import type { TaskCategoryOption } from '@/constants/tasks';
import { TASK_CATEGORIES } from '@/constants/tasks';
import { palette, radii, spacing, typography } from '@/theme/tokens';
import type { TaskCategoryId } from '@/types/domain/tool';
import type { RootStackParamList } from '@/types/ui/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<TaskCategoryId | null>(null);

  const handleSelectCategory = (category: TaskCategoryOption) => {
    setSelectedCategoryId((prev) => (prev === category.id ? null : category.id));
  };

  const selectedCategory = TASK_CATEGORIES.find((item) => item.id === selectedCategoryId);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.brand}>Aidea</Text>
          <Text style={styles.heading}>¿Qué quieres hacer hoy con inteligencia artificial?</Text>
          <Text style={styles.subtitle}>
            Elige una tarea cotidiana para encontrar herramientas adecuadas y mejorar tus
            instrucciones sin complicaciones técnicas.
          </Text>
        </View>

        <View style={styles.list}>
          {TASK_CATEGORIES.map((category) => (
            <TaskCategoryCard
              key={category.id}
              category={category}
              selected={category.id === selectedCategoryId}
              onPress={handleSelectCategory}
            />
          ))}
        </View>

        {selectedCategory ? (
          <View style={styles.selectionBanner}>
            <Text style={styles.selectionLabel}>Categoría seleccionada:</Text>
            <Text style={styles.selectionValue}>{selectedCategory.label}</Text>
          </View>
        ) : null}

        <View style={styles.actions}>
          <AppButton
            label={
              selectedCategory
                ? `Ver herramientas de ${selectedCategory.label}`
                : 'Ver catálogo de herramientas'
            }
            onPress={() =>
              navigation.navigate(
                'ToolsList',
                selectedCategoryId ? { categoryId: selectedCategoryId } : undefined
              )
            }
          />

          <AppButton
            label="Acerca de Aidea"
            variant="secondary"
            onPress={() => navigation.navigate('About')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  container: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  hero: {
    gap: spacing.xs,
  },
  brand: {
    ...typography.caption,
    color: palette.brandPrimary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  heading: {
    ...typography.titleLg,
    color: palette.textPrimary,
  },
  subtitle: {
    ...typography.bodySm,
    color: palette.textSecondary,
  },
  list: {
    gap: spacing.sm,
  },
  selectionBanner: {
    backgroundColor: palette.surfaceMuted,
    borderRadius: radii.sm,
    padding: spacing.md,
    gap: spacing.xs,
  },
  selectionLabel: {
    ...typography.caption,
    color: palette.textMuted,
  },
  selectionValue: {
    ...typography.titleMd,
    color: palette.textPrimary,
  },
  actions: {
    gap: spacing.sm,
  },
});
