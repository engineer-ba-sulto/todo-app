import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SubscriptionScreen() {
  const handlePurchase = () => {
    console.log("月額サブスクリプション購読ボタンが押されました");
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className="flex-1 justify-center items-center p-6">
          {/* タイトル */}
          <View className="items-center mb-8">
            <Text className="text-3xl font-bold text-blue-500 mb-2">
              広告解除
            </Text>
            <Text className="text-gray-600 text-center mt-2">
              広告を非表示にして、快適にアプリをお使いいただけます
            </Text>
          </View>

          {/* 価格表示 */}
          <View className="items-center mb-8">
            <Text className="text-5xl font-bold text-blue-500 mb-2">$1.99</Text>
            <Text className="text-gray-500 text-sm">月額課金</Text>
          </View>

          {/* 特典リスト */}
          <View className="w-full mb-8">
            <View className="bg-gray-50 rounded-lg p-4 mb-3">
              <Text className="text-gray-700 text-base">
                ✓ すべての広告が非表示になります
              </Text>
            </View>
            <View className="bg-gray-50 rounded-lg p-4 mb-3">
              <Text className="text-gray-700 text-base">
                ✓ いつでもキャンセル可能
              </Text>
            </View>
            <View className="bg-gray-50 rounded-lg p-4">
              <Text className="text-gray-700 text-base">
                ✓ アプリを快適にご利用いただけます
              </Text>
            </View>
          </View>

          {/* 課金ボタン */}
          <TouchableOpacity
            onPress={handlePurchase}
            className="w-full px-6 py-4 bg-blue-500 rounded-lg active:bg-blue-600 mb-4"
          >
            <Text className="text-white font-semibold text-lg text-center">
              $1.99/月で購読する
            </Text>
          </TouchableOpacity>

          {/* キャンセルボタン */}
          <TouchableOpacity
            onPress={() => console.log("キャンセルボタンが押されました")}
            className="w-full px-6 py-3"
          >
            <Text className="text-gray-500 text-center">キャンセル</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
