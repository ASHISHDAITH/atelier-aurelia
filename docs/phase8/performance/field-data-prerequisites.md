# Field Data Prerequisites

**Date:** 2026-12-10  
**Status:** UNAVAILABLE.

The only configured metadata base in the local application is https://atelier-aurelia.example, a placeholder rather than an actual production or authorized staging origin. No active privacy-preserving RUM implementation or legitimate CrUX/origin field dataset was located. Phase 6 local/Lighthouse measurements remain lab-only.

No public deployment or user-data collection was performed. Before field evidence can be obtained, configure an authorized real HTTPS staging or production origin. First query CrUX for that origin and report coverage and measurement window. If first-party RUM is later approved, collect only aggregated Core Web Vitals with short retention, no cookies or persistent identifiers, and appropriate disclosure/consent. Validate it on private staging. Do not add analytics in this phase.
