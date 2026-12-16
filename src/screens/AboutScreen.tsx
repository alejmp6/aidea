import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppButton } from '@/components/AppButton';
import { palette, radii, spacing, typography } from '@/theme/tokens';
import type { RootStackParamList } from '@/types/ui/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'About'>;

export function AboutScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Acerca de Aidea</Text>
      <View style={styles.card}>
        <Text style={styles.body}>
          Aidea es una aplicación multiplataforma diseñada para ayudar a cualquier persona a
          encontrar herramientas de inteligencia artificial adecuadas para tareas cotidianas y
          mejorar la redacción de sus instrucciones (prompts) de forma sencilla y accesible.
        </Text>
        <Text style={styles.meta}>Versión base · Arquitectura Fase 4 (DAM)</Text>
      </View>

      <AppButton label="Volver al inicio" onPress={() => navigation.popToTop()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    gap: spacing.md,
    backgroundColor: palette.background,
    flexGrow: 1,
  },
  heading: {
    ...typography.titleLg,
    color: palette.textPrimary,
  },
  card: {
    backgroundColor: palette.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  body: {
    ...typography.body,
    color: palette.textSecondary,
  },
  meta: {
    ...typography.caption,
    color: palette.textMuted,
  },
});
