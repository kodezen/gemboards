export function suffixClassNames(suffix, expandableSize) {
	let classes = 'gemboards-modal';
	if (suffix) classes += ` gemboards-modal--${suffix}`;
	if (expandableSize) classes += ` gemboards-modal--${expandableSize}`;
	return classes;
}

export function contentClassNames(expandableSize) {
	let classes = 'gemboards-modal__content';
	if (expandableSize) classes += ` gemboards-modal--content-${expandableSize}`;
	return classes;
}
