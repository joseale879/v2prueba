import React, { useState } from 'react';
import { Platform, SafeAreaView, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import styles from './styles/ProfileScreenStyles';

const options = [
  { label: 'JavaScript', value: 'javascript' },
  { label: 'Python', value: 'python' },
  { label: 'Java', value: 'java' },
  { label: 'C#', value: 'csharp' },
  { label: 'TypeScript', value: 'typescript' },
];

export default function ProfileScreen() {
  const [selectedValue, setSelectedValue] = useState(options[0].value);

  const selectedLabel = options.find((option) => option.value === selectedValue)?.label || selectedValue;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Dropdown compatible</Text>
        <Text style={styles.title}>Picker Android, iOS y web</Text>
        <Text style={styles.subtitle}>
          En Android se muestra como selector nativo y en iOS/web mantiene la compatibilidad multiplataforma.
        </Text>

        <Text style={styles.label}>Selecciona una opción</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={selectedValue}
            onValueChange={(itemValue) => setSelectedValue(itemValue)}
            style={styles.picker}
            mode={Platform.OS === 'android' ? 'dropdown' : 'dialog'}
          >
            {options.map((option) => (
              <Picker.Item key={option.value} label={option.label} value={option.value} />
            ))}
          </Picker>
        </View>

        <View style={styles.selectionBox}>
          <Text style={styles.selectionLabel}>Valor seleccionado</Text>
          <Text style={styles.selectionValue}>{selectedLabel}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
