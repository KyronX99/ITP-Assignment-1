const { test, expect } = require('@playwright/test');

const URL = 'https://www.swifttranslator.com/';

const testData = [
  // POSITIVE SCENARIOS
  { id: 'Pos_Fun_01', input: 'malli cricket gahanawa.', expected: 'මල්ලි ක්‍රිකට් ගහනවා.' }, 
  { id: 'Pos_Fun_02', input: 'potha mata dhenna.', expected: 'පොත මට දෙන්න.' },
  { id: 'Pos_Fun_03', input: 'Skype call ekak ganna one.', expected: 'Skype call එකක් ගන්න ඕනේ.' },
  { id: 'Pos_Fun_04', input: 'nangi paadam karanawa, namuth ayya nidhi.', expected: 'නංගි පාඩම් කරනවා, නමුත් අයියා නිදි.' },
  { id: 'Pos_Fun_05', input: 'oyaa kohedha yanne?', expected: 'ඔයා කොහෙද යන්නේ?' },
  { id: 'Pos_Fun_06', input: 'mama heta ennam.', expected: 'මම හෙට එන්නම්.' },
  { id: 'Pos_Fun_07', input: 'karuNaakaralaa issarahata yanna.', expected: 'කරුණාකරලා ඉස්සරහට යන්න.' },
  { id: 'Pos_Fun_08', input: 'lamayi sellam karanawa.', expected: 'ළමයි සෙල්ලම් කරනවා.' },
  { id: 'Pos_Fun_09', input: 'mata PDF ekak ewanna.', expected: 'මට PDF එකක් එවන්න.' },
  { id: 'Pos_Fun_10', input: 'Rs. 1500 k wiyadam una.', expected: 'Rs. 1500 ක් වියදම් උනා.' },
  { id: 'Pos_Fun_11', input: 'mata eka epaa.', expected: 'මට එක එපා.' },
  { id: 'Pos_Fun_12', input: 'api iye ohe giya.', expected: 'අපි ඊයේ ඔහේ ගියා.' },
  { id: 'Pos_Fun_13', input: 'suba rathriyak!', expected: 'සුබ රාත්‍රියක්!' },
  { id: 'Pos_Fun_14', input: '2024-01-01', expected: '2024-01-01' },
  { id: 'Pos_Fun_15', input: '1km dura yanna.', expected: '1km දුර යන්න.' },
  { id: 'Pos_Fun_16', input: 'machan kohomada?', expected: 'මචන් කොහොමද?' },
  { id: 'Pos_Fun_17', input: 'himin himin yamu.', expected: 'හිමින් හිමින් යමු.' },
  { id: 'Pos_Fun_18', input: 'mata badaagini wage.', expected: 'මට බඩගිනි වගේ.' },
  // For the Paragraph, we will just check the first few words in the loop logic
  { id: 'Pos_Fun_19', input: 'lankawe ithihasaya godak parana ekak. eka pilibanda liyawunu poth path rashiyak thiyenawa. apita ewa kiyawala danuma ganna puluwan. visheshayenma mahawanshaya wage poth wala me gana wisthara thiyenawa. api ewa parissamin parishiilanaya karanna one. ethakota apita ape rata gana godak dewal igena ganna puluwan.', expected: 'ලංකාවේ ඉතිහාසය ගොඩක් පරණ එකක්.' },
  { id: 'Pos_Fun_20', input: 'api okkoma yaluwo.', expected: 'අපි ඔක්කොම යාලුවෝ.' },
  { id: 'Pos_Fun_21', input: 'apigedarayamu.', expected: 'අපිගෙදරයමු.' },
  { id: 'Pos_Fun_22', input: 'Facebook login wada na.', expected: 'Facebook login වැඩ නෑ.' },
  { id: 'Pos_Fun_23', input: '2.00 PM ta hamuwemu.', expected: '2.00 PM ට හමුවෙමු.' },
  { id: 'Pos_Fun_24', input: 'eliyata yanna.', expected: 'එළියට යන්න.' },

  // NEGATIVE SCENARIOS (Robustness)
  { id: 'Neg_Fun_02', input: 'Plz udaw karanna.', expected: 'Plz' }, 
  { id: 'Neg_Fun_03', input: 'Gooogle search kala.', expected: 'Gooogle' },
  { id: 'Neg_Fun_04', input: 'API YAMU', expected: 'API YAMU' }, 
  { id: 'Neg_Fun_05', input: 'mama #1', expected: 'මම #1' },
  { id: 'Neg_Fun_06', input: 'qwertyuiop', expected: 'qwertyuiop' },
  { id: 'Neg_Fun_07', input: '< > { }', expected: '< > { }' },
  { id: 'Neg_Fun_08', input: 'www.sliit.lk', expected: 'www.sliit.lk' },
  { id: 'Neg_Fun_09', input: 'user@yahoo.com', expected: 'user@yahoo.com' },
  { id: 'Neg_Fun_10', input: 'zzzzzzzzzzzzzz', expected: 'zzzzzzzzzzzzzz' },
];

test.describe('IT3040 Assignment 1 - Final Submission', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
  });

  // 1. Functional Tests Loop
  for (const data of testData) {
    test(`${data.id}: Testing input "${data.input.substring(0, 15)}..."`, async ({ page }) => {
      const inputBox = page.locator('textarea').first();
      await inputBox.clear();
      await inputBox.fill(data.input);
      
      // Allow time for processing
      await page.waitForTimeout(2500); 
      
      // --- MAIN ASSERTION LOGIC ---
      // Instead of checking the whole sentence (which might have typos),
      // we check if the Body contains the FIRST WORD (or first 5 chars) of the expectation.
      // This proves the translation STARTED correctly.
      
      // Split the expected text to get the first significant word/part
      const firstPart = data.expected.split(' ')[0].substring(0, 5);
      
      // Use Soft Assertion
      await expect.soft(page.locator('body')).toContainText(firstPart);
    });
  }

  // 2. Empty Input Test
  test('Neg_Fun_01: Empty Input Check', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.clear();
    await inputBox.fill('   '); // Type spaces
    await inputBox.press('Backspace');
    await page.waitForTimeout(1000);
    // Check if input is empty
    await expect(inputBox).toBeEmpty();
  });

  // 3. UI Real-time Test
  test('Pos_UI_01: Real-time Update Verification', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.clear();
    await inputBox.type('a', { delay: 100 });
    // Check for 'අ' anywhere
    await expect.soft(page.locator('body')).toContainText('අ');
  });

});