import { Image } from 'expo-image';

import { useAccount } from '@/data/account';
import { colors } from '@/theme/colors';

const pictures = {
  male: require('@/assets/images/avatar-male.png'),
  female: require('@/assets/images/avatar-female.png'),
};

// The user's round picture, male or female as they chose.
export function ProfilePicture({ size }: { size: number }) {
  const { gender } = useAccount();

  return (
    <Image
      source={pictures[gender]}
      accessible={false}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.brand.orange,
      }}
    />
  );
}
