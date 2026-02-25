import type { AnalysisResult } from './skillExtractor';
import { validateAnalysisEntry } from './schema';

const STORAGE_KEY = 'placement_readiness_history';
const CORRUPTION_FLAG_KEY = 'placement_readiness_corruption_detected';

export function saveAnalysis(result: AnalysisResult): void {
  const history = getHistory();
  history.unshift(result); // Add to beginning
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function getHistory(): AnalysisResult[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  
  try {
    const parsed = JSON.parse(stored) as unknown[];
    const validEntries: AnalysisResult[] = [];
    let hasCorruption = false;
    
    for (const entry of parsed) {
      const validated = validateAnalysisEntry(entry);
      if (validated) {
        validEntries.push(validated as AnalysisResult);
      } else {
        hasCorruption = true;
      }
    }
    
    // Store corruption flag for UI to display warning
    if (hasCorruption) {
      localStorage.setItem(CORRUPTION_FLAG_KEY, 'true');
    }
    
    return validEntries;
  } catch {
    return [];
  }
}

export function hasCorruptionDetected(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(CORRUPTION_FLAG_KEY) === 'true';
}

export function clearCorruptionFlag(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(CORRUPTION_FLAG_KEY);
}

export function getAnalysisById(id: string): AnalysisResult | null {
  const history = getHistory();
  return history.find(item => item.id === id) || null;
}

export function deleteAnalysis(id: string): void {
  const history = getHistory();
  const filtered = history.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function updateAnalysis(updatedResult: AnalysisResult): void {
  const history = getHistory();
  const index = history.findIndex(item => item.id === updatedResult.id);
  if (index !== -1) {
    history[index] = updatedResult;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getLatestAnalysis(): AnalysisResult | null {
  const history = getHistory();
  return history.length > 0 ? history[0] : null;
}
