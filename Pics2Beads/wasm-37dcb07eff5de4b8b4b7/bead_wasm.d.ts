/* tslint:disable */
/* eslint-disable */

export interface ConversionSettings {
    mode: 'classic' | 'clusterOutline';
    mergeRadius: number;
    protectLines: boolean;
    edgeEnhancement?: boolean;
    rotSpriteContour?: boolean;
    rotSpritePoints?: boolean;
    fixSpurs?: boolean;
    dither: boolean;
    cleanup: boolean;
    maxColors: number | 'all';
    availableIndices?: Uint32Array;
}



/**
 * 一张已解码的原图。在 Worker 中保留它可避免每次调参都搬运整张图。
 */
export class BeadImage {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * RGB 按完整快照顺序排列，crop 依次为像素坐标 x、y、宽、高，可带小数。
     */
    convertPattern(width: number, height: number, rgb: Uint8Array | number[], settings: ConversionSettings, crop: Float64Array | number[]): WasmPattern;
    /**
     * 经典转换入口。省略 max_colors 表示全色。
     */
    convert(width: number, height: number, rgb: Uint8Array | number[], dither: any, cleanup: any, max_colors?: number | null): Uint32Array;
    constructor(width: number, height: number, rgba: Uint8Array | number[]);
}

export class WasmPattern {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * 将矩阵所有权交给 JS 的 Uint32Array。
     */
    takeMatrix(): Uint32Array;
    readonly sourceClusterCount: number | undefined;
}

/**
 * 供 JS 在传递原图像素之前核对缓冲区大小。
 */
export function matchesRgbaSize(width: number, height: number, byte_len: number): boolean;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_beadimage_free: (a: number, b: number) => void;
    readonly __wbg_wasmpattern_free: (a: number, b: number) => void;
    readonly beadimage_convert: (a: number, b: number, c: number, d: number, e: number, f: any, g: any, h: number, i: number) => [number, number, number, number];
    readonly beadimage_convertPattern: (a: number, b: number, c: number, d: number, e: number, f: any, g: number, h: number) => [number, number, number];
    readonly beadimage_new: (a: number, b: number, c: number, d: number) => [number, number, number];
    readonly matchesRgbaSize: (a: number, b: number, c: number) => number;
    readonly wasmpattern_sourceClusterCount: (a: number) => number;
    readonly wasmpattern_takeMatrix: (a: number) => [number, number];
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
