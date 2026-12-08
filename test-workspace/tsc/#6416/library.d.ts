import type { App, DefineComponent, VNode } from 'vue';

export declare const LibButton: DefineComponent<{ size?: 'small' | 'large' }>;
export declare const WithInstall: DefineComponent<{ size: number }> & ((app: App) => void);
export declare const ConstructAndCall: { new(): { $props: { a: number } }; (props: { b: string }): VNode };
