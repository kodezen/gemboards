export function suffixClassNames(suffix, expandableSize) {
	let classes = 'zb-modal';
	if (suffix) classes += ` zb-modal--${suffix}`;
	if (expandableSize) classes += ` zb-modal--${expandableSize}`;
	return classes;
}

export function contentClassNames(expandableSize) {
	let classes = 'zb-modal__content';
	if (expandableSize) classes += ` zb-modal--content-${expandableSize}`;
	return classes;
}
