# ai-sovereign

The [Sovereign AI Index](https://ai-sovereign.com/sovereign-ai) for JavaScript: which countries and labs build the AI the world actually uses. No key, no dependencies.

```js
import { countries, country, labs } from 'ai-sovereign';

console.log(await countries({ limit: 5 }));
console.log((await country('DE'))?.top_labs);
console.log(await labs({ countryCode: 'FR', limit: 3 }));
```

Data is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): credit "AI-Sovereign" with a link to https://ai-sovereign.com. Method: https://ai-sovereign.com/about
