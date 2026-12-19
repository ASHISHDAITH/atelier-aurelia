# Privacy-Conscious Field Measurement Plan

Do not deploy publicly or collect real-user data until an actual HTTPS origin and staging/release authorization exist.

1. Confirm a real staging or production origin and access owner.
2. Query CrUX for that exact origin. Record eligibility, coverage, device/form-factor scope and the 28-day reporting window. Do not treat missing CrUX coverage as a zero or a pass.
3. If additional evidence is needed, authorize a minimal first-party Web Vitals collector for LCP, INP and CLS only. Do not collect URLs with query strings, user identifiers, precise location, advertising IDs, session replay, or cross-site data.
4. Aggregate by route class and device class, apply short documented retention, restrict access, and avoid cookies or persistent identifiers.
5. Provide clear disclosures and obtain consent where required by applicable policy or law. Review the design with the privacy owner before collection.
6. Test the collector on private staging, confirm no personal data is transmitted or retained, then review percentile results and sample sizes. Keep lab, CrUX origin and RUM datasets distinct.

This is a proposal only. No RUM code was added and no real-user measurement was collected.
