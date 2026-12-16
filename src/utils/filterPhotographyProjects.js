export function filterPhotographyProjects(projects, activeFilter) {
  if (!activeFilter || activeFilter === 'All Projects') {
    return projects;
  }
  return projects.filter(
    (project) =>
      project.filterCategory === activeFilter ||
      project.discipline.toLowerCase().includes(activeFilter.toLowerCase())
  );
}
