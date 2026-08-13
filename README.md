# FloodLens Jakarta

FloodLens is an explainable flood-risk decision system designed for Jakarta's last-mile monitoring gap. It combines rainfall, sewer water level, drainage flow, obstruction estimates, elevation context, and sensor agreement into a neighborhood risk state, confidence estimate, action window, and ordered response chain.

## Project lineage

FloodLens continues a real engineering progression:

1. In 2023, the BJI2 team proposed a Smart Sewer system for the I²Tech Olympiad IoT & Data Analytics challenge. The design included ultrasonic sensing, Arduino-to-cloud telemetry, yellow/orange/red alerts, municipal visualization, SMS warnings, pumps, and actuator response.
2. In 2025, a Universitas Indonesia embedded-systems project implemented water-level acquisition, threshold detection, LEDs, buzzer, LCD output, servo actuation, time-series logging, smoothing, peak detection, and anomaly analysis.
3. FloodLens adds an interpretable city decision layer that exposes drivers and uncertainty rather than producing an unexplained alert.

## Current demonstration

- interactive Jakarta neighborhood digital twin
- four-stream sensor-fusion scenario engine
- prediction confidence based on signal agreement
- yellow, orange, and red response protocols
- estimated response window
- explainable risk-driver decomposition
- ordered human-in-the-loop action chain
- raw and smoothed sensor visualizations
- documented sensor-to-action architecture

The demonstration uses configurable scenarios and a deterministic, interpretable model. It is not an official forecast and does not replace BMKG, BPBD, or field measurements.

## Validation roadmap

The next research stage pairs deployed sensor nodes with rainfall observations and labeled flood events, evaluates precision and recall across neighborhoods, measures alert lead time, calibrates probability estimates, and tests sensor failure modes under debris and connectivity loss.

## Development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Run the production checks with:

```bash
npm run lint
npm test
```

## Author

Shannon Aurelia Widjaja, Electrical Engineering, Universitas Indonesia.
