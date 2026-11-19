# P0 workbook snapshot review — 1 November 2026

File reviewed: P0_Model_Fraud_Monitoring_STARTER.xlsx (snapshot modified 1 November 2026, 10:45 local time). Read-only inspection of sheets, table ranges, embedded Power Query and stored formula values; original workbook not changed in this review.

## Present in the workbook

- 13 worksheets; Raw Capture table contains 86 records.
- PQ_Fraud contains 49 rows; PQ_Payments contains 480 rows.
- Power Query definitions for fraud and payments are embedded; the fraud query includes the seven revised 2024 instrument values with an anti-join to prevent duplicate supplementation.
- 4 PivotTables and 2 charts are present.
- 14 KPI result cells are populated, including 2025 headline amount EUR 179.04m, volume 510,840 and headline growth 27.2%.
- The current direct debit amount capture is EUR 12,210 (rounded); exact official Chart 1 amount is EUR 12,207.98.

These are observed structures and cached values, not proof of a successful fresh recalculation or native Mac Excel refresh.

## Open items before the workbook can be handed over as complete

1. Four trend formulas on 08_KPI与透视 (F6/F9/F10/F11) contain #REF! references suppressed by IFERROR. No cached Excel error is visible, but the formulas require repair.
2. Several rate validation cells compare basis-point outputs against decimal references. Standardise units first: rate in bps = amount / matched denominator × 10,000. Reassess the direct-debit rate after the source-unit issue is resolved; do not preserve an expected failure as an acceptance target.
3. Fraud values and payment denominators have different instrument coverage: the payment table has five instrument categories; the complete fraud exhibit has seven. Do not use a mismatched aggregate denominator.
4. The two current charts use different year/metric selections; they are not a comparable pair. The workbook does not contain the full official instrument-volume data for both years. The web exhibit uses a separate official-source reconstruction.
5. The cleaning log contains three recorded decisions. The existing guide's eight-entry target is not satisfied by prefilled IDs.
6. The findings/recommendation and handover sections remain largely templates; no finished one-page memo or cost-based resource allocation is evidenced.
7. Embedded Power Query includes local-file dependencies. Successful Refresh All and downstream PivotTable/chart updates in the original Mac Excel workbook remain unverified.

## Acceptance guidance

Treat the current project as a completed source-reconciliation and descriptive-analysis case study within a larger workbook project still in progress. Do not label the entire starter workflow, all KPIs, all QA flags, or the refreshable workbook as complete. A useful next release should fix references and validation units, complete matched-denominator rates, verify refresh in Mac Excel, and finish evidence-backed findings and handover.

Source verification: CBI official Chart 1, retrieved 1 November 2026. Annual instrument sums reconcile to the displayed annual headlines. The source body's direct-debit unit conflict is preserved in method-notes.md. No official erratum was verified.
