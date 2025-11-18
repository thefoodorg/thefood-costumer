import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

interface TrackingAvailabilityBadgeProps {
  hasTracking: boolean;
  size?: 'small' | 'medium' | 'large';
}

export function TrackingAvailabilityBadge({ 
  hasTracking, 
  size = 'medium' 
}: TrackingAvailabilityBadgeProps) {
  const sizeConfig = {
    small: { iconSize: 16, textSize: 'text-xs', padding: 'px-2 py-1' },
    medium: { iconSize: 20, textSize: 'text-sm', padding: 'px-3 py-2' },
    large: { iconSize: 24, textSize: 'text-base', padding: 'px-4 py-3' }
  };

  const config = sizeConfig[size];

  return (
    <View 
      className={`flex-row items-center rounded-full ${config.padding}`}
      style={{ 
        backgroundColor: hasTracking ? colors.success + '20' : colors.gray + '20' 
      }}
    >
      <Ionicons 
        name={hasTracking ? "location" : "location-outline"} 
        size={config.iconSize} 
        color={hasTracking ? colors.success : colors.gray} 
      />
      <Text 
        className={`ml-1 font-medium ${config.textSize}`}
        style={{ color: hasTracking ? colors.success : colors.gray }}
      >
        {hasTracking ? 'Rastreamento disponível' : 'Sem rastreamento'}
      </Text>
    </View>
  );
}