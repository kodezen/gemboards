export function suffixClassNames(suffix, expandableSize) {
	let classes = 'zenboards-modal';
	if (suffix) classes += ` zenboards-modal--${suffix}`;
	if (expandableSize) classes += ` zenboards-modal--${expandableSize}`;
	return classes;
}

export function contentClassNames(expandableSize) {
	let classes = 'zenboards-modal__content';
	if (expandableSize) classes += ` zenboards-modal--content-${expandableSize}`;
	return classes;
}
