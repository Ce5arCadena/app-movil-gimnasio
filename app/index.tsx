// Pantalla de prueba de T0: se reemplaza cuando exista el acceso (T3).
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { env } from '../src/core/config/env';

export default function ApiCheckScreen() {
  const [result, setResult] = useState('Sin probar');

  async function checkApi() {
    setResult('Probando...');
    try {
      const response = await fetch(`${env.apiUrl}/me/profile`, {
        headers: { Accept: 'application/json' },
      });
      setResult(`La API respondió (HTTP ${response.status})`);
    } catch {
      setResult('No se pudo alcanzar la API');
    }
  }

  return (
    <View className="flex-1 items-center justify-center gap-md bg-bg p-lg">
      <Text className="font-sans-semibold text-xl text-ink">App de socios</Text>
      <Text className="font-sans text-ink-soft">
        {env.appEnv} · {env.apiUrl}
      </Text>
      <Pressable onPress={checkApi} className="rounded-full bg-primary px-lg py-sm">
        <Text className="font-sans-medium text-primary-ink">Probar API</Text>
      </Pressable>
      <Text className="font-sans text-ink">{result}</Text>
    </View>
  );
}
