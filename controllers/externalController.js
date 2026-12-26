const packageInfo = require('../package.json');

const MYMEMORY_URL = 'https://api.mymemory.translated.net/get';
const SOURCE_LANG = 'en';
const TARGET_LANG = 'kk';

function getInfo(req, res) {
  res.status(200).json({
    name: 'Tazatil',
    version: packageInfo.version,
    team: ['Mikhail Gulyayev', 'Beknur Abdykhamit', 'Miras Zhumazhan'],
    group: 'IT-2512'
  });
}

async function getExternal(req, res) {
  const word =
    typeof req.query.word === 'string' && req.query.word.trim()
      ? req.query.word.trim()
      : 'hello';

  const url = `${MYMEMORY_URL}?q=${encodeURIComponent(word)}&langpair=${SOURCE_LANG}|${TARGET_LANG}`;

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    const data = await response.json();

    if (!response.ok || Number(data.responseStatus) !== 200) {
      return res.status(502).json({ error: 'External API unavailable' });
    }

    res.status(200).json({
      source: 'MyMemory',
      word,
      translation: data.responseData.translatedText,
      sourceLang: SOURCE_LANG,
      targetLang: TARGET_LANG,
      match: data.responseData.match
    });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: 'External API unavailable' });
  }
}

module.exports = { getInfo, getExternal };
