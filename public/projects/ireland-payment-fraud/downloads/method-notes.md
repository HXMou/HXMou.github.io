# Ireland payment fraud — evidence notes

Reviewed: 1 November 2026. Portfolio project P0, individual learning project by Iris Mou.

## Sources and scope

Central Bank of Ireland, Payment Fraud Statistics 2025, Chart 1 (Value and Volume).
https://www.centralbank.ie/statistics/data-and-analysis/payment-fraud-statistics
Retrieved 1 November 2026. Both 2024 and 2025 are taken from this single release; the 2024 comparator is revised. Coverage is Irish-resident payment service providers, including business and individual payment service users. These figures are reported fraudulent payments, not exclusively consumer losses or proven recoverable losses.

## What is in this pack

fraud-2024-2025.csv: 14 year/instrument records, seven instruments in each year. Values in EUR, volumes in transactions; no totals mixed into the rows.
fraud-2024-2025.json: the same data, source snapshot hash, annual sums and caveats.
workbook-review.md: the scope and limitations of the reviewed local Excel snapshot.

The web charts are a curated reconstruction from official Chart 1, not screenshots of the workbook. Full 2024/2025 instrument volumes are available on the source website even though the workbook currently has partial volume capture.

## Independent reconciliation

2024 instrument amount sum: EUR 140,802,439.30 → EUR 140.80m headline.
2025 instrument amount sum: EUR 179,035,234.38 → EUR 179.04m headline.
2024 volume sum: 509,422 transactions.
2025 volume sum: 510,840 transactions.
Headline amount growth: 179.04 / 140.80 - 1 = 27.1591%, displayed as 27.2%.
Count growth: 510840 / 509422 - 1 = 0.2784%, displayed as 0.3%.
Seven instruments include cash withdrawals. Mixing a headline with its children double-counts.

## Source conflict: direct debit

The official release body says EUR 12.21 million for 2025 direct debits. The embedded Chart 1 value is EUR 12,207.98. Chart 1 yields an instrument sum consistent with the rounded annual headline. We use Chart 1 for this exhibit, record the disagreement and do not describe this as an official published correction. The previous six-instrument calculation of EUR 190.37m used EUR 12.21m and omitted cash withdrawals. The corrected seven-instrument sum is EUR 179,035,234.38. Rounded body figures and exact chart figures should not be mixed for a cents-level reconciliation.

## Interpretation and boundaries

Credit transfers account for the largest fraud value, while card payments account for the most transactions. This describes exposure and frequency; it does not establish control effectiveness, preventable loss or an investment ranking.

The old release comparator of EUR 160m gives 11.9% growth; the revised EUR 140.80m gives 27.2% on headline values. Use a consistent source vintage.

Fraud value and count use separate axes. Small values remain small; exact figures are available in the accessible table and CSV. Bar lengths cannot be compared across the two panels.

No recommendations on regulatory compliance, investment or specific institutions are made. The workbook's end-to-end refresh, rate checks, remaining trend formulas and final recommendation/handover are still open. The original workbook is not included as a completed refreshable product.
