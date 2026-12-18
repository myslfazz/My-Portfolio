import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EDUCATION_ENTRY,
  EXPERIENCE_GROUP,
  HERO_DATA,
  NAV_ITEMS,
  PROJECTS,
  SKILLS_LIST,
  VOLUNTEERING_ENTRY,
} from '../data/portfolioData';
import {
  filterProjectsByCategory,
  getProjectCategoryCounts,
  getSkillMarqueeRows,
} from './portfolioLogic';

test('filterProjectsByCategory returns all 4 projects for All', () => {
  const result = filterProjectsByCategory(PROJECTS, 'All');
  assert.equal(result.length, 4);
});

test('filterProjectsByCategory filters Java & Backend, QA & Automation, and AI & Web accurately', () => {
  const javaProjects = filterProjectsByCategory(PROJECTS, 'Java & Backend');
  assert.deepEqual(
    javaProjects.map((p) => p.id),
    ['finedge-banking']
  );

  const qaProjects = filterProjectsByCategory(PROJECTS, 'QA & Automation');
  assert.deepEqual(
    qaProjects.map((p) => p.id),
    ['hostelease']
  );

  const aiWebProjects = filterProjectsByCategory(PROJECTS, 'AI & Web');
  assert.deepEqual(
    aiWebProjects.map((p) => p.id),
    ['intellichat', 'pharmalink']
  );
});

test('getProjectCategoryCounts sums match total projects', () => {
  const counts = getProjectCategoryCounts(PROJECTS);
  assert.equal(counts.All, 4);
  assert.equal(counts['Java & Backend'], 1);
  assert.equal(counts['QA & Automation'], 1);
  assert.equal(counts['AI & Web'], 2);
});

test('getSkillMarqueeRows distributes all 24 required skills evenly across 3 rows', () => {
  assert.equal(SKILLS_LIST.length, 24);
  const rows = getSkillMarqueeRows(SKILLS_LIST, 3);
  assert.equal(rows.length, 3);
  assert.deepEqual(
    rows.map((r) => r.length),
    [8, 8, 8]
  );
  const labels = rows.flat().map((s) => s.label);
  for (const required of [
    'Java',
    'Python',
    'SQL',
    'MySQL',
    'JDBC',
    'Servlets',
    'JSP',
    'REST APIs',
    'HTML5',
    'CSS3',
    'JavaScript',
    'Bootstrap',
    'Selenium',
    'Manual Testing',
    'Test Automation',
    'API Testing',
    'OOP',
    'DBMS',
    'Data Structures',
    'Git',
    'GitHub',
    'VS Code',
    'AWS',
    'AI-Assisted Dev & QA',
  ]) {
    assert.ok(labels.includes(required), `Missing required skill: ${required}`);
  }
});

test('section structure, content guards, and education separation are intact', () => {
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    [
      'About',
      'Skills',
      'Experience',
      'Volunteering',
      'Projects',
      'Certifications',
      'Education',
      'Contact',
    ]
  );
  assert.equal(EXPERIENCE_GROUP.roles.length, 2);
  assert.equal(VOLUNTEERING_ENTRY.organization, 'Google Developers Group');
  assert.equal(EDUCATION_ENTRY.cgpa, '8.1');
  const heroSerialized = JSON.stringify(HERO_DATA).toLowerCase();
  assert.ok(!heroSerialized.includes('be yourself'), 'Hero data must not include Be Yourself');
  assert.ok(!heroSerialized.includes('cgpa'), 'Hero data must not repeat CGPA');
});
