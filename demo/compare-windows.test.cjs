'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const compare = require('./compare-windows.cjs')
const air = require('./air.js')

test('windows use the same hours even when unordered or repeated', () => {
  const rows = compare('Calm', [4, 1, 8, 4])
  assert.deepEqual(rows.map(r => r.window), [4, 1, 8])
  for (const row of rows) {
    assert.equal(row.firstHour, 8)
    assert.equal(row.count, 16)
    assert.equal(row.lastValueMAE, rows[0].lastValueMAE)
  }
  assert.equal(rows[1].movingAverageMAE, rows[1].lastValueMAE)
})

test('a four-hour forecast uses only observations before the spike', () => {
  const at = scenario => air(4, scenario).predictions.find(p => p.hour === 18)
  const calm = at('Calm')
  const spike = at('Evening spike')
  assert.notEqual(spike.actual, calm.actual)
  assert.equal(spike.mean, (44 + 47 + 48 + 50) / 4)
  assert.equal(spike.mean, calm.mean)
  assert.equal(spike.last, 50)
})

test('last-value MAE matches the differences for hours 12 to 23', () => {
  const observed = [43, 39, 41, 44, 47, 48, 50, 79, 92, 83, 66, 44, 42]
  const expected = observed.slice(1).reduce((s, x, i) => s + Math.abs(x - observed[i]), 0) / 12
  for (const row of compare('Evening spike')) {
    assert.equal(row.count, 12)
    assert.equal(row.lastValueMAE, expected)
  }
})

test('invalid windows and unknown scenarios are rejected', () => {
  for (const bad of [[], [0], [13], [1.5], ['4'], null]) {
    assert.throws(() => compare('Calm', bad), RangeError)
  }
  assert.throws(() => compare('unknown'), RangeError)
})
