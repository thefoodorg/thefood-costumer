import React from 'react';
import { View } from 'react-native';
import Skeleton from './Skeleton';

const AddressSkeleton = () => {
  return (
    <View className="mb-3">
      <View className="bg-gray-50 rounded-[20px] p-4 border border-gray-200">
        <View className="flex-row items-center mb-2">
          <Skeleton width={20} height={20} borderRadius={10} />
          <Skeleton width={80} height={16} borderRadius={4} style={{ marginLeft: 12 }} />
          <View className="ml-auto">
            <Skeleton width={20} height={20} borderRadius={10} />
          </View>
        </View>
        <View className="ml-6">
          <Skeleton width="70%" height={15} borderRadius={4} />
          <Skeleton width="50%" height={13} borderRadius={4} style={{ marginTop: 4 }} />
        </View>
      </View>
    </View>
  );
};

export default AddressSkeleton;