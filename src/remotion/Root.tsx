import React from 'react';
import { Composition } from 'remotion';
import { WeddingInvitationComp } from './WeddingInvitationComp';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WeddingInvitation"
        component={WeddingInvitationComp}
        durationInFrames={1500} // 50 seconds at 30 FPS (12 scenes)
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
    </>
  );
};
