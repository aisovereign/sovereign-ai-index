"""Client for the Sovereign AI Index (https://ai-sovereign.com). No key needed. Data: CC BY 4.0."""
import json
import urllib.request

__version__ = "0.1.0"
URL = "https://ai-sovereign.com/data/index.json"
__all__ = ["index", "countries", "country", "labs"]


def index(timeout=20):
    """The whole index as a dict: countries, labs, method, licence and update date."""
    req = urllib.request.Request(URL, headers={"User-Agent": "ai-sovereign-python/" + __version__})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.load(r)


def countries(limit=None, data=None):
    """Countries in rank order."""
    return (data or index())["countries"][:limit]


def country(name_or_code, data=None):
    """One country by name or ISO code, or None."""
    want = name_or_code.strip().lower()
    return next((c for c in countries(data=data) if want in (c["country"].lower(), c["iso_code"].lower())), None)


def labs(country_code=None, limit=None, data=None):
    """AI labs by model downloads, optionally for one country."""
    rows = (data or index())["labs"]
    if country_code:
        rows = [x for x in rows if x["iso_code"] == country_code.upper()]
    return rows[:limit]
