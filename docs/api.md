# API design

zarrin-rate separates **fetching** (providers), **normalization** (multi-base conversion, metals in troy ounces) and **presentation** (dashboard/API), so a new rate source can be added without touching consumers.

Concepts:
- **Base currency** — every rate can be expressed against any supported base; conversions go through a pivot to avoid pairwise drift.
- **Historical series** — timestamped snapshots enable charts, change %, and volatility windows.
- **Caching** — provider responses are cached with a short TTL; stale data is labelled, never silently presented as live.

> Endpoint specifics live in the source; this page documents the design contract. Contributions adding a provider should include tests with recorded fixtures (no live calls in CI).
