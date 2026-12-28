'use strict'

const air = require('./air.js')

/** Compare moving averages against the last value on identical forecast hours. */
function compareWindows(scenario, windows = [1, 2, 4, 8, 12]) {
  if (!['Calm', 'Evening spike'].includes(scenario)) {
    throw new RangeError('Choose Calm or Evening spike')
  }
  if (!Array.isArray(windows) || windows.length === 0 ||
      !windows.every(n => Number.isInteger(n) && n >= 1 && n <= 12)) {
    throw new RangeError('Supply at least one window from 1 to 12 hours')
  }
  const sizes = [...new Set(windows)]
  // A longer history delays the first forecast. Score every model only
  // after the longest window is available, even for the one-hour baseline.
  const start = Math.max(...sizes)
  return sizes.map(window => {
    const rows = air(window, scenario).predictions.filter(p => p.hour >= start)
    const mae = key =>
      rows.reduce((sum, p) => sum + Math.abs(p.actual - p[key]), 0) / rows.length
    return {
      window,
      firstHour: start,
      count: rows.length,
      movingAverageMAE: mae('mean'),
      lastValueMAE: mae('last')
    }
  })
}

module.exports = compareWindows

if (require.main === module) {
  for (const scenario of ['Calm', 'Evening spike']) {
    console.log(scenario)
    console.table(compareWindows(scenario).map(row => ({
      ...row,
      movingAverageMAE: row.movingAverageMAE.toFixed(3),
      lastValueMAE: row.lastValueMAE.toFixed(3)
    })))
  }
}
