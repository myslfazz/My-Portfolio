import {
  PROJECTS,
  PROJECT_FILTERS,
  SKILLS_LIST,
  type ProjectFilter,
  type ProjectItem,
  type SkillBadgeItem,
} from '../data/portfolioData';

export function filterProjectsByCategory(
  projects: ProjectItem[],
  filter: ProjectFilter
): ProjectItem[] {
  if (filter === 'All') {
    return projects;
  }
  return projects.filter((project) => project.categories.includes(filter));
}

export function getProjectCategoryCounts(
  projects: ProjectItem[] = PROJECTS
): Record<ProjectFilter, number> {
  const counts = {} as Record<ProjectFilter, number>;
  for (const filter of PROJECT_FILTERS) {
    counts[filter] = filterProjectsByCategory(projects, filter).length;
  }
  return counts;
}

/**
 * Partitions the 24 flowing skills cleanly across 3 marquee rows
 * while preserving exact order and guaranteeing zero dropped items.
 */
export function getSkillMarqueeRows(
  skills: SkillBadgeItem[] = SKILLS_LIST,
  rowCount: number = 3
): SkillBadgeItem[][] {
  if (rowCount <= 1 || skills.length === 0) {
    return [skills];
  }
  const perRow = Math.ceil(skills.length / rowCount);
  const rows: SkillBadgeItem[][] = [];
  for (let i = 0; i < rowCount; i++) {
    rows.push(skills.slice(i * perRow, (i + 1) * perRow));
  }
  return rows;
}
