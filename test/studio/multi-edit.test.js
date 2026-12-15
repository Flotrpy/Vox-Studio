import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Editor } from '../../studio/js/core/editor.js';
import { setFieldsCommand } from '../../studio/js/core/commands.js';

function twoObjects() {
  const editor = new Editor();
  const a = editor.scene.createEntity({ name: 'A' });
  const b = editor.scene.createEntity({ name: 'B' });
  const c = editor.scene.createEntity({ name: 'C' });
  return { editor, a, b, c };
}

test('setFieldOnMany changes every object in one undo step', () => {
  const { editor, a, b, c } = twoObjects();
  const before = editor.history.undoStack.length;
  editor.setFieldOnMany([a, b], ['tag'], 'Player', 'Change Tag');
  assert.equal(editor.scene.get(a).tag, 'Player');
  assert.equal(editor.scene.get(b).tag, 'Player');
  assert.notEqual(editor.scene.get(c).tag, 'Player');
  assert.equal(editor.history.undoStack.length, before + 1);
  editor.undo();
  assert.notEqual(editor.scene.get(a).tag, 'Player');
  assert.notEqual(editor.scene.get(b).tag, 'Player');
  editor.redo();
  assert.equal(editor.scene.get(a).tag, 'Player');
  assert.equal(editor.scene.get(b).tag, 'Player');
});

test('each object keeps its own previous value on undo', () => {
  const { editor, a, b } = twoObjects();
  editor.scene.setField(a, ['layer'], 'UI');
  editor.setFieldOnMany([a, b], ['layer'], 'Water', 'Change Layer');
  editor.undo();
  assert.equal(editor.scene.get(a).layer, 'UI');
  assert.equal(editor.scene.get(b).layer, 'Default');
});

test('setting the value they already have records nothing', () => {
  const { editor, a, b } = twoObjects();
  const before = editor.history.undoStack.length;
  editor.setFieldOnMany([a, b], ['active'], true, 'Activate');
  assert.equal(editor.history.undoStack.length, before);
});

test('ids that are not in the scene are skipped', () => {
  const { editor, a } = twoObjects();
  editor.setFieldOnMany([a, 'gone'], ['static'], true, 'Change Static');
  assert.equal(editor.scene.get(a).static, true);
  editor.setFieldOnMany(['gone'], ['static'], false, 'Change Static');
  assert.equal(editor.scene.get(a).static, true);
});

test('one object takes the ordinary single-object path', () => {
  const { editor, a } = twoObjects();
  editor.setFieldOnMany([a], ['active'], false, 'Deactivate');
  assert.equal(editor.scene.get(a).active, false);
  assert.equal(editor.history.undoStack.at(-1).label, 'Deactivate');
});

test('setFieldsCommand is a no-op when nothing differs', () => {
  const { editor, a, b } = twoObjects();
  const cmd = setFieldsCommand(editor.scene, [
    { id: a, path: ['tag'], before: 'Untagged', after: 'Untagged' },
    { id: b, path: ['tag'], before: 'Untagged', after: 'Untagged' },
  ]);
  assert.equal(cmd.isNoop(), true);
});
