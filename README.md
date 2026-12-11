# Sovereign AI Index

Which countries and AI labs build the AI the world actually uses, ranked from public Hugging Face, GitHub and OpenRouter numbers.

**Live index:** https://ai-sovereign.com/sovereign-ai

| File | What is in it |
|---|---|
| [`data/countries.csv`](data/countries.csv) | Every ranked country: top 100 entries, public models, downloads, stars, APIs, papers, rank change |
| [`data/index.json`](data/index.json) | Countries plus a world ranking of AI labs by model downloads |

The files here are a snapshot (see `updated` in `index.json`). The newest copy is always at https://ai-sovereign.com/data/index.json (no key needed).

## Use it

```bash
pip install ai-sovereign
npm install ai-sovereign
```

## How countries are ranked

Entries in the global top 100 first, then model downloads in the last 30 days, then GitHub stars. Only organisations with a confirmed home country are counted, so coverage is partial and stated openly. Downloads measure use, not quality. Full method: https://ai-sovereign.com/about

## Corrections

A lab missing or mapped to the wrong country? Open an issue with a public source.

## Licence and citation

Data: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit "AI-Sovereign" with a link to https://ai-sovereign.com

Cite the December 2026 snapshot: AI-Sovereign (2026). Sovereign AI Index. Zenodo. https://doi.org/10.5281/zenodo.25090943
