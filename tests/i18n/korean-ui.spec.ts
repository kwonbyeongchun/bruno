import { test, expect, waitForReadyPage } from '../../playwright';
import * as fs from 'fs';
import * as path from 'path';

// Verifies the saved language preference (display.language) is applied on startup
// and the UI renders Korean strings via react-i18next.
test('renders Korean UI when display.language is "ko"', async ({ launchElectronApp, createTmpDir }) => {
  const initDir = await createTmpDir('ko-init');
  const prefs = {
    preferences: {
      onboarding: { hasLaunchedBefore: true, hasSeenWelcomeModal: true },
      display: { language: 'ko' }
    }
  };
  await fs.promises.writeFile(path.join(initDir, 'preferences.json'), JSON.stringify(prefs, null, 2), 'utf-8');

  const app = await launchElectronApp({ initUserDataPath: initDir });
  const page = await waitForReadyPage(app);

  // Sidebar collections "+" menu should show Korean labels (SIDEBAR.CREATE_COLLECTION etc.)
  await page.getByTestId('collections-header-add-menu').click();
  await expect(
    page.locator('.tippy-box .dropdown-item').filter({ hasText: '컬렉션 만들기' })
  ).toBeVisible({ timeout: 5000 });
  await expect(
    page.locator('.tippy-box .dropdown-item').filter({ hasText: '컬렉션 가져오기' })
  ).toBeVisible();
});
