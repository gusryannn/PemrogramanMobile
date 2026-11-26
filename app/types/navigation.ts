import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Login: undefined;
  Inside: undefined;
};

export type InsideStackParamList = {
  Home: undefined;
  Details: undefined;
};

export type InsideNavigationProp = NativeStackNavigationProp<InsideStackParamList>;
