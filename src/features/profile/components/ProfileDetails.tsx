import { Fragment } from 'react';

import { Card } from '@/shared/ui';

import { getProfileDetails } from '../profile-details';
import type { Profile } from '../types';
import { ProfileDetailRow } from './ProfileDetailRow';
import { RowDivider } from './RowDivider';

export function ProfileDetails({ profile }: { profile: Profile }) {
  return (
    <Card layout="rows">
      {getProfileDetails(profile).map((detail, index) => (
        <Fragment key={detail.label}>
          {index > 0 ? <RowDivider /> : null}
          <ProfileDetailRow {...detail} />
        </Fragment>
      ))}
    </Card>
  );
}
