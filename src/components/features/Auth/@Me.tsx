'use client';
import { useEffect, useRef } from 'react';
import { useProfileDetailStore } from '@/stores';

type MeProp = {
  children: React.ReactNode;
};

export function Me({ children }: MeProp) {
  const setUserProfile = useProfileDetailStore(state => state.setUser);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) {
      return;
    }
    hasFetched.current = true;

    const fetchUserProfile = async () => {
      try {
        const [res] = await Promise.all([
          fetch(window.location.href, {
            headers: {
              'Non-Browser': new Date().toISOString(),
            },
          }),
        ]);

        const userProfile = res.headers.get('x-user-profile');
        if (userProfile) {
          const binaryUserProfileDataString = atob(userProfile);
          const bytesOfUserProfileData = new Uint8Array(
            binaryUserProfileDataString.length,
          );
          for (let i = 0; i < binaryUserProfileDataString.length; i++) {
            bytesOfUserProfileData[i]
              = binaryUserProfileDataString.charCodeAt(i);
          }
          const userProfileDataDecoder = new TextDecoder('utf-8');
          const userProfileDataDecoded = userProfileDataDecoder.decode(
            bytesOfUserProfileData,
          );
          setUserProfile(JSON.parse(userProfileDataDecoded));
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    fetchUserProfile();
  }, [setUserProfile]);

  return <>{children}</>;
}
