export function runFirst(handlers: Array<() => void>) {
	handlers[0]();
}

export function runByKey(handlers: Record<string, () => void>, key: string) {
	handlers[key]();
	handlers['a']();
	handlers[0]?.();
}
