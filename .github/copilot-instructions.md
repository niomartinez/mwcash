# Copilot Instructions for this Repository

These guidelines help AI coding agents work effectively in this codebase. Focus on the concrete patterns actually used here—do not introduce frameworks, build steps, or speculative refactors unless explicitly requested.

## 1. Project Nature & Runtime
- Pure static site clone of mwcash888.com served directly from `public/`.
- No build tooling (no bundlers, package.json, node modules). Keep additions framework-free unless asked.
- Local dev: `python -m http.server 8080` (or `python server-config.py` to normalize `/index.jsp` → `/index.html`). Root page is `public/index.html` (very large, ~6K lines) loaded directly.
- Treat everything under `public/` as deployable artifacts. Avoid renaming or deep restructuring without an explicit request.

## 2. Directory & Key Files
- `public/index.html`: Monolithic entrypoint; script & stylesheet tags include cache-busting `?v=` query params. Preserve version param pattern when adding/replacing assets.
- `public/js/`: Many feature modules written in classic jQuery style, often using global singletons (e.g. `LoginHandler`, `BonusEventHandler`, `PageConfig`, `GameEleCache`). Keep that pattern for consistency.
- `public/js/JSUtil.js`: Core utility hub (AJAX wrapper `postAjax`, caching helpers `JCache`, number + string utils, pagination, formatting). Reuse instead of re‑implementing.
- `public/js/loginHandler.js`: Example of handler pattern (self‑invoking function augmenting a global object, exposes init + action methods, uses `postAjax`, `I18N`, `PageConfig`). Emulate this style for new feature handlers.
- `public/js/main-init.js`: Startup orchestration (DOM ready, Bridge messages, initializing handlers, Swiper setup, marquee, tooltips). Add new initialization steps here if they are global and order-sensitive.
- `public/js/page-config.js` + related `*-config.js`: Extend the global `PageConfig` with feature flags, constant lists, URLs. New config: append in existing config files or create a small `something-config.js` loaded after base config.
- `server-config.py`: Simple dev server handler only—do not add app logic there.

## 3. Global Conventions & Patterns
- jQuery is accessed via `$j` (not `$`). Maintain that to avoid collisions.
- Globals intentionally used as namespaces: e.g. `LoginHandler = {}`, `PageConfig`, `GameEleCache`, `JCache`, `StringUtil`. Extend by property assignment; avoid overwriting entire objects.
- Module pattern: `(function(){ ... assign to global ... })();` Keep additions encapsulated but light.
- AJAX: Always use `postAjax({...})` (defaults `type: POST`, handles session renewal + optional masking). Provide `resetSessionKey` callback if the flow needs to retry.
- Internationalization: Text tokens pulled via `I18N.get(key)`. When adding user‑visible strings, prefer existing keys; if adding new keys, define them in `i18n-resources.js` (follow existing structure & language arrays).
- Cache busting: Update or add `?v=YYYYMMDDHHMM` style query strings consistently; do not strip existing ones.
- DOM caching: Use `JCache.get(selector)` for repeated lookups in new code.
- Event Binding: Prefer delegated or initialization-time bindings inside handler `init()` functions.

## 4. Adding New Features
When creating a new feature (e.g. MiniPromoHandler):
1. Create `public/js/miniPromoHandler.js` with the handler pattern and global namespace extension.
2. Hook into lifecycle via `main-init.js` after existing initializations (respect dependency order: utilities → config → handlers → UI effects).
3. Use existing utilities (`postAjax`, `NumberFormatUtil`, `JCache`) instead of new libraries.
4. If config/flags needed, add a `mini-promo-config.js` loaded after `page-config.js` and before the handler.
5. Keep CSS additions in an existing stylesheet if small; otherwise create a focused file under `public/css/` and include via `<link>` with version param.

## 5. Style & Code Constraints
- Don’t introduce ES6 modules, bundlers, or TypeScript without an explicit request; environment assumes plain script tag loading order.
- Avoid mutating original large HTML file structure unless change is surgical; new UI fragments should integrate without large rewrites.
- Maintain minified/external vendor files as-is (e.g. `anime.min.js`, `decimal.min.js`). Custom logic belongs in non-minified custom files.
- Keep functions defensive: null checks + early returns match existing style.

## 6. Performance & Safety Notes
- Index HTML already heavy—prefer lazy initialization inside `$(document).ready` or conditional execution flags.
- Reuse shared timers/interval logic patterns (e.g. countdown logic in `loginHandler.js`).
- Avoid auto page reloads—note `postAjax` intentionally suppresses forced reload.

## 7. Example Template (New Handler Skeleton)
```javascript
"undefined"==typeof MiniPromoHandler && (MiniPromoHandler = {});
(function(){
  MiniPromoHandler.init = function(){
    // cache elements
    var btn = JCache.get('#miniPromoBtn');
    btn.click(function(){ MiniPromoHandler.fetch(); });
  };
  MiniPromoHandler.fetch = function(){
    postAjax({
      url: PageConfig.miniPromoUrl,
      data: {},
      success: function(res){ /* update DOM */ },
      resetSessionKey: function(sk){ /* optionally retry */ }
    });
  };
})();
```
Add `MiniPromoHandler.init();` inside `main-init.js` after similar calls.

## 8. Common Pitfalls to Avoid
- Overwriting globals instead of extending (e.g. reassigning `PageConfig = {}` will break existing code).
- Introducing `$` instead of `$j` (may collide with other libs or conflicting noConflict setup).
- Forgetting version query param on new/updated assets → can cause stale caching.
- Adding asynchronous script tags before dependencies (respect current ordering in `index.html`).

## 9. When Unsure
Favor minimal, incremental changes aligned with present patterns. Ask before proposing modernization (module bundling, SPA rewrite, test harness). Document new patterns inline with concise comments.

---
Provide follow-up questions if you need clarification on a new feature’s intent or data source; otherwise proceed with these conventions.
