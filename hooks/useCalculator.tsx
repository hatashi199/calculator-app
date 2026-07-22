import { useEffect, useRef, useState } from 'react';

enum Operator {
	add = '+',
	subtract = '-',
	multiply = 'x',
	divide = '/'
}

export const useCalculator = () => {
	const [formula, setFormula] = useState('');
	const [number, setNumber] = useState('0');
	const [prevNumber, setPrevNumber] = useState('0');

	const lastOperation = useRef<Operator>(undefined);

	useEffect(() => {
		if (lastOperation.current) {
			const firstFormulaPart = formula.split(' ').at(0);
			setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
		} else {
			setFormula(number);
		}
	}, [number]);

	useEffect(() => {
		const subResult = calculateSubResult();
		setPrevNumber(`${subResult}`);
	}, [formula]);

	const setLastNumber = () => {
		calculateResult();

		if (number.endsWith('.')) {
			setPrevNumber(number.slice(0, -1));
		}

		setPrevNumber(number);
		setNumber('0');
	};

	const divideOperation = () => {
		setLastNumber();
		lastOperation.current = Operator.divide;
	};

	const multiplyOperation = () => {
		setLastNumber();
		lastOperation.current = Operator.multiply;
	};

	const subtractOperation = () => {
		setLastNumber();
		lastOperation.current = Operator.subtract;
	};

	const addOperation = () => {
		setLastNumber();
		lastOperation.current = Operator.add;
	};

	const calculateSubResult = () => {
		const [firstValue, operation, secondValue] = formula.split(' ');

		const num1 = Number(firstValue);
		const num2 = Number(secondValue);

		if (isNaN(num2)) return num1;

		switch (operation) {
			case Operator.add:
				return num1 + num2;
			case Operator.subtract:
				return num1 - num2;
			case Operator.multiply:
				return num1 * num2;
			case Operator.divide:
				return num1 / num2;
			default:
				throw new Error('Operation not implemented');
		}
	};

	const calculateResult = () => {
		const result = calculateSubResult();
		setFormula(`${result}`);

		lastOperation.current = undefined;
		setPrevNumber('0');
	};

	const buildNumber = (numberString: string) => {
		if (numberString === '.' && number.includes('.')) return;
		if (number.startsWith('-0') || number.startsWith('0')) {
			if (numberString === '.') return setNumber(number + numberString);
			if (numberString === '0' && !number.includes('.')) return;
			if (numberString === '0' && number.includes('.'))
				return setNumber(number + numberString);
			if (numberString !== '0' && !number.includes('.')) return setNumber(numberString);
		}
		setNumber(number + numberString);
	};

	const cleanNumber = () => {
		setNumber('0');
		setPrevNumber('0');
		setFormula('0');

		lastOperation.current = undefined;
	};

	const tooglePosNeg = () => {
		if (number.includes('-')) {
			return setNumber(number.replace('-', ''));
		}

		setNumber('-' + number);
	};

	const deleteLastDigit = () => {
		let currentSign = '';
		let temporalNumber = number;

		if (number.includes('-')) {
			currentSign = '-';
			temporalNumber = number.substring(1);
		}

		if (temporalNumber.length > 1) return setNumber(currentSign + temporalNumber.slice(0, -1));

		setNumber('0');
	};

	return {
		formula,
		number,
		prevNumber,
		buildNumber,
		cleanNumber,
		tooglePosNeg,
		deleteLastDigit,
		addOperation,
		subtractOperation,
		multiplyOperation,
		divideOperation,
		calculateResult
	};
};
