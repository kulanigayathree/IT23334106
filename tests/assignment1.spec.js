// tests/assignment1.spec.js
const { test, expect } = require('@playwright/test');

/**
 * ------------------------------------------------------------------
 * STEP 1: DEFINE YOUR TEST DATA
 * ------------------------------------------------------------------
 */
const testCases = [
  // --- POSITIVE SCENARIOS ---
  {
    id: 'Pos_Fun_0001',
    description: 'Simple Sentence',
    input: 'mama gedara yanava',
    expected: 'මම ගෙදර යනවා', 
    type: 'S'
  },
  {
    id: 'Pos_Fun_0002',
    description: 'Interrogative (questions) forms',
    input: 'kohomadha oyaata?',
    expected: 'කොහොමද ඔයාට?', 
    type: 'S'
  },
   {
    id: 'Pos_Fun_0003',
    description: 'Simple numeric mix',
    input: 'mama 138 bas ekaka yanavaa',
    expected: 'මම 138 බස් එකක යනවා', 
    type: 'S'
  },
  {
    id: 'Pos_Fun_0004',
    description: 'Punctuation marks',
    input: 'hari! yamudha ehenam?',
    expected: 'හරි! යමුද එහෙනම්?', 
    type: 'S'
  },
  {
    id: 'Pos_Fun_0005',
    description: 'Compound Sinhala English mix',
    input: 'mama gedhara aya ekka trip ekak yanna plan kalaa, haebaeyi vahina nisaa yannee naee.',
    expected: 'මම ගෙදර අය එක්ක trip එකක් යන්න plan කලා, හැබැයි වහින නිසා යන්නේ නෑ. ', 
    type: 'M'
  },
  {
    id: 'Pos_Fun_0006',
    description: 'Complex sentense',
    input: 'mamayi yaaluvayi nelum mal kadanna vilata giyaa, vilata yadhdhi vilee nelum mal ekakvath thibbe naee. eeka nisaa api aapahu haerila aavaa.',
    expected: 'මමයි යාලුවයි නෙලුම් මල් කඩන්න විලට ගියා, විලට යද්දි විලේ නෙලුම් මල් එකක්වත් තිබ්බෙ නෑ. ඒක නිසා අපි ආපහු හැරිල ආවා.', 
    type: 'M'
  },
  {
    id: 'Pos_Fun_0007',
    description: 'Complex sentense',
    input: 'naettuvaa perahaere natana kota dhepasa janathaava athpolasan dhunnaa. eeka nisaa naettuvaa bohooma sathutu vunaa.',
    expected: 'දෙපස ජනතාව අත්පොලසන් දුන්නා. ඒක නිසා නැට්ටුවා බොහෝම සතුටු වුනා.', 
    type: 'M'
  },
  {
    id: 'Pos_Fun_0008',
    description: 'Complex sentense more than 300 characters',
    input: 'lankaavee ithihasaya bohoma paraNa ekak. vijaya kumaru lankaavata paeminiimata pera lankaavee yaksha saha naaga gothrika janathaava jiivath unaa. ovun boho dhiunu sanskRUthiyak godanagaa thibunaa. ravanaa raju lankaavee viShaala balayak thibunu rajeku lesa salakenavaa. adha vanavita lankaava lookayee lassana rataval atharin ekak bavata path vii thibenavaa.',
    expected: 'ලන්කාවේ ඉතිහසය බොහොම පරණ එකක්. විජය කුමරු ලන්කාවට පැමිනීමට පෙර ලන්කාවේ යක්ශ සහ නාග ගොත්‍රික ජනතාව ජීවත් උනා. ඔවුන් බොහො දිඋනු සන්ස්කෘතියක් ගොඩනගා තිබුනා. රවනා රජු ලන්කාවේ විෂාල බලයක් තිබුනු රජෙකු ලෙස සලකෙනවා. අද වනවිට ලන්කාව ලෝකයේ ලස්සන රටවල් අතරින් එකක් බවට පත් වී තිබෙනවා.', 
    type: 'L'
  },
  {
    id: 'Pos_Fun_0009',
    description: 'command',
    input: 'oyaa ooka mee velaave karanna epaa.',
    expected: 'ඔයා ඕක මේ වෙලාවෙ කරන්න එපා.', 
    type: 'S'
  },
  {
    id: 'Pos_Fun_0010',
    description: 'Greetings',
    input: 'suba dhavasak magee yaaluvee.',
    expected: 'සුබ දවසක් මගේ යාලුවේ.', 
    type: 'S'
  },
  {
    id: 'Pos_Fun_0011',
    description: 'Simple negative sentence',
    input: 'adha vada vaedi nisaa mata kanna baeri unaa.',
    expected: 'අද වඩ වැඩි නිසා මට කන්න බැරි උනා.', 
    type: 'S'
  },
  {
    id: 'Pos_Fun_0012',
    description: 'Mediam sentence',
    input: 'oruvaka pavena raee Ghana aDHuree. thotiyeki maa me siithala nadhiye.',
    expected: 'ඔරුවක පවෙන රෑ ඝන අඳුරේ. තොටියෙකි මා මෙ සීතල නදියෙ.', 
    type: 'M'
  },
  {
    id: 'Pos_Fun_0013',
    description: 'Responses',
    input: 'aa hari haloo mama eeka karannam.',
    expected: 'ආ හරි හලෝ මම ඒක කරන්නම්.', 
    type: 's'
  },
  {
    id: 'Pos_Fun_0014',
    description: 'Informal phrasing',
    input: 'eeyi adoo ooka meheta dhiyan.',
    expected: 'ඒයි අඩෝ ඕක මෙහෙට දියන්.', 
    type: 's'
  },
  {
    id: 'Pos_Fun_0015',
    description: 'Slang word',
    input: 'elakiri',
    expected: 'එලකිරි', 
    type: 's'
  },
  {
    id: 'Pos_Fun_0016',
    description: 'Sinhala and english mix with question',
    input: 'oyaata puluvandha mata mail ekak evanna?',
    expected: 'ඔයාට පුලුවන්ද මට mail එකක් එවන්න?', 
    type: 's'
  },
  {
    id: 'Pos_Fun_0017',
    description: 'Currency word mix',
    input: 'athana kadee thiyena aedhuma rupiyal 2500 yi.',
    expected: 'අතන කඩේ තියෙන ඇදුම රුපියල් 2500 යි.', 
    type: 's'
  },
  {
    id: 'Pos_Fun_0018',
    description: 'Simple sentence',
    input: 'rathnapureeta haemaveleema vahinava ivarayak naee.',
    expected: 'රත්නපුරේට හැමවෙලේම වහිනව ඉවරයක් නෑ.', 
    type: 's'
  },
  {
    id: 'Pos_Fun_0019',
    description: 'Medium sentence',
    input: 'apee nangi udhee paandharama naegitala muuNa soodhalaa skoole yanna pitath vunaa.',
    expected: 'අපේ නන්ගි උදේ පාන්දරම නැගිටල මූණ සෝදලා ස්කෝලෙ යන්න පිටත් වුනා.', 
    type: 'M'
  },
  {
    id: 'Pos_Fun_0020',
    description: 'Medium sentence',
    input: 'udhee paandhara seepalikaa gaha yata seepalikaa mal vaetilaa mulu palaathama suvaDHayi.',
    expected: 'උදේ පාන්දර සේපලිකා ගහ යට සේපලිකා මල් වැටිලා මුලු පලාතම සුවඳයි.', 
    type: 'M'
  },
  {
    id: 'Pos_Fun_0021',
    description: 'Short, exclamation sentence',
    input: 'ayiyoo!!!! kohetadha eegamana yanna ooni.',
    expected: 'අයියෝ!!!! කොහෙටද ඒගමන යන්න ඕනි.', 
    type: 'S'
  },
  {
    id: 'Pos_Fun_0022',
    description: 'Sinhala English mix informal sentence',
    input: 'dharuvo oya facebook ekema inne naethuva pothak pathak balaaganna.',
    expected: 'දරුවො ඔය facebook එකෙම ඉන්නේ නැතුව පොතක් පතක් බලාගන්න.', 
    type: 'M'
  },
  {
    id: 'Pos_Fun_0023',
    description: 'Simple informal sentence',
    input: 'amma dhaval kaema haedhuvaa mama kaeema kaala nidhaagaththaa.',
    expected: 'අම්ම දවල් කැම හැදුවා මම කෑම කාල නිදාගත්තා.', 
    type: 'S'
  },
  {
    id: 'Pos_Fun_0024',
    description: 'Repeated Words',
    input: 'hemin hemin aevith oyaa magee kanata kodhuralaa giyaa.',
    expected: 'හෙමින් හෙමින් ඇවිත් ඔයා මගේ කනට කොදුරලා ගියා.', 
    type: 'S'
  },
  
  // --- NEGATIVE SCENARIOS ---
  {
    id: 'Neg_Fun_0001',
    description: 'No spacing',
    input: 'mamayanawa',  //මමයනwඅ
    expected: 'මම යනවා', 
    type: 'S'
  },
  {
    id: 'Neg_Fun_0002',
    description: 'Email address',
    input: 'kulanigayathree@gmail.com',  //කුලනිගයත්‍රේ@gmail.com
    expected: 'kulanigayathree@gmail.com', 
    type: 'S'
  },
{
    id: 'Neg_Fun_0003',
    description: 'Repeated characters',
    input: 'verrrrrrrry gooooooood',  //වෙර්‍රර්‍රර්‍රර්‍රය් ගෝඕඕඕඩ්
    expected: 'very good', 
    type: 'S'
  },
{
    id: 'Neg_Fun_0004',
    description: 'Slang with repeated characters',
    input: 'adooooo eka supiiiiriyata thibba ban',  //අඩෝඕඔ එක සුපීඊරියට තිබ්බ බන්
    expected: 'අඩෝ එක සුපිරියට තිබ්බ බන්', 
    type: 'S'
  },
{
    id: 'Neg_Fun_0005',
    description: 'Negative sentence with wrong words',
    input: 'aththatama mata e wadeta yanna ba ban',  //අත්තටම මට එ wඅඩෙට යන්න බ බන්
    expected: 'ඇත්තටම මට ඒ වැඩෙට යන්න බෑ බන්', 
    type: 'S'
  },
{
    id: 'Neg_Fun_0006',
    description: 'Imformal sentense',
    input: 'aneeeeeh halooo matath oni e wage pandek',  //අනේඒඑහ් හලෝඔ මටත් ඔනි එ wage පන්ඩෙක්
    expected: 'අනේ හලෝ මටත් ඕනි එ වගේ පැන්ඩෙක්', 
    type: 'S'
  },
{
    id: 'Neg_Fun_0007',
    description: 'No spacing with Sinhala and English mix',
    input: 'matahetaudemacricketpractice',  //මටහෙටෞඩෙමcරිcකෙට්ප්‍රcටිcඑ
    expected: 'මට හෙට උදේම cricket practice', 
    type: 'S'
  },
{
    id: 'Neg_Fun_0008',
    description: 'Website URL',
    input: 'www.sambole.lk',  //www.සම්බොලෙ.ල්ක්
    expected: 'www.sambole.lk', 
    type: 'S'
  },
{
    id: 'Neg_Fun_0009',
    description: 'Complex Sinhala English mix',
    input: 'selena gomez ge concert eka balanna yanna ticket ganna ooni.',  //සෙලෙන ගොමෙz ගෙ concert එක බලන්න යන්න ticket ගන්න ඕනි.
    expected: 'selena gomez ගෙ concert එක බලන්න යන්න ticket ගන්න ඕනි.', 
    type: 'S'
  },
  {
    id: 'Neg_Fun_0010',
    description: 'Complex Sinhala English mix with wrong words',
    input: 'Sri Lanka cricket dan thiyena thathwe godak narakayi.',  //ස්‍රි Lanka cricket ඩන් තියෙන තතwඑ ගොඩක් නරකයි.
    expected: 'Sri Lanka cricket දැන් තියෙන තත්වෙ ගොඩක් නරකයි.', 
    type: 'S'
  },

  // --- UI SCENARIO ---
  {
    id: 'Pos_UI_0001',
    description: 'Verify input clears or updates',
    input: 'testing UI',
    expected: 'testing UI', 
    type: 'S'
  }
];

