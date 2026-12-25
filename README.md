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

**Original project stack** · Gradient boosting · Time series

---

## Original study summary

Research-driven comparison of deep learning and gradient boosting models for air quality prediction on tabular time-series data, achieving a 79.9% error reduction over a published baseline.
