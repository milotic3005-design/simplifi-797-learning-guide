import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { modulePrereqs, modulePhase, buildModuleGuide, buildLessonGuide } from './guidance.js';

// Get the real courses and study path to make data-driven assertions
import coursesData from './courses.json' with { type: 'json' };
import studyPathData from './study-path-and-exam-prep.json' with { type: 'json' };

const ALL_MODULES = coursesData.modules;
const PHASES = studyPathData.studyPath.phases;

describe('guidance helpers', () => {
  describe('modulePhase', () => {
    test('returns phase metadata for an existing module id', () => {
      // Find the first phase and its first module
      const firstPhase = PHASES[0];
      const moduleId = firstPhase.modules[0];

      const phase = modulePhase(moduleId);

      assert.ok(phase);
      assert.strictEqual(phase.phase, firstPhase.phase);
      assert.strictEqual(phase.label, firstPhase.label);
      assert.strictEqual(phase.theme, firstPhase.theme);
    });

    test('returns null for an invalid module id', () => {
      assert.strictEqual(modulePhase(999999), null);
    });
  });

  describe('modulePrereqs', () => {
    test('returns empty array for an invalid module id', () => {
      assert.deepEqual(modulePrereqs(999999), []);
    });

    test('returns correct prerequisites for the first module in Phase 1', () => {
      const firstPhase = PHASES[0];
      const firstModuleId = firstPhase.modules[0];

      // The very first module should have no prerequisites
      const prereqs = modulePrereqs(firstModuleId);
      assert.deepEqual(prereqs, []);
    });

    test('returns correct prerequisites for the second module in Phase 1', () => {
      const firstPhase = PHASES[0];
      if (firstPhase.modules.length > 1) {
        const secondModuleId = firstPhase.modules[1];

        // The second module should have the first module as a prerequisite
        const prereqs = modulePrereqs(secondModuleId);
        assert.strictEqual(prereqs.length, 1);
        assert.strictEqual(prereqs[0].id, firstPhase.modules[0]);
      }
    });

    test('returns correct prerequisites for a module in Phase 2', () => {
      if (PHASES.length > 1) {
        const phase2 = PHASES[1];
        const phase1 = PHASES[0];

        const firstModuleInPhase2 = phase2.modules[0];

        const prereqs = modulePrereqs(firstModuleInPhase2);

        // It should have all modules from phase 1 as prerequisites
        assert.strictEqual(prereqs.length, phase1.modules.length);
        const expectedPrereqIds = phase1.modules;

        assert.deepEqual(prereqs.map(p => p.id).sort(), [...expectedPrereqIds].sort());
      }
    });
  });

  describe('buildModuleGuide', () => {
    test('builds correct module guide for a valid module', () => {
      const firstModule = ALL_MODULES[0];

      const guide = buildModuleGuide(firstModule);

      assert.strictEqual(guide.estMinutes, firstModule.courses.length * 16);
      assert.strictEqual(guide.courseCount, firstModule.courses.length);
      assert.ok(guide.phase);

      // Sequence should match the courses array
      assert.strictEqual(guide.sequence.length, firstModule.courses.length);
      assert.deepEqual(guide.sequence[0], {
        ord: 1,
        id: firstModule.courses[0].id,
        title: firstModule.courses[0].title
      });

      assert.deepEqual(guide.learningGoals, firstModule.mustKnow);
      assert.strictEqual(guide.afterChapter.length, 4);
    });
  });

  describe('buildLessonGuide', () => {
    test('builds correct lesson guide without module context', () => {
      const mockLesson = {
        sections: [
          { heading: 'Sec 1', body: 'This is a short sentence.' },
          { heading: 'Sec 2', body: 'This is a much longer sentence that spans well over the 140 character limit to test the truncation functionality of the preview generator accurately.' }
        ],
        keyTerms: ['term 1', 'term 2'],
        selfCheck: ['q1'],
        objectives: ['obj 1']
      };

      const guide = buildLessonGuide(mockLesson, null);

      assert.strictEqual(guide.readingMin, 6); // Math.max(6, Math.round(2 * 2.5))
      assert.strictEqual(guide.totalSections, 2);
      assert.strictEqual(guide.keyTermsCount, 2);
      assert.strictEqual(guide.selfCheckCount, 1);
      assert.deepEqual(guide.objectives, ['obj 1']);
      assert.strictEqual(guide.phase, null);
      assert.strictEqual(guide.moduleNumber, undefined);
      assert.strictEqual(guide.moduleTitle, undefined);
      assert.strictEqual(guide.sectionPreviews.length, 2);

      // Test preview generation
      assert.strictEqual(guide.sectionPreviews[0].heading, 'Sec 1');
      assert.strictEqual(guide.sectionPreviews[0].preview, 'This is a short sentence..');

      assert.strictEqual(guide.sectionPreviews[1].heading, 'Sec 2');
      assert.strictEqual(guide.sectionPreviews[1].preview, 'This is a much longer sentence that spans well over the 140 character limit to test the truncation functionality of the preview generator…');

      assert.strictEqual(guide.pacing.length, 5);
      assert.match(guide.pacing[0].detail, /2 sections/);
      assert.match(guide.pacing[4].detail, /1 Self-Check/);
    });

    test('builds correct lesson guide with module context', () => {
      const mockLesson = {
        sections: [{ heading: 'Sec', body: 'Body.' }],
        keyTerms: [],
        selfCheck: [],
        objectives: []
      };

      // We know module 1 is in Phase 1
      const mockModule = ALL_MODULES[0];

      const guide = buildLessonGuide(mockLesson, mockModule);

      assert.ok(guide.phase);
      assert.strictEqual(guide.phase.phase, 1);
      assert.strictEqual(guide.moduleNumber, mockModule.number);
      assert.strictEqual(guide.moduleTitle, mockModule.title);
    });
  });
});
