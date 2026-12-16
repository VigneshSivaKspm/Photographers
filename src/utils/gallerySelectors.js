export function filterGalleryItems(items, activeFilter) {
  if (!activeFilter || activeFilter === 'All Frames') {
    return items;
  }
  if (activeFilter === 'Monochrome') {
    return items.filter((item) => item.isMonochrome);
  }
  return items.filter(
    (item) =>
      item.category === activeFilter ||
      (Array.isArray(item.tags) && item.tags.includes(activeFilter))
  );
}
