import { StyleSheet } from 'react-native';
import { COLORS, FF, LH } from '../../../constants';
import { THEME } from '../../../constants/theme';

const SearchInputStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.BACKGROUND_COLOR,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 4,
  },
  searchInput: {
    fontSize: THEME.TYPOGRAPHY.H3.fontSize,
    lineHeight: THEME.TYPOGRAPHY.H3.lineHeight,
    fontFamily: FF[500],
    color: THEME.PRIMARY_FONT,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flex: 1,
  },
});

export default SearchInputStyles;
