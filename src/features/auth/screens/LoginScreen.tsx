import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { space, useMotion } from '@/shared/theme';
import { Banner, keyboardBehavior, Text, WaveHeader } from '@/shared/ui';

import { BrandMark } from '../components/BrandMark';
import { LoginForm } from '../components/LoginForm';
import { useLogin } from '../hooks/useLogin';
import { LOGIN_TITLE, SESSION_CLOSED_TITLE } from '../messages';

export function LoginScreen() {
  const router = useRouter();
  const motion = useMotion();
  const insets = useSafeAreaInsets();
  const { submit, serverErrors, submissionId, notice, isSubmitting } = useLogin();

  return (
    <KeyboardAvoidingView behavior={keyboardBehavior} className="flex-1 bg-surface">
      <ScrollView
        keyboardShouldPersistTaps="handled"
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <WaveHeader>
          <Animated.View
            entering={motion.enter(0)}
            style={{ position: 'absolute', left: space.lg, top: insets.top + space.md }}
          >
            <BrandMark size="small" />
          </Animated.View>
        </WaveHeader>
        <Animated.View
          entering={motion.enter(1)}
          className="flex-1 gap-md bg-surface px-lg"
          style={{ paddingBottom: insets.bottom + space.xl }}
        >
          <View className="gap-sm">
            <Text role="screenTitle" accessibilityRole="header">
              {LOGIN_TITLE}
            </Text>
            <View className="h-xs w-touch rounded-full bg-accent-600" />
          </View>
          {notice ? (
            <Banner tone={notice.tone} title={SESSION_CLOSED_TITLE} message={notice.message} />
          ) : null}
          <LoginForm
            serverErrors={serverErrors}
            submissionId={submissionId}
            isSubmitting={isSubmitting}
            onSubmit={submit}
            onForgotPassword={() => router.push('/forgot-password')}
          />
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
