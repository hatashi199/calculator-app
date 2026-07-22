import { Text } from 'react-native';
import { ThemeTextStyles } from './ThemeText.styles';
import { ThemeTextProps } from './ThemeText.types';

export const ThemeText: React.FC<ThemeTextProps> = ({ children, variant = 'h1', ...rest }) => {
	const isH1 = variant === 'h1';
	const isH2 = variant === 'h2';

	return (
		<Text
			style={[isH1 && ThemeTextStyles.h1, isH2 && ThemeTextStyles.h2]}
			numberOfLines={1}
			adjustsFontSizeToFit
			{...rest}
		>
			{children}
		</Text>
	);
};
