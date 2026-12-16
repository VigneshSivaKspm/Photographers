export function getComputedStyleFilter(styleObj, viewMode, showOriginal) {
  if (showOriginal) {
    return viewMode === 'monochrome' ? 'grayscale(100%)' : 'none';
  }
  const baseFilter = styleObj?.cssFilter || 'none';
  if (viewMode === 'monochrome') {
    if (baseFilter.includes('grayscale')) return baseFilter;
    return `${baseFilter === 'none' ? '' : baseFilter + ' '}grayscale(100%)`.trim();
  }
  return baseFilter;
}
