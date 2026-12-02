import { AttendanceCard } from '@/features/attendance';
import { ScrollScreen } from '@/shared/ui';

import { AccountActions } from '../components/AccountActions';
import { MembershipSection } from '../components/MembershipSection';

export function HomeScreen() {
  return (
    <ScrollScreen>
      <AttendanceCard />
      <MembershipSection />
      <AccountActions />
    </ScrollScreen>
  );
}
