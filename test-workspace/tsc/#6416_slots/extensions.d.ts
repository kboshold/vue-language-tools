declare global {
	interface VueTemplateExtensions {
		componentSlots: Record<string, any>;
	}
}

export {};
