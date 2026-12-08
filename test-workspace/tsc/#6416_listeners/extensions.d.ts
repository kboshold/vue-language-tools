declare global {
	interface VueTemplateExtensions {
		// an optional member works as a required one; a narrower type relaxes less
		componentProps?: { [name: `on${Capitalize<string>}`]: unknown };
	}
}

export {};
