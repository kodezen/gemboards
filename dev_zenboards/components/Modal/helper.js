import classNames from 'classnames';

export function suffixClassNames(suffix, expandableSize) {
	return classNames(
		'zb-react-modal',
		suffix && `zb-react-modal--${suffix}`,
		expandableSize && `zb-react-modal--${expandableSize}`
	);
}

export function contentClassNames(expandableSize) {
	return classNames(
		'zb-react-modal__content',
		expandableSize && `zb-react-modal--content-${expandableSize}`
	);
}
