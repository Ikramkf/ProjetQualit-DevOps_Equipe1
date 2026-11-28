# npm audit — v0

> Fichier généré automatiquement par `scripts/audit-report.js`. Ne pas modifier à la main : relancer le script.

- Date de génération : 28/11/2026
- Source : `docs/mesures/v0/securite/npm-audit-v0.json` (produit par `npm audit --json`)
- Rapport complet : `npm-audit-v0.json`
- Dépendances analysées : 221 (production : 156, développement : 64)

## Résumé

| Gravité | Nombre |
|---|---|
| Critique | 2 |
| Haute | 9 |
| Moyenne | 1 |
| Faible | 1 |
| Info | 0 |
| **Total** | **13** |

Paquets vulnérables : 13, dont 3 dépendances directes. Correction disponible pour 13 sur 13.

## Détail par paquet

| Gravité | Paquet | Dépendance directe | Versions touchées | Failles | Correction disponible |
|---|---|---|---|---|---|
| Critique | mongoose | Oui | 8.0.0 - 8.24.6 | 7 | Oui |
| Critique | proxy-addr | Non | 1.1.0 - 2.0.7 | 1 | Oui |
| Haute | body-parser | Non | 2.0.0 - 2.3.0 | 3 | Oui |
| Haute | brace-expansion | Non | <=1.1.20 | 7 | Oui |
| Haute | js-yaml | Non | 4.0.0 - 4.3.1 | 4 | Oui |
| Haute | jws | Non | <3.2.3 | 1 | Oui |
| Haute | minimatch | Non | <=3.1.3 | 3 | Oui |
| Haute | multer | Oui | <=2.4.0 | 9 | Oui |
| Haute | path-to-regexp | Non | 8.0.0 - 8.3.0 | 2 | Oui |
| Haute | picomatch | Non | <=2.3.1 | 2 | Oui |
| Haute | zod | Oui | <4.6.6 | 1 | Oui |
| Moyenne | qs | Non | <=6.16.0 | 5 | Oui |
| Faible | diff | Non | 4.0.0 - 4.0.3 | 1 | Oui |

## Liste des failles

### mongoose (Critique)

