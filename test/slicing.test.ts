import fs from 'node:fs/promises'
import { join } from 'node:path'

import { expect, it } from 'vitest'
import { merge, slice } from '../utils/slicing'

const chunkSize = 64

it('slice string', async () => {
  const input = await fs.readFile('test/mock-data.json', 'utf-8')
  const chunks = slice(input, chunkSize)

  expect(chunks.length).toBeGreaterThan(1)
  expect(chunks.every(chunk => chunk[4].length <= chunkSize)).toBe(true)
  expect(merge(chunks)).toBe(input)
})

it.each([
  'mock-data.json',
  'SampleJPGImage_100kbmb.jpg', // Sample JPG fixture from sample-videos.com.
])('slice binary: %s', async (filename) => {
  const input = Uint8Array.from(await fs.readFile(join('test', filename)))
  const chunks = slice(input.buffer, chunkSize)

  expect(chunks.length).toBeGreaterThan(1)
  expect(chunks.every(chunk => chunk[4].length <= chunkSize)).toBe(true)

  const recovered = merge(chunks)
  expect(recovered).toBeInstanceOf(ArrayBuffer)
  expect(new Uint8Array(recovered as ArrayBuffer)).toEqual(input)
})
