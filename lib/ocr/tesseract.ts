import { createWorker } from 'tesseract.js';

export interface OcrResult {
  text: string;
  confidence: number;
}

/** Run Tesseract OCR on a local image URI (file:// or asset). */
export async function extractTextFromImage(uri: string): Promise<OcrResult> {
  const worker = await createWorker('eng');
  try {
    const { data } = await worker.recognize(uri);
    return {
      text: data.text.trim(),
      confidence: data.confidence,
    };
  } finally {
    await worker.terminate();
  }
}
