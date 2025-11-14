import { FC, JSX, useState } from "react";
import { View, Dimensions, TouchableOpacity, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

interface Tab {
  id: number;
  title: string;
  content: JSX.Element;
}

interface AnimatedTabsProps {
  tabs: Tab[];
  initialTab?: number;
}

const SwipeTabs: FC<AnimatedTabsProps> = ({ tabs, initialTab = 1 }) => {
  const [activeTab, setActiveTab] = useState<number>(initialTab);
  const translateX = useSharedValue((initialTab - 1) * -width);

  const handleTabChange = (id: number) => {
    setActiveTab(id);
    translateX.value = withTiming((id - 1) * -width, {
      duration: 400,
      easing: Easing.out(Easing.exp),
    });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={{ flex: 1 }}>
      <TabListOrder
        activeTab={activeTab}
        tabs={tabs}
        setActiveTab={handleTabChange}
      />

      <Animated.View
        style={[
          { flexDirection: "row", width: width * tabs.length, flex: 1 },
          animatedStyle,
        ]}
      >
        {tabs.map((tab) => (
          <View key={tab.id} style={{ width, padding: 16 }}>
            {tab.content}
          </View>
        ))}
      </Animated.View>
    </View>
  );
};

interface Props {
  activeTab: number;
  tabs: Tab[];
  setActiveTab: (id: number) => void;
}

const TabListOrder: FC<Props> = ({ setActiveTab, activeTab, tabs }) => {
  return (
    <View className="border-b border-[#ddd] flex flex-row">
      {tabs.map((item, index) => (
        <TouchableOpacity
          key={item.id}
          className={`flex-1 py-2 items-center ${
            activeTab === item.id ? "border-b-2 border-orange-500" : ""
          }`}
          onPress={() => setActiveTab(item.id)}
        >
          <Text
            className={`text-base ${
              activeTab === item.id
                ? "text-orange-500 font-bold"
                : "text-gray-500"
            }`}
          >
            {item.title}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default SwipeTabs;
