import { IconTile, Text } from '@/shared/ui';

type PasswordFormIntroProps = {
  title: string;
  subtitle: string;
};

// Encabezado de los formularios de contraseña que no se abren desde otra pantalla de la app.
export function PasswordFormIntro({ title, subtitle }: PasswordFormIntroProps) {
  return (
    <>
      <IconTile name="lock" />
      <Text role="screenTitle" accessibilityRole="header">
        {title}
      </Text>
      <Text color="ink-soft">{subtitle}</Text>
    </>
  );
}
