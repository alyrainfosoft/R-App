import React from 'react';
import { View, Text, StyleSheet, Image, TextInput } from 'react-native';
import { SearchInputStyles } from './styles';
import { COLORS, IMAGES } from '../../constants';
import { THEME } from '../../constants/theme';

const SearchInput = ({
  value,
  onChangeText,
  placeholder
}: {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
}) => {
  return (
    <View style={SearchInputStyles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || 'Search Name, number'}
        style={SearchInputStyles.searchInput}
        placeholderTextColor={THEME.SECONDARY_FONT}
      />
      <Image 
        source={IMAGES.SEARCH} 
        style={SearchInputStyles.searchIcon}
        resizeMode="contain"
      />
    </View>
  );
};

export default SearchInput;
