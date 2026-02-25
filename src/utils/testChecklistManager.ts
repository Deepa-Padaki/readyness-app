// Test Checklist Manager for Placement Readiness Platform
// Stores test completion status in localStorage

export interface TestItem {
  id: string;
  label: string;
  hint: string;
  checked: boolean;
}

export interface TestChecklist {
  items: TestItem[];
  completedAt: string | null;
  version: string;
}

const STORAGE_KEY = 'placement_readiness_test_checklist';
const CHECKLIST_VERSION = '1.0';

export const DEFAULT_TEST_ITEMS: Omit<TestItem, 'checked'>[] = [
  {
    id: 'jd-required',
    label: 'JD required validation works',
    hint: 'Go to Analyze page, try submitting empty JD. Should prevent submission.'
  },
  {
    id: 'short-jd-warning',
    label: 'Short JD warning shows for <200 chars',
    hint: 'Paste a JD with less than 200 characters. Amber warning should appear.'
  },
  {
    id: 'skills-extraction',
    label: 'Skills extraction groups correctly',
    hint: 'Analyze a JD with known skills (Java, React, SQL). Check they appear in correct categories.'
  },
  {
    id: 'round-mapping',
    label: 'Round mapping changes based on company + skills',
    hint: 'Analyze JDs for Amazon (Enterprise) vs unknown startup. Round structure should differ.'
  },
  {
    id: 'score-deterministic',
    label: 'Score calculation is deterministic',
    hint: 'Analyze same JD twice. Base score should be identical.'
  },
  {
    id: 'skill-toggle-live',
    label: 'Skill toggles update score live',
    hint: 'On Results page, click skills to toggle. Final score should update immediately (+2/-2).'
  },
  {
    id: 'persist-after-refresh',
    label: 'Changes persist after refresh',
    hint: 'Toggle skills, refresh page. Your toggles and updated score should remain.'
  },
  {
    id: 'history-save-load',
    label: 'History saves and loads correctly',
    hint: 'Create multiple analyses. Visit History page. All should appear with correct scores.'
  },
  {
    id: 'export-buttons',
    label: 'Export buttons copy the correct content',
    hint: 'Click Copy buttons on Results page. Paste elsewhere to verify content matches.'
  },
  {
    id: 'no-console-errors',
    label: 'No console errors on core pages',
    hint: 'Open browser DevTools. Visit Home, Dashboard, Analyze, Results, History. Check for red errors.'
  }
];

export function getTestChecklist(): TestChecklist {
  if (typeof window === 'undefined') {
    return createDefaultChecklist();
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return createDefaultChecklist();
  }

  try {
    const parsed = JSON.parse(stored) as TestChecklist;
    // Validate version - reset if outdated
    if (parsed.version !== CHECKLIST_VERSION) {
      return createDefaultChecklist();
    }
    return parsed;
  } catch {
    return createDefaultChecklist();
  }
}

function createDefaultChecklist(): TestChecklist {
  return {
    items: DEFAULT_TEST_ITEMS.map(item => ({ ...item, checked: false })),
    completedAt: null,
    version: CHECKLIST_VERSION
  };
}

export function saveTestChecklist(checklist: TestChecklist): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checklist));
}

export function toggleTestItem(itemId: string): TestChecklist {
  const checklist = getTestChecklist();
  const item = checklist.items.find(i => i.id === itemId);
  
  if (item) {
    item.checked = !item.checked;
    
    // Update completedAt if all items are checked
    const allChecked = checklist.items.every(i => i.checked);
    if (allChecked) {
      checklist.completedAt = new Date().toISOString();
    } else {
      checklist.completedAt = null;
    }
    
    saveTestChecklist(checklist);
  }
  
  return checklist;
}

export function resetTestChecklist(): TestChecklist {
  const defaultChecklist = createDefaultChecklist();
  saveTestChecklist(defaultChecklist);
  return defaultChecklist;
}

export function getCompletedCount(): number {
  const checklist = getTestChecklist();
  return checklist.items.filter(i => i.checked).length;
}

export function isChecklistComplete(): boolean {
  const checklist = getTestChecklist();
  return checklist.items.every(i => i.checked);
}

export function canShip(): boolean {
  return isChecklistComplete();
}
