import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppButton } from '@/components/AppButton';
import { INITIAL_AI_TOOLS } from '@/constants/catalog';
import { DIFFICULTY_LABELS, PRICING_LABELS } from '@/constants/tasks';
import { palette, radii, spacing, typography } from '@/theme/tokens';
import type { RootStackParamList } from '@/types/ui/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'ToolsList'>;

export function ToolsListScreen({ route, navigation }: Props) {
  const categoryId = route.params?.categoryId;
  const tools = categoryId
    ? INITIAL_AI_TOOLS.filter((t) => t.categories.includes(categoryId))
    : INITIAL_AI_TOOLS;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Herramientas recomendadas</Text>
      <Text style={styles.subtitle}>
        {categoryId
          ? `Mostrando opciones recomendadas para la categoría seleccionada (${tools.length}).`
          : 'Catálogo base de herramientas de IA verificadas.'}
      </Text>

      <View style={styles.list}>
        {tools.map((tool) => (
          <View key={tool.id} style={styles.card}>
            <Text style={styles.toolName}>{tool.name}</Text>
            <Text style={styles.tagline}>{tool.tagline}</Text>
            <Text style={styles.meta}>
              {PRICING_LABELS[tool.pricing]} · Nivel {DIFFICULTY_LABELS[tool.difficulty]}
            </Text>
          </View>
        ))}
      </View>

      <AppButton
        label="Acerca de Aidea"
        variant="secondary"
        onPress={() => navigation.navigate('About')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.md,
    backgroundColor: palette.background,
    flexGrow: 1,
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
  card: {
    backgroundColor: palette.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    gap: spacing.xs,
  },
  toolName: {
    ...typography.titleMd,
    color: palette.textPrimary,
  },
  tagline: {
    ...typography.bodySm,
    color: palette.textSecondary,
  },
  meta: {
    ...typography.caption,
    color: palette.brandPrimary,
    marginTop: spacing.xs,
  },
});
