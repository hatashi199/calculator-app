import { Theme } from '@/constants/theme';
import { StyleSheet } from 'react-native';

export const CalculatorBtnStyles = StyleSheet.create({
	btn: {
		height: 80,
		width: 80,
		backgroundColor: Theme.lightBlue,
		borderRadius: 10,
		justifyContent: 'center'
	},

	label: {
		textAlign: 'center',
		padding: 10,
		fontSize: 30,
		fontWeight: '400',
		fontFamily: 'SpaceMono',
		color: Theme.textWhite
	}
});
