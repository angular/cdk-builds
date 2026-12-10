export { _CdkPrivateStyleLoader } from './_style-loader-chunk.mjs';
export { _VisuallyHiddenLoader } from './_visually-hidden-chunk.mjs';
import { SecurityContext } from '@angular/core';

let policy;
function getPolicy() {
  if (policy === undefined) {
    policy = null;
    if (typeof window !== 'undefined') {
      const ttWindow = window;
      if (ttWindow.trustedTypes !== undefined) {
        try {
          policy = ttWindow.trustedTypes.createPolicy('angular#components', {
            createHTML: s => s
          });
        } catch (error) {
          console.error(error);
        }
      }
    }
  }
  return policy;
}
function trustedHTMLFromString(html) {
  return getPolicy()?.createHTML(html) || html;
}

function _setInnerHtml(element, html, sanitizer) {
  const cleanHtml = sanitizer.sanitize(SecurityContext.HTML, html);
  if (cleanHtml === null && (typeof ngDevMode === 'undefined' || ngDevMode)) {
    throw new Error(`Could not sanitize HTML: ${html}`);
  }
  element.innerHTML = trustedHTMLFromString(cleanHtml || '');
}

export { _setInnerHtml, trustedHTMLFromString };
//# sourceMappingURL=private.mjs.map
