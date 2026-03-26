import * as React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { Provider as PaperProvider, Button, Text, MD3DarkTheme } from 'react-native-paper';

const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#7c4dff',
    secondaryContainer: '#2b2b2b',
  },
};

export default function App() {
  const [expression, setExpression] = React.useState('');
  const [result, setResult] = React.useState('0');

  const appendValue = (value) => {
    if (result === 'Erro') {
      setResult('0');
    }
    setExpression((prev) => prev + value);
  };

  const clearAll = () => {
    setExpression('');
    setResult('0');
  };

  const backspace = () => {
    setExpression((prev) => prev.slice(0, -1));
  };

  const formatExpression = (value) => value.replace(/×/g, '*').replace(/÷/g, '/');

  const calculate = () => {
    try {
      const sanitized = formatExpression(expression);

      if (!sanitized.trim()) {
        setResult('0');
        return;
      }

      // eslint-disable-next-line no-new-func
      const calcResult = Function(`"use strict"; return (${sanitized})`)();

      if (!Number.isFinite(calcResult)) {
        setResult('Erro');
        return;
      }

      setResult(String(calcResult));
    } catch {
      setResult('Erro');
    }
  };

  const buttons = [
    ['C', '⌫', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];

  const handlePress = (value) => {
    if (value === 'C') return clearAll();
    if (value === '⌫') return backspace();
    if (value === '=') return calculate();
    appendValue(value);
  };

  const isOperator = (value) => ['÷', '×', '-', '+', '='].includes(value);

  return (
    <PaperProvider theme={theme}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        <View style={styles.container}>
          <View style={styles.displayContainer}>
            <Text variant="headlineMedium" style={styles.expression}>
              {expression || '0'}
            </Text>
            <Text variant="displaySmall" style={styles.result}>
              {result}
            </Text>
          </View>

          <View style={styles.keyboard}>
            {buttons.map((row, rowIndex) => (
              <View style={styles.row} key={`row-${rowIndex}`}>
                {row.map((item) => (
                  <Button
                    key={item}
                    mode="contained"
                    onPress={() => handlePress(item)}
                    style={[
                      styles.button,
                      isOperator(item) && styles.operatorButton,
                      item === 'C' && styles.clearButton,
                      item === '=' && styles.equalButton,
                      item === '0' && row.length === 3 && styles.zeroButton,
                    ]}
                    contentStyle={styles.buttonContent}
                    labelStyle={styles.buttonLabel}
                  >
                    {item}
                  </Button>
                ))}
              </View>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#121212',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 16,
    backgroundColor: '#121212',
  },
  displayContainer: {
    minHeight: 180,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingVertical: 24,
    paddingHorizontal: 8,
  },
  expression: {
    color: '#bdbdbd',
    marginBottom: 8,
  },
  result: {
    color: '#ffffff',
    fontWeight: '700',
  },
  keyboard: {
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 18,
    backgroundColor: '#1f1f1f',
  },
  buttonContent: {
    height: 68,
  },
  buttonLabel: {
    fontSize: 24,
  },
  operatorButton: {
    backgroundColor: '#7c4dff',
  },
  clearButton: {
    backgroundColor: '#b00020',
  },
  equalButton: {
    backgroundColor: '#00a86b',
  },
  zeroButton: {
    flex: 2.12,
  },
});
