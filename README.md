# Forecasting air quality in Montréal

**[Run the interactive demo ↗](https://myriamlmiii.github.io/myriamlmiii/#air)** · [Experiment index](https://github.com/myriamlmiii/myriamlmiii/blob/main/PROJECTS.md)

Can a rolling average anticipate a sudden evening spike? Every one-hour prediction uses past observations only. Compare mean absolute error against the last observed value. This baseline exercise uses an invented series and does not reproduce the study’s forecasts.

### Run the example locally

I built this standalone JavaScript example to make the project easy to try. It runs on Node.js 20 or newer with no packages, sign-in or external services. The browser and command line use the same calculation.

```sh
node demo/air.js '[4, "Evening spike"]'
node --test demo/air.test.cjs
```

[Implementation](demo/air.js) · [Tests](demo/air.test.cjs) · [Example input and output](demo/example.json)

## Compare the same forecast hours

A 4-hour moving average can start forecasting at hour 4. A 12-hour average must wait until hour 12. Comparing their default errors would mix two effects, the choice of window and the choice of hours.

The [comparison script](demo/compare-windows.cjs) scores all five windows on hours 12 through 23. It also scores the last observed value on those same hours. Run both scenarios and the [regression tests](demo/compare-windows.test.cjs) from the repository root.

```sh
node demo/compare-windows.cjs
node --test demo/air.test.cjs demo/compare-windows.test.cjs
```

| History | Calm day MAE | Evening spike MAE |
| --- | ---: | ---: |
| Last observation | 2.750 | 8.917 |
| 2 hours | 3.667 | 12.000 |
| 4 hours | 4.479 | 15.104 |
| 8 hours | 5.771 | 15.521 |
| 12 hours | 7.611 | 17.319 |

On these synthetic examples, the last observation gives the smallest mean absolute error. The four-hour average lags behind a sudden change. At hour 18, it predicts 47.25 from the preceding four values in both scenarios, even though the observed values differ. A test checks this explicitly to catch accidental use of the target hour.

**Original project stack** · Gradient boosting · Time series

---

## Original study summary

Research-driven comparison of deep learning and gradient boosting models for air quality prediction on tabular time-series data, achieving a 79.9% error reduction over a published baseline.
