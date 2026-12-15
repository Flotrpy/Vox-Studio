# Changelog

## 0.2.0 — 2026-12-15

### Added

- Multi-object editing in the Inspector: with several objects selected, **Active, Static, Tag and
  Layer** apply to all of them as a single undo step. When the objects disagree, Active and Static
  show a dash and Tag and Layer show "—". Name and component fields still edit only the object the
  Inspector shows; the note at the top of the panel says so.
- Six unit tests and one browser test for multi-object edits.
- Dependabot, issue forms and a pull request template.

### Fixed

- The "mixed" checkbox style existed in the CSS but never showed: the dash was squeezed to zero width
  by the flex layout. It is now centered in the box.

## 0.1.0

First release: browser editor, Vox Agent helper, Play mode, builds.
