import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

export const VisaIcon = ({ size = 32 }: { size?: number }) => (
  <View style={{ width: size, height: size * 0.6 }}>
    <Svg width="100%" height="100%" viewBox="0 0 40 24">
      <Rect width="40" height="24" rx="4" fill="#1A1F71" />
      <Path
        d="M16.5 7h2.8l-1.8 10h-2.8l1.8-10zm7.5 0c-.9 0-1.6.5-1.6 1.2 0 1.1 1.5 1.5 1.5 2.3 0 .3-.3.6-.9.6-.8 0-1.3-.4-1.3-.4l-.2 1.3s.6.3 1.6.3c1 0 1.7-.5 1.7-1.3 0-1.1-1.5-1.6-1.5-2.3 0-.2.2-.5.8-.5.5 0 1 .2 1 .2l.2-1.2s-.5-.2-1.3-.2zm4.5 0h-2.2c-.5 0-.9.3-1.1.7l-3.1 7.3h2.8s.5-1.2.6-1.5h3.4c.1.3.3 1.5.3 1.5h2.5l-2.2-10zm-1.9 6.5c.2-.5 1.1-2.8 1.1-2.8s.2-.5.3-.8l.2.9s.5 2.4.6 2.7h-2.2zm-11.1-6.5l-2.7 6.8-.3-1.4c-.5-1.6-2-3.3-3.7-4.2l2.5 8.8h2.8l4.2-10h-2.8z"
        fill="white"
      />
    </Svg>
  </View>
);

export const MastercardIcon = ({ size = 32 }: { size?: number }) => (
  <View style={{ width: size, height: size * 0.6 }}>
    <Svg width="100%" height="100%" viewBox="0 0 40 24">
      <Rect width="40" height="24" rx="4" fill="#000" />
      <Circle cx="15" cy="12" r="7" fill="#EB001B" />
      <Circle cx="25" cy="12" r="7" fill="#F79E1B" />
      <Path
        d="M20 6.5c1.3 1.4 2.1 3.3 2.1 5.5s-.8 4.1-2.1 5.5c-1.3-1.4-2.1-3.3-2.1-5.5s.8-4.1 2.1-5.5z"
        fill="#FF5F00"
      />
    </Svg>
  </View>
);

export const EloIcon = ({ size = 32 }: { size?: number }) => (
  <View style={{ width: size, height: size * 0.6 }}>
    <Svg width="100%" height="100%" viewBox="0 0 40 24">
      <Rect width="40" height="24" rx="4" fill="#FFCB05" />
      <Path
        d="M8 8h6v2h-6v-2zm0 3h6v2h-6v-2zm0 3h4v2h-4v-2zm10-6h6v2h-6v-2zm0 3h6v2h-6v-2zm0 3h4v2h-4v-2zm8-6h6v2h-6v-2zm0 3h6v2h-6v-2zm0 3h4v2h-4v-2z"
        fill="#000"
      />
    </Svg>
  </View>
);

export const AmexIcon = ({ size = 32 }: { size?: number }) => (
  <View style={{ width: size, height: size * 0.6 }}>
    <Svg width="100%" height="100%" viewBox="0 0 40 24">
      <Rect width="40" height="24" rx="4" fill="#006FCF" />
      <Path
        d="M6 8l2 8h3l1-2h2l1 2h4v-1.5l.5 1.5h3l.5-1.5v1.5h8v-2h.5c.3 0 .5-.1.5-.5v-3c0-.4-.2-.5-.5-.5h-.5v-2h-8v1.5l-.5-1.5h-3l-.5 1.5v-1.5h-4l-1 2h-2l-1-2h-3zm2.5 2h1.5l1 1.5 1-1.5h1.5l-1.5 2 1.5 2h-1.5l-1-1.5-1 1.5h-1.5l1.5-2-1.5-2zm10 0h4v1h-3v1h3v1h-3v1h4v1h-4v-4zm6 0h3c.5 0 1 .2 1 .8v.4c0 .3-.2.5-.5.6.3.1.5.3.5.7v.5c0 .6-.5 1-1 1h-3v-4zm1 1v1h2c.3 0 .5-.2.5-.5s-.2-.5-.5-.5h-2zm0 2v1h2c.3 0 .5-.2.5-.5s-.2-.5-.5-.5h-2z"
        fill="white"
      />
    </Svg>
  </View>
);

export const HipercardIcon = ({ size = 32 }: { size?: number }) => (
  <View style={{ width: size, height: size * 0.6 }}>
    <Svg width="100%" height="100%" viewBox="0 0 40 24">
      <Rect width="40" height="24" rx="4" fill="#D50000" />
      <Path
        d="M8 8h2v8h-2v-3h-2v3h-2v-8h2v3h2v-3zm6 0h2v6h3v2h-5v-8zm6 0h5v2h-3v1h3v2h-3v1h3v2h-5v-8zm8 0h2l2 6 2-6h2l-3 8h-2l-3-8z"
        fill="white"
      />
    </Svg>
  </View>
);