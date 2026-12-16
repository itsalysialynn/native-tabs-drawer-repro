import { Text, View } from 'react-native';
export default function Content() {
 return <View style={{ flex: 1, backgroundColor: 'white', padding: 24 }}>
  <Text style={{ fontSize: 24 }}>Synthetic content</Text>
  <Text style={{ fontSize: 18 }}>This paragraph should keep its normal layout throughout opening and closing the drawer.</Text>
 </View>;
}
