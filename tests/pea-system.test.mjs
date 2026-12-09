import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

test('All 34 required Claude Skills exist with valid YAML frontmatter', () => {
  const expectedSkills = [
    'portfolio-evidence-assistant', 'portfolio-full-audit', 'portfolio-evidence-validation',
    'portfolio-visual-design', 'portfolio-creative-direction', 'portfolio-motion-design',
    'portfolio-visual-asset-builder', 'portfolio-interactive-prototypes', 'portfolio-case-study-builder',
    'portfolio-storytelling', 'portfolio-research', 'portfolio-product-strategy',
    'portfolio-design-system', 'portfolio-frontend-engineering', 'portfolio-ai-experiences',
    'portfolio-accessibility', 'portfolio-performance', 'portfolio-google-l6-review',
    'portfolio-interview-readiness', 'portfolio-quality-assurance',
    'portfolio-vercel-deployment', 'portfolio-performance-monitoring', 'portfolio-cost-optimization',
    'portfolio-preview-review', 'portfolio-production-qa', 'portfolio-ai-demo-builder',
    'staff-level-story-builder', 'resume-results-methodology', 'metric-defense',
    'strategic-decision-reconstruction', 'cross-team-influence', 'adoption-and-governance',
    'google-l6-interview-defense', 'evidence-validation'
  ];
  for (const s of expectedSkills) {
    const p = path.join(ROOT, '.claude', 'skills', s, 'SKILL.md');
    assert.ok(fs.existsSync(p), `Missing skill: ${s}`);
    const txt = fs.readFileSync(p, 'utf8');
    assert.ok(txt.startsWith('---\nname: ' + s), `Invalid frontmatter in ${s}`);
  }
});

test('All 11 specialized Claude Subagents exist with valid frontmatter', () => {
  const expectedAgents = [
    'principal-design-reviewer', 'creative-director', 'motion-designer',
    'staff-product-strategist', 'evidence-auditor', 'ux-research-reviewer',
    'frontend-engineer', 'accessibility-reviewer', 'performance-reviewer',
    'google-ux-evaluator', 'regression-tester'
  ];
  for (const a of expectedAgents) {
    const p = path.join(ROOT, '.claude', 'agents', `${a}.md`);
    assert.ok(fs.existsSync(p), `Missing agent: ${a}`);
    const txt = fs.readFileSync(p, 'utf8');
    assert.ok(txt.startsWith('---\nname: ' + a), `Invalid agent frontmatter in ${a}`);
  }
});

test('All 39 persistent knowledge documents, 14 stories, 140 Q&As, and CLAUDE.md exist', () => {
  assert.ok(fs.existsSync(path.join(ROOT, 'CLAUDE.md')));
  const docs = fs.readdirSync(path.join(ROOT, 'portfolio-evidence-assistant')).filter(f => f.endsWith('.md'));
  assert.ok(docs.length >= 39, `Expected >= 39 persistent docs, found ${docs.length}`);
  const stories = fs.readFileSync(path.join(ROOT, 'portfolio-evidence-assistant', 'STAFF_LEVEL_PROFESSIONAL_STORIES.md'), 'utf8');
  assert.equal((stories.match(/^## Story \d{2} —/gm) || []).length, 14, 'Expected all 14 stories');
  const qas = fs.readFileSync(path.join(ROOT, 'portfolio-evidence-assistant', 'GOOGLE_L6_FOLLOW_UP_QUESTIONS.md'), 'utf8');
  assert.equal((qas.match(/^\d+\. \*\*Q:\*\*/gm) || []).length, 140, 'Expected 140 follow-up Q&As');
  assert.ok(fs.existsSync(path.join(ROOT, 'reporting-standards', 'index.html')), 'Missing reporting-standards playground');
});

test('Static vercel.json and reduced-motion motion-tokens.css are valid and zero-cost', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  assert.equal(cfg.cleanUrls, true);
  assert.equal(cfg.functions, undefined, 'Zero serverless functions allowed by default');
  const css = fs.readFileSync(path.join(ROOT, 'motion-tokens.css'), 'utf8');
  assert.ok(css.includes('prefers-reduced-motion: reduce'));
});

test('Showcase HTML has zero API keys or paid service dependencies', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(!/sk-[a-zA-Z0-9]{20,}|AIza[0-9A-Za-z_-]{35}/.test(html), 'No API keys in public HTML');
  assert.ok(!/higgsfield|midjourney|runway/i.test(html), 'No paid creative tool references in public HTML');
});
