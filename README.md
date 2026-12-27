US used-car prices in October 2026 were about 17% below their February 2022 peak (seasonally adjusted), after rising 45% in the year to June 2021, the fastest since the series began in December 1952. Monthly US consumer price indexes for used cars and trucks, December 1952–October 2026. The 887-row dataset contains seasonally adjusted and unadjusted BLS CPI-U series, distributed by FRED, plus annual percentage changes calculated from the unadjusted series. Both indexes use 1982–84 = 100.

## What stands out

The seasonally adjusted index was about 17% below its February 2022 peak by October 2026, falling from roughly 217 to 180. Annual price growth measured with the unadjusted index peaked at about 45% in June 2021; in October 2026, that index was about 3.3% below a year earlier.

## Stories from this data

- [Why can't you find a cheap used car any more?](https://datahub.io/blog/used-car-prices): American shoppers can see that the cheap ones have gone. Yet set against other prices, the official figures say used cars have hardly ever been cheaper. How can both be true?

## Data and method

[Download the monthly CSV](https://datahub.io/core/us-used-car-prices/_r/-/data/monthly.csv).

| Column | Meaning |
| --- | --- |
| `date` | Calendar month, represented as its first day |
| `index_sa` | Seasonally adjusted used cars and trucks CPI-U, BLS series `CUSR0000SETA02` |
| `index_nsa` | Unadjusted used cars and trucks CPI-U, BLS series `CUUR0000SETA02` |
| `nsa_year_over_year_percent` | Percentage change in `index_nsa` from the same month one year earlier |

These are US city average **price indexes, not dollar transaction prices** or the price of an average vehicle. An index of 180 means the index is 80% above its 1982–84 reference level; it does not mean a vehicle costs $180. The current BLS method uses estimated vehicle values from J.D. Power Valuation Services, with depreciation and quality adjustments. BLS changed its mileage adjustment method in January 2024. The methodology has evolved over the long history; see the [BLS used cars and trucks factsheet](https://www.bls.gov/cpi/factsheets/used-cars-and-trucks.htm).

The annual change is `100 × (this month's unadjusted index / the same month's index in the previous calendar year − 1)`. It requires both exact calendar-month observations. We do not interpolate or substitute a nearby month. Source index values retain the downloaded decimal precision; derived annual changes are not display-rounded in the CSV.

The seasonally adjusted index is missing in December 1952. The unadjusted index is missing in March, June, July, August, October and November 1968. These seven source cells remain empty. There are 24 empty annual-change cells: the first 12 months, the six missing unadjusted months, and the six corresponding months a year later. Empty cells never mean zero.

Seasonally adjusted observations can be revised as seasonal factors change, so this frozen vintage may differ from later downloads. See [BLS seasonal-adjustment guidance](https://www.bls.gov/cpi/seasonal-adjustment/questions-and-answers.htm).

## Source and licence

Primary source: **US Bureau of Labor Statistics**, CPI for All Urban Consumers, Used cars and trucks in US city average. Series [CUSR0000SETA02, seasonally adjusted](https://fred.stlouisfed.org/series/CUSR0000SETA02) and [CUUR0000SETA02, unadjusted](https://fred.stlouisfed.org/series/CUUR0000SETA02) were downloaded together from [FRED](https://fred.stlouisfed.org/graph/fredgraph.csv?id=CUSR0000SETA02,CUUR0000SETA02), the distributor of these BLS series. DataHub calculated the annual percentage changes.

BLS states that its published data are in the public domain and requests source attribution; see its [copyright statement](https://www.bls.gov/bls/linksite.htm). This package records that status as `US-PD`. This is not a blanket licence claim for other data hosted by FRED.

This is a **frozen snapshot** retrieved on December 10, 2026, with a coherent FRED endpoint of October 2026. The archived primary BLS API responses include November 2026; we use them only to check the 118 overlapping months in each series, January 2017–October 2026. Every overlapping value agrees. November is not appended to the FRED history. The data are not refreshed automatically.

Raw source responses, URL and checksum evidence, provenance, and independent headline calculations are retained in the [GitHub repository](https://github.com/datasets/us-used-car-prices).

## Reproduce

Use Node.js 22.18 or newer; the build has no dependencies:

```sh
node scripts/build.ts
node scripts/validate-datapackage.mjs .
node scripts/dataset-check.mjs . --new
```

The offline build verifies archived file hashes, the exact source header, monthly continuity, expected missing values, source anchors, unique dates and all overlapping primary BLS values. It calculates annual changes by calendar key and writes `data/monthly.csv` deterministically. URL, retrieval date, byte size and SHA-256 for each downloaded response are in `archive/fetch-evidence.json`.

For an independent calculation of the headline facts using Python's standard-library CSV parser and decimal arithmetic:

```sh
python3 scripts/check-headlines.py
```

That command writes `evidence/headline-calculations.json` directly from the raw FRED CSV. A future snapshot requires a coordinated refresh of both index series, renewed BLS checks and review of the frozen coverage and headline facts.
