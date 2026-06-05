import React, { useState } from 'react';
import { Keyboard, Pressable, SafeAreaView, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';
import styles from './styles/ConfigScreenStyles';

function normalizeNumber(value) {
  const parsed = parseFloat(String(value).replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : null;
}

export default function ConfigScreen({ navigation }) {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('Escribe dos números y elige una operación');

  const calculate = (operation) => {
    const a = normalizeNumber(num1);
    const b = normalizeNumber(num2);

    if (a === null || b === null) {
      setResult('Por favor ingresa números válidos');
      return;
    }

    switch (operation) {
      case 'sum':
        setResult(`Resultado: ${a + b}`);
        break;
      case 'rest':
        setResult(`Resultado: ${a - b}`);
        break;
      case 'mul':
        setResult(`Resultado: ${a * b}`);
        break;
      case 'div':
        setResult(b === 0 ? 'Error: división por cero' : `Resultado: ${a / b}`);
        break;
      default:
        setResult('Operación no válida');
    }
  };

  const operations = [
    { label: '+', key: 'sum', color: styles.sumButton },
    { label: '-', key: 'rest', color: styles.restButton },
    { label: '×', key: 'mul', color: styles.mulButton },
    { label: '÷', key: 'div', color: styles.divButton },
  ];

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} accessible={false}>
      <SafeAreaView style={styles.container}>
        <View style={styles.card} onStartShouldSetResponder={() => true}>
          <Text style={styles.kicker}>Calculadora básica</Text>
          <Text style={styles.title}>Suma, resta, multiplicación y división</Text>
          <Text style={styles.subtitle}>
            La interfaz valida entradas vacías y evita dividir entre cero.
          </Text>

        <TextInput
          style={styles.input}
          placeholder="Número 1"
          placeholderTextColor="#94a3b8"
          keyboardType="decimal-pad"
          value={num1}
          onChangeText={setNum1}
        />
        <TextInput
          style={styles.input}
          placeholder="Número 2"
          placeholderTextColor="#94a3b8"
          keyboardType="decimal-pad"
          value={num2}
          onChangeText={setNum2}
        />

        <View style={styles.buttonsGrid}>
          {operations.map((operation) => (
            <Pressable
              key={operation.key}
              onPress={() => calculate(operation.key)}
              style={({ pressed }) => [styles.opButton, operation.color, pressed && styles.opButtonPressed]}
            >
              <Text style={styles.opText}>{operation.label}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Resultado</Text>
          <Text style={styles.result}>{result}</Text>
        </View>
      </View>
    </SafeAreaView>
  </TouchableWithoutFeedback>
  );
}
