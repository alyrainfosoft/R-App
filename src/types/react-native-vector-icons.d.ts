declare module 'react-native-vector-icons/AntDesign' {
  import { Component } from 'react';
  import { TextProps } from 'react-native';

  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }

  export default class AntDesign extends Component<IconProps> {}
}

