import { StyleSheet } from 'react-native';

export const CalculatorStyles = StyleSheet.create({
	container: {
		flex: 1,
		gap: 16,
		marginBottom: 150
	},

	result: {
		flex: 1,
		justifyContent: 'flex-end'
	},

	buttons: {
		flex: 1,
		gap: 12
	},

	row: {
		flexDirection: 'row',
		gap: 10,
		justifyContent: 'center'
	}
});