- Mongoose's Improper Sanitization of $nor in sanitizeFilter May Allow NoSQL Injection — [GHSA-wpg9-53fq-2r8h](https://github.com/advisories/GHSA-wpg9-53fq-2r8h)
- Mongoose: Prototype pollution in mongoose update casting via __proto__-prefixed dotted path (Schema._getSchema/path getter) — [GHSA-664h-wqgq-64gw](https://github.com/advisories/GHSA-664h-wqgq-64gw)
- Mongoose: Connection-level sanitizeFilter not applied — [GHSA-gg4r-jv3p-qx3c](https://github.com/advisories/GHSA-gg4r-jv3p-qx3c)
- Mongoose: sanitizeFilter not applied on countDocuments — [GHSA-pcrw-h46h-c93h](https://github.com/advisories/GHSA-pcrw-h46h-c93h)
- Mongoose: Discriminator key values matching inherited properties (e.g. __t: 'constructor') bypass schema casting and can poison collections — [GHSA-wr5m-5jph-8m96](https://github.com/advisories/GHSA-wr5m-5jph-8m96)
- Mongoose walks into inherited properties when hydrating, setting, and merging, allowing overwrites of built-in functions (denial of service) and shared schema state — [GHSA-8332-j7wj-wjw4](https://github.com/advisories/GHSA-8332-j7wj-wjw4)
- Mongoose: Prototype pollution via Schema.prototype.virtual() — [GHSA-6972-9mcm-vhwj](https://github.com/advisories/GHSA-6972-9mcm-vhwj)

### proxy-addr (Critique)

- proxy-addr vulnerable to IP spoofing via IPv4-mapped IPv6 trust subnet — [GHSA-jqcg-44mw-7w3h](https://github.com/advisories/GHSA-jqcg-44mw-7w3h)

### body-parser (Haute)

- body-parser is vulnerable to denial of service when url encoding is used — [GHSA-wqch-xfxh-vrr4](https://github.com/advisories/GHSA-wqch-xfxh-vrr4)
- body-parser vulnerable to denial of service when invalid limit value silently disables size enforcement — [GHSA-v422-hmwv-36x6](https://github.com/advisories/GHSA-v422-hmwv-36x6)
- body-parser vulnerable to Denial of Service via trailing bytes after a compressed request body — [GHSA-27r3-jxmh-p828](https://github.com/advisories/GHSA-27r3-jxmh-p828)

### brace-expansion (Haute)

- brace-expansion: Zero-step sequence causes process hang and memory exhaustion — [GHSA-f886-m6hf-6m8v](https://github.com/advisories/GHSA-f886-m6hf-6m8v)
- brace-expansion: DoS via exponential-time expansion of consecutive non-expanding {} groups — [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp)
- brace-expansion: DoS via unbounded expansion length causing an out-of-memory process crash — [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg)
- brace-expansion: DoS via unbounded intermediate arrays, bypassing the CVE-2026-14257 mitigation — [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895)
- brace-expansion: Quadratic-time expansion of the `{a},b}` rewrite causes CPU denial of service — [GHSA-q2hr-2g5m-vwhr](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr)
- brace-expansion: DoS via uncontrolled recursion on nested brace groups causing stack exhaustion — [GHSA-qhr7-859c-m2p7](https://github.com/advisories/GHSA-qhr7-859c-m2p7)
- brace-expansion: DoS via uncontrolled recursion in parseCommaParts causing stack exhaustion — [GHSA-6j4f-fj2g-mc7p](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p)

### js-yaml (Haute)

- JS-YAML: Quadratic-complexity DoS in merge key handling via repeated aliases — [GHSA-h67p-54hq-rp68](https://github.com/advisories/GHSA-h67p-54hq-rp68)
- js-yaml: YAML merge-key chains can force quadratic CPU consumption — [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m)
- JS-YAML: Quadratic CPU consumption in !!omap resolution (3.x and 4.x) ÔÇö CVE-2026-59870 fix not backported — [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj)
- js-yaml: maxTotalMergeKeys does not limit CPU use for empty merge sources — [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh)

### jws (Haute)

- auth0/node-jws Improperly Verifies HMAC Signature — [GHSA-869p-cjfg-cm3x](https://github.com/advisories/GHSA-869p-cjfg-cm3x)

### minimatch (Haute)

- minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern — [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26)
- minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments — [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj)
- minimatch ReDoS: nested *() extglobs generate catastrophically backtracking regular expressions — [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74)

### multer (Haute)

- Multer vulnerable to Denial of Service via incomplete cleanup — [GHSA-xf7r-hgr6-v32p](https://github.com/advisories/GHSA-xf7r-hgr6-v32p)
- Multer vulnerable to Denial of Service via resource exhaustion — [GHSA-v52c-386h-88mc](https://github.com/advisories/GHSA-v52c-386h-88mc)
- Multer Vulnerable to Denial of Service via Uncontrolled Recursion — [GHSA-5528-5vmv-3xc2](https://github.com/advisories/GHSA-5528-5vmv-3xc2)
- Multer vulnerable to Denial of Service via deeply nested field names — [GHSA-72gw-mp4g-v24j](https://github.com/advisories/GHSA-72gw-mp4g-v24j)
- Multer vulnerable to Denial of Service via incomplete cleanup of aborted uploads — [GHSA-3p4h-7m6x-2hcm](https://github.com/advisories/GHSA-3p4h-7m6x-2hcm)
- multer vulnerable to Denial of Service via crafted multipart field names — [GHSA-wc9g-mqfw-jrwm](https://github.com/advisories/GHSA-wc9g-mqfw-jrwm)
- multer vulnerable to file size limit bypass via async fileFilter race condition — [GHSA-qvfw-j98x-7q72](https://github.com/advisories/GHSA-qvfw-j98x-7q72)
- multer vulnerable to Denial of Service via oversized array index in field names — [GHSA-535w-7cp7-47q4](https://github.com/advisories/GHSA-535w-7cp7-47q4)
- multer vulnerable to Denial of Service via a pending asynchronous fileFilter after request teardown — [GHSA-q7qp-rjg7-q26m](https://github.com/advisories/GHSA-q7qp-rjg7-q26m)

### path-to-regexp (Haute)

- path-to-regexp vulnerable to Denial of Service via sequential optional groups — [GHSA-j3q9-mxjg-w52f](https://github.com/advisories/GHSA-j3q9-mxjg-w52f)
- path-to-regexp vulnerable to Regular Expression Denial of Service via multiple wildcards — [GHSA-27v5-c462-wpq7](https://github.com/advisories/GHSA-27v5-c462-wpq7)

### picomatch (Haute)

- Picomatch: Method Injection in POSIX Character Classes causes incorrect Glob Matching — [GHSA-3v7f-55p6-f55p](https://github.com/advisories/GHSA-3v7f-55p6-f55p)
- Picomatch has a ReDoS vulnerability via extglob quantifiers — [GHSA-c2c7-rcm5-vvqj](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj)

### zod (Haute)

- Zod can exhaust memory while validating oversized constrained collections — [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)

### qs (Moyenne)

- qs's arrayLimit bypass in comma parsing allows denial of service — [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883)
- qs's arrayLimit bypass in its bracket notation allows DoS via memory exhaustion — [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p)
- qs has a remotely triggerable DoS: qs.stringify crashes with TypeError on null/undefined entries in comma-format arrays when encodeValuesOnly is set — [GHSA-q8mj-m7cp-5q26](https://github.com/advisories/GHSA-q8mj-m7cp-5q26)
- qs: Denial of Service via Attacker Controlled isBuffer — [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g)
- qs : qs.stringify with arrayFormat 'comma' throws an uncaught TypeError on array elements carrying a non-callable own toString (DoS) — [GHSA-6pq8-jhm2-2vcw](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw)

### diff (Faible)

- jsdiff has a Denial of Service vulnerability in parsePatch and applyPatch — [GHSA-73rr-hh4g-fpgx](https://github.com/advisories/GHSA-73rr-hh4g-fpgx)
