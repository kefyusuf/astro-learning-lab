# Changelog

## 1.0.0 (2026-12-15)


### Features

* add api endpoints for health and articles ([a2d1765](https://github.com/kefyusuf/astro-learning-lab/commit/a2d1765bf172c8d2962aa5026dc6bab2e3325704))
* add article covers via astro:assets ([76d8085](https://github.com/kefyusuf/astro-learning-lab/commit/76d8085ef66a100e08575fa391d1893f562b1d82))
* add base layout and core components ([04bf361](https://github.com/kefyusuf/astro-learning-lab/commit/04bf3615cc17b8cf4c34ef66d7ff4f3d7e3b26ac))
* add build-time data fetching with fixture fallback ([7125b02](https://github.com/kefyusuf/astro-learning-lab/commit/7125b021375a90bfb9b3c0cf881dc08742891313))
* add cloudflare workers deployment ([0838ee6](https://github.com/kefyusuf/astro-learning-lab/commit/0838ee6d698e4fa6ff7a9f3156992f66160a6f68))
* add content collections with typed schemas ([8b0a448](https://github.com/kefyusuf/astro-learning-lab/commit/8b0a44846a4dd33d00fdd8853c7104de95e3527b))
* add documentation tooling ([ae409e3](https://github.com/kefyusuf/astro-learning-lab/commit/ae409e37da259d99c28294d578528bad24840ccd))
* add favorites with localStorage persistence ([09abb15](https://github.com/kefyusuf/astro-learning-lab/commit/09abb15469547addebcd3bae1482177f544981d0))
* add feedback form with server-side validation via actions ([d9ef0b9](https://github.com/kefyusuf/astro-learning-lab/commit/d9ef0b9be63b8b322ab0562de7b76fc42ccf3607))
* add glossary collection via custom content loader ([96d5688](https://github.com/kefyusuf/astro-learning-lab/commit/96d5688ae91bdf2770a8d87dbb335a0111966587))
* add i18n routing with a tr locale slice ([b78b02a](https://github.com/kefyusuf/astro-learning-lab/commit/b78b02ae9989b67638ff6b9f5acd95f296a03786))
* add link prefetching (hover strategy) ([3c9ee73](https://github.com/kefyusuf/astro-learning-lab/commit/3c9ee73c34ce2dbac2cf67b55299ba26211ef7dd))
* add middleware for request id, security headers and logging ([de5a075](https://github.com/kefyusuf/astro-learning-lab/commit/de5a075db570069bdc1829618646ddd53cbd2e40))
* add on-demand status route and stable route caching ([c8394cc](https://github.com/kefyusuf/astro-learning-lab/commit/c8394ccd2f7353748677977f0cf048c6b620a6b2))
* add rate limiting for form submissions ([8526b63](https://github.com/kefyusuf/astro-learning-lab/commit/8526b63aa69cc3ce7bf1ad11f42268c0611f3306))
* add react integration and article search island ([531ba5d](https://github.com/kefyusuf/astro-learning-lab/commit/531ba5dd8f7a24e2aa16f41364e39161f7df07b2))
* add routing with dynamic segments, pagination and 404 ([f63efbf](https://github.com/kefyusuf/astro-learning-lab/commit/f63efbf105c30fe6f50b8334754a9ce52ca53f02))
* add seo component, sitemap, rss and structured data ([c4efb48](https://github.com/kefyusuf/astro-learning-lab/commit/c4efb4852abb359a9c981d620280bb40d7bb0dcd))
* add server island for live server info ([4c027aa](https://github.com/kefyusuf/astro-learning-lab/commit/4c027aa26ec45770e531193f887edf86f8857ac6))
* add view transitions via clientrouter ([80fbe51](https://github.com/kefyusuf/astro-learning-lab/commit/80fbe51e920f5c7471ef17731b2efe9c3eee7721))
* demonstrate sessions api with a per-visitor counter ([269c68a](https://github.com/kefyusuf/astro-learning-lab/commit/269c68a04ef07726c39b6f4e2bb42d6b9e26afbf))
* **feedback:** distinguish validation from delivery in the UI ([8edf413](https://github.com/kefyusuf/astro-learning-lab/commit/8edf41397eda4b9705b41a81014b6a7bc7298680))
* improve accessibility to wcag 2.2 aa baseline ([1b6e5e3](https://github.com/kefyusuf/astro-learning-lab/commit/1b6e5e36b159482e056f94f919e86cfc4e82bde0))
* integrate starlight documentation hub at /docs ([52411d7](https://github.com/kefyusuf/astro-learning-lab/commit/52411d7d7041938b83968eb010fd5d965240b3c5))


### Bug Fixes

* assert 500 page carries the error status ([3b15683](https://github.com/kefyusuf/astro-learning-lab/commit/3b156836ba7d19127a71b2ecafef6aee06808f5c))
* **ci:** load docker image for the smoke job; recalibrate byte budget ([943d0c1](https://github.com/kefyusuf/astro-learning-lab/commit/943d0c176184acca1cef8f8c750202fb78957303))
* **ci:** restore the verification gate (e2e matrix, docker smoke, doc links) ([9eed488](https://github.com/kefyusuf/astro-learning-lab/commit/9eed488d3131396387af70ccb289eda5a78a28c0))
* **delivery:** deploy only CI-verified revisions to Workers ([5483274](https://github.com/kefyusuf/astro-learning-lab/commit/54832745f9a833f06d74fa15cce1b1beaf843d7a))
* **deploy:** skip with a warning until Cloudflare secrets are configured ([d93655a](https://github.com/kefyusuf/astro-learning-lab/commit/d93655a9ea93a748500828eb82c3631bb2f382fb))
* **docs:** reconcile links and claims with current gates ([83017fe](https://github.com/kefyusuf/astro-learning-lab/commit/83017fef028e203042e260abda677b3ab3c48252))
* extract timestamp from response body in rendering test ([aead3eb](https://github.com/kefyusuf/astro-learning-lab/commit/aead3eb457fc98ce1b015207c1dbbb8d3d76f4a9))
* **feedback:** opt the form out of ClientRouter fetch-swap submits ([919c343](https://github.com/kefyusuf/astro-learning-lab/commit/919c343fcb45bc56bd5f158d9f1389f5bd755e8a))
* harden security headers and input validation ([b0ceb0d](https://github.com/kefyusuf/astro-learning-lab/commit/b0ceb0d6ec963809b27408a5e80ee413c009e8d3))
* **middleware:** make the POST rate limit env-configurable ([e8d7313](https://github.com/kefyusuf/astro-learning-lab/commit/e8d7313a6599a3218c75c2a97d078b6bc9031dbd))
* repair broken docs links and add link-integrity guards ([340016d](https://github.com/kefyusuf/astro-learning-lab/commit/340016d23615e185a97a6bf445875cfc6566744e))
* **session:** tie Secure cookie flag to the canonical protocol ([ff30499](https://github.com/kefyusuf/astro-learning-lab/commit/ff3049906cdf0d474f6617d9451f80d30a38bc08))


### Performance Improvements

* add enforced js budget and performance evidence doc ([008a8cc](https://github.com/kefyusuf/astro-learning-lab/commit/008a8ccac8d8f4afaaa3d11db61296c12b95bf39))
