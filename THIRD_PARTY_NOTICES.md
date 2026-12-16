# Third-Party Notices

Vox Studio includes the following third-party software. Each component is
used under its own license, reproduced or referenced below.

## three.js r160 (0.160.1)

- Files: `studio/vendor/three/three.module.min.js` (unmodified build)
- Source: https://github.com/mrdoob/three.js (npm package `three@0.160.1`)
- License: MIT, full text in `studio/vendor/three/LICENSE`
- Standalone builds (`play.html`) embed the same unmodified file, which keeps
  its license header.

```
The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## Development only

- `@playwright/test` 1.56.1 (Apache License 2.0), used to run the browser
  tests. It is a dev dependency and is not shipped in the editor or in
  builds.

Everything else in this repository (code, icons, logo, styles) is original
work under the project's MIT license.

## Inter and JetBrains Mono

- Files: `studio/vendor/fonts/*.woff2` (Latin subsets from the `@fontsource` packages, unmodified)
- Sources: https://github.com/rsms/inter and https://github.com/JetBrains/JetBrainsMono
- License: SIL Open Font License 1.1, texts in `studio/vendor/fonts/LICENSE-Inter.txt` and `LICENSE-JetBrainsMono.txt`
