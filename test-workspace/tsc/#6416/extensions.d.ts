declare global {
	interface VueTemplateExtensions {
		componentProps: Record<string, unknown>;
		elementAttrs: Record<string, unknown>;
	}
}

export {};
