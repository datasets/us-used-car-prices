# Provenance: US used-car price index

Frozen snapshot retrieved 10 December 2026. BLS is the statistical producer; FRED distributes its two national CPI-U series. This package publishes the coherent FRED historical download, December 1952–October 2026, without splicing the newer November observation present in the separately archived BLS API response.

## Sources and terms

- Historical observations: https://fred.stlouisfed.org/graph/fredgraph.csv?id=CUSR0000SETA02,CUUR0000SETA02 . Series pages: https://fred.stlouisfed.org/series/CUSR0000SETA02 and https://fred.stlouisfed.org/series/CUUR0000SETA02 . Units: index, 1982–84=100; monthly; seasonally adjusted and not seasonally adjusted respectively.
- Primary-source overlap checks: https://api.bls.gov/publicAPI/v2/timeseries/data/CUSR0000SETA02?startyear=2017&endyear=2026 and https://api.bls.gov/publicAPI/v2/timeseries/data/CUUR0000SETA02?startyear=2017&endyear=2026 . Both succeeded. All 118 overlapping observations per series, January 2017–October 2026, match FRED numerically. November is archived for evidence only and not published as part of this snapshot.
- BLS copyright policy: https://www.bls.gov/opub/copyright-information.htm , read 10 December 2026. BLS declares its published material public domain, except previously copyrighted photographs and illustrations, and requests attribution. This package contains statistical observations, not those excepted images or the BLS emblem. Package licence: US-PD.
- BLS method: https://www.bls.gov/cpi/factsheets/used-cars-and-trucks.htm , read 10 December 2026, last modified 20 May 2026. Current sampled vehicles are two to seven years old; estimates come from J.D. Power Valuation Services, with depreciation and quality adjustments. Mileage adjustment changed in January 2024. These facts describe the current method, not an assurance of unchanged methods since 1952. The index is not an average transaction price or the wholesale Manheim index. The underlying commercial microdata are not included.

## Decisions and limits

The seven empty original index cells are retained: the first seasonally adjusted observation and six unadjusted months in 1968. No interpolation or invented zeroes. Annual percentage changes use the unadjusted value and the exact same calendar month one year earlier, and remain blank when either is missing. Seasonal factors and historical observations can be revised upstream; this archive freezes the retrieved vintage. No automatic refresh is scheduled. Any future refresh needs source capture, rebuild, independent review and the data gate before publication.

The FRED distributor is necessary for economical full-history access; the primary producer and current methodology are linked, and recent observations are independently crosschecked against BLS. The original source bytes, URLs, retrieval date and SHA-256 digests are retained in the archive and manifest. A failed initial batch POST to BLS returned 503 and supplied no observations. No personal name or email was sent in source requests; requests used the DataHub organisational user agent.
