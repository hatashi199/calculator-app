import { CalculatorBtn } from '@/components/CalculatorBtn/CalculatorBtn';
import { ThemeText } from '@/components/ThemeText/ThemeText';
import { Theme } from '@/constants/theme';
import { useCalculator } from '@/hooks/useCalculator';
import { CalculatorStyles } from '@/styles/calculator.styles';
import { View } from 'react-native';

const CalculatorApp: React.FC = () => {
	const {
		buildNumber,
		formula,
		prevNumber,
		cleanNumber,
		tooglePosNeg,
		deleteLastDigit,
		divideOperation,
		multiplyOperation,
		subtractOperation,
		addOperation,
		calculateResult
	} = useCalculator();

	return (
		<View style={CalculatorStyles.container}>
			<View style={CalculatorStyles.result}>
				<ThemeText variant="h1">{formula}</ThemeText>
				<ThemeText variant="h2">{formula === prevNumber ? ' ' : prevNumber}</ThemeText>
			</View>
			<View style={CalculatorStyles.buttons}>
				<View style={CalculatorStyles.row}>
					<CalculatorBtn label="C" onPress={cleanNumber} darkText />
					<CalculatorBtn label="+/-" onPress={tooglePosNeg} darkText />
					<CalculatorBtn label="del" onPress={deleteLastDigit} darkText />
					<CalculatorBtn label="/" onPress={divideOperation} bgColor={Theme.blue} />
				</View>
				<View style={CalculatorStyles.row}>
					<CalculatorBtn
						label="7"
						onPress={() => buildNumber('7')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn
						label="8"
						onPress={() => buildNumber('8')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn
						label="9"
						onPress={() => buildNumber('9')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn label="x" onPress={multiplyOperation} bgColor={Theme.blue} />
				</View>
				<View style={CalculatorStyles.row}>
					<CalculatorBtn
						label="4"
						onPress={() => buildNumber('4')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn
						label="5"
						onPress={() => buildNumber('5')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn
						label="6"
						onPress={() => buildNumber('6')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn label="-" onPress={subtractOperation} bgColor={Theme.blue} />
				</View>
				<View style={CalculatorStyles.row}>
					<CalculatorBtn
						label="1"
						onPress={() => buildNumber('1')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn
						label="2"
						onPress={() => buildNumber('2')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn
						label="3"
						onPress={() => buildNumber('3')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn label="+" onPress={addOperation} bgColor={Theme.blue} />
				</View>
				<View style={CalculatorStyles.row}>
					<CalculatorBtn
						label="0"
						onPress={() => buildNumber('0')}
						bgColor={Theme.darkBlue}
						doubleSized
					/>
					<CalculatorBtn
						label="."
						onPress={() => buildNumber('.')}
						bgColor={Theme.darkBlue}
					/>
					<CalculatorBtn label="=" onPress={calculateResult} bgColor={Theme.blue} />
				</View>
			</View>
		</View>
	);
};

export default CalculatorApp;
