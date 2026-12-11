# ai-sovereign

The [Sovereign AI Index](https://ai-sovereign.com/sovereign-ai) in Python: which countries and labs build the AI the world actually uses. No key, no dependencies.

```python
import ai_sovereign as ais

for c in ais.countries(limit=5):
    print(c["rank"], c["country"], c["model_downloads_30d"])

print(ais.country("DE")["top_labs"])
print([x["lab"] for x in ais.labs("FR", limit=3)])
```

Data is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): credit "AI-Sovereign" with a link to https://ai-sovereign.com. Method: https://ai-sovereign.com/about
