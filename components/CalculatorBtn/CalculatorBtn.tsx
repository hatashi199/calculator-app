import { Theme } from '@/constants/theme';
import * as Haptics from 'expo-haptics';
import { Pressable, Text } from 'react-native';
import { CalculatorBtnStyles } from './CalculatorBtn.styles';
import { CalculatorBtnProps } from './CalculatorBtn.types';

export const CalculatorBtn: React.FC<CalculatorBtnProps> = ({
	label,
	bgColor,
	onPress,
	darkText,
	doubleSized
}) => {
	return (
		<Pressable
			style={({ pressed }) => [
				CalculatorBtnStyles.btn,
				bgColor && { backgroundColor: bgColor },
				{ opacity: pressed ? 0.8 : 1 },
				{ width: doubleSized ? 170 : 80 }
			]}
			onPress={() => {
				Haptics.selectionAsync();
				onPress();
			}}
		>
			<Text
				style={{
					...CalculatorBtnStyles.label,
					color: darkText ? Theme.textBlack : Theme.textWhite
				}}
			>
				{label}
			</Text>
		</Pressable>
	);
};
