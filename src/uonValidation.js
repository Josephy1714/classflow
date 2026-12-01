const UON_HEADER = /\\b(?:UNIVERSITY\\s+OF\\s+NAIROBI|U\\.?O\\.?N\\.?)\\b/i;
const SUPPORTED_UON_PROFILE = /\\bMATH[\\s-]*BSC(?:[\\s-]*SDS)?\\b/i;

export function isUonTimetableText(text = '') {
  const source = String(text || '');
  return UON_HEADER.test(source) || SUPPORTED_UON_PROFILE.test(source);
}
