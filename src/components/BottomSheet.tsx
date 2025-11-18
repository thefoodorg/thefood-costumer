import React, { useRef, useEffect } from "react";
import BottomSheetComponent, {
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { Text } from "react-native";

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  title,
  children,
}) => {
  const bottomSheetRef = useRef<BottomSheetComponent>(null);

  useEffect(() => {
    if (visible) {
      bottomSheetRef.current?.snapToIndex(0);
    } else {
      bottomSheetRef.current?.close();
    }
  }, [visible]);

  const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      pressBehavior="close"
      onPress={onClose}
    />
  );

  return (
    <BottomSheetComponent
      ref={bottomSheetRef}
      index={-1}
      animateOnMount={true}
      backdropComponent={renderBackdrop}
      onClose={onClose}
      enablePanDownToClose
    >
      <BottomSheetView
        style={{
          flex: 1,
          paddingHorizontal: 24,
          paddingBottom: 30,
        }}
      >
        {/* Title */}
        <Text className="text-[18px] font-bold text-center mb-6">{title}</Text>

        {/* Content */}
        {children}
      </BottomSheetView>
    </BottomSheetComponent>
  );
};

export default BottomSheet;
