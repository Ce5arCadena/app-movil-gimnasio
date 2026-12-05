import { View } from 'react-native';

import { AttendanceCard, AttendanceFab } from '@/features/attendance';
import { ScrollScreen } from '@/shared/ui';

import { AccountActions } from '../components/AccountActions';
import { MembershipSection } from '../components/MembershipSection';

export function HomeScreen() {
  return (
    // El botón y el aviso flotan fuera del scroll; esta vista les da toda la pantalla como referencia.
    // "fab" deja abajo el sitio del botón, aunque a veces no se muestre, para que el contenido no salte.
    <View className="flex-1">
      <ScrollScreen bottom="fab">
        <AttendanceCard />
        <MembershipSection />
        <AccountActions />
      </ScrollScreen>
      <AttendanceFab />
    </View>
  );
}
