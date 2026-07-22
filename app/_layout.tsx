import { GlobalStyles } from '@/styles/global.styles';
import { useFonts } from 'expo-font';
import * as NavigationBar from 'expo-navigation-bar';
import { Slot } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar, View } from 'react-native';

const RootLayout: React.FC = () => {
	const [loaded] = useFonts({
		SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf')
	});

	useEffect(() => {
		NavigationBar.setButtonStyleAsync('dark');
	}, []);

	if (!loaded) return null;

	return (
		<View style={GlobalStyles.layout}>
			<Slot />
			<StatusBar barStyle={'light-content'} />
		</View>
	);
};

export default RootLayout;