test.describe('IT3040 Assignment 1 - Translation Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    // *** OPTION 1 URL *** (Sinhala)
    await page.goto('https://www.swifttranslator.com/');
  });

  for (const data of testCases) {
    test(`${data.id}: ${data.description}`, async ({ page }) => {
      
      // 1. Locate Input (The textarea)
      const inputBox = page.locator('textarea').first();
      
      // 2. Clear and Type
      await inputBox.click();
      await inputBox.clear();
      await inputBox.fill(data.input);

      // 3. Wait for translation (10 seconds)
      await page.waitForTimeout(10000);

      // 4. Locate Output (The DIV we found in your logs)
      // We use the specific classes 'w-full' and 'whitespace-pre-wrap' to identify it uniquely
      const outputBox = page.locator('div.w-full.whitespace-pre-wrap').first();
      
      // 5. Get text
      // Since it is a DIV, we use .innerText() (not .inputValue)
      const actualOutput = await outputBox.innerText();

      // 6. Log result
      console.log(`\n--- TEST REPORT: ${data.id} ---`);
      console.log(`Input:    ${data.input}`);
      console.log(`Expected: ${data.expected}`);
      console.log(`Actual:   ${actualOutput}`);

      // 7. Assertion
      if (data.type === 'positive') {
         expect(actualOutput).toContain(data.expected);
      }
    });
  }
});