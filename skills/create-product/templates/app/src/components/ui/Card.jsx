import { View } from 'react-native';

export default function Card({ children, className = '' }) {
  return <View className={`overflow-hidden rounded-card bg-surface ${className}`}>{children}</View>;
}
