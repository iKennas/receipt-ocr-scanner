import { useState } from 'react';
import { View, Text, Button, StyleSheet, Image, ActivityIndicator, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { extractTextFromImage } from '@/lib/ocr/tesseract';
import { parseReceiptText, addExpense } from '@/lib/expenses/store';

export default function CaptureScreen() {
  const router = useRouter();
  const [uri, setUri] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setUri(result.assets[0].uri);
    }
  };

  const processReceipt = async () => {
    if (!uri) return;
    setProcessing(true);
    try {
      const ocr = await extractTextFromImage(uri);
      const parsed = parseReceiptText(ocr.text);
      addExpense(parsed);
      Alert.alert('Expense saved', `${parsed.merchant} — $${parsed.amount.toFixed(2)}`);
      setUri(null);
      router.push('/');
    } catch (e) {
      Alert.alert('OCR failed', e instanceof Error ? e.message : 'Could not read receipt');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Capture a receipt</Text>
      <Text style={styles.hint}>Take a photo — Tesseract will extract merchant, total, and date.</Text>
      <Button title="Open camera" onPress={pickImage} color="#059669" />
      {uri && (
        <View style={styles.preview}>
          <Image source={{ uri }} style={styles.image} resizeMode="contain" />
          {processing ? (
            <ActivityIndicator size="large" color="#059669" style={{ marginTop: 16 }} />
          ) : (
            <Button title="Run OCR & save" onPress={processReceipt} color="#059669" />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  hint: { fontSize: 14, color: '#6b7280', marginBottom: 20 },
  preview: { marginTop: 20, alignItems: 'center' },
  image: { width: '100%', height: 300, borderRadius: 8, backgroundColor: '#f3f4f6' },
});
