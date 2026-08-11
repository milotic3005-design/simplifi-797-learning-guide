import { test } from 'node:test';
import assert from 'node:assert';
import { cls } from './themes.js';

test('cls theme mapping', async (t) => {
  await t.test('info theme', () => {
    assert.deepStrictEqual(cls('info'), {
      accent: "var(--info)",
      accent2: "var(--info-2)",
      tint: "var(--info-tint)",
      ink: "ink-info",
      bar: "bar-info",
      tintBg: "bg-tint-info",
      label: "INFO",
    });
  });

  await t.test('success theme', () => {
    assert.deepStrictEqual(cls('success'), {
      accent: "var(--success)",
      accent2: "var(--success-2)",
      tint: "var(--success-tint)",
      ink: "ink-success",
      bar: "bar-success",
      tintBg: "bg-tint-success",
      label: "PRACTICE",
    });
  });

  await t.test('warning theme', () => {
    assert.deepStrictEqual(cls('warning'), {
      accent: "var(--warning)",
      accent2: "var(--warning-2)",
      tint: "var(--warning-tint)",
      ink: "ink-warning",
      bar: "bar-warning",
      tintBg: "bg-tint-warning",
      label: "CAUTION",
    });
  });

  await t.test('danger theme', () => {
    assert.deepStrictEqual(cls('danger'), {
      accent: "var(--danger)",
      accent2: "var(--danger-2)",
      tint: "var(--danger-tint)",
      ink: "ink-danger",
      bar: "bar-danger",
      tintBg: "bg-tint-danger",
      label: "HAZARD",
    });
  });

  await t.test('neutral theme', () => {
    assert.deepStrictEqual(cls('neutral'), {
      accent: "var(--ink)",
      accent2: "var(--ink-2)",
      tint: "rgba(15,17,35,0.06)",
      ink: "text-ink",
      bar: "bar-ink",
      tintBg: "",
      label: "FOUNDATION",
    });
  });

  await t.test('default case (unknown theme)', () => {
    assert.deepStrictEqual(cls('unknown-theme-value'), {
      accent: "var(--ink)",
      accent2: "var(--ink-2)",
      tint: "rgba(15,17,35,0.06)",
      ink: "text-ink",
      bar: "bar-ink",
      tintBg: "",
      label: "FOUNDATION",
    });
  });
});
