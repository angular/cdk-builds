import { ElementRef } from '@angular/core';

function coerceElement(elementOrRef) {
  return elementOrRef instanceof ElementRef ? elementOrRef.nativeElement : elementOrRef;
}

export { coerceElement };
//# sourceMappingURL=_element-chunk.mjs.map
