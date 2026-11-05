import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const source = await readFile(new URL('../components/masonry-grid.tsx', import.meta.url), 'utf8')

test('masonry uses CSS columns so late image sizing cannot overlap cards', () => {
  assert.match(source, /columns-1/)
  assert.match(source, /sm:columns-2/)
  assert.match(source, /lg:columns-3/)
  assert.match(source, /break-inside-avoid/)
  assert.doesNotMatch(source, /ResizeObserver/)
  assert.doesNotMatch(source, /gridRowEnd/)
})
