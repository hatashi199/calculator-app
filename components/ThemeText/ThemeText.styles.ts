import { Theme } from '@/constants/theme';
import { StyleSheet } from 'react-native';

export const ThemeTextStyles = StyleSheet.create({
	h1: {
		color: Theme.textWhite,
		fontSize: 70,
		textAlign: 'right',
		fontWeight: '500',
		fontFamily: 'SpaceMono'
	},

	h2: {
		color: Theme.textGrey,
		fontSize: 40,
		textAlign: 'right',
		fontWeight: '400',
		fontFamily: 'SpaceMono'
	}
});
