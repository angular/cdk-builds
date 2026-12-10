import * as i0 from '@angular/core';
import { OnDestroy, EventEmitter } from '@angular/core';

type Direction = 'ltr' | 'rtl';
/**
 * The directionality (LTR / RTL) context for the application (or a subtree of it).
 * Exposes the current direction and a stream of direction changes.
 */
declare class Directionality implements OnDestroy {
    /** The current 'ltr' or 'rtl' value. */
    get value(): Direction;
    /**
     * The current 'ltr' or 'rtl' value.
     */
    readonly valueSignal: i0.WritableSignal<Direction>;
    /** Stream that emits whenever the 'ltr' / 'rtl' state changes. */
    readonly change: EventEmitter<Direction>;
    constructor();
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<Directionality, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}

export { Directionality };
export type { Direction };
