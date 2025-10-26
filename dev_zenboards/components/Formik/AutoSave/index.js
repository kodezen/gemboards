import React, { useEffect } from 'react';

import PropTypes from 'prop-types';
import debounce from 'just-debounce-it';
import { useFormikContext } from 'formik';

const propTypes = {
	debounceMs: PropTypes.number,
};

export default function AutoSave({ debounceMs = 1000 }) {
	const formik = useFormikContext();
	const debouncedSubmit = React.useCallback(
		debounce(() => formik.submitForm(), debounceMs),
		[debounceMs, formik.submitForm]
	);

	useEffect(() => {
		// eslint-disable-next-line
		formik.dirty && debouncedSubmit();
	}, [debouncedSubmit, formik.dirty, formik.values]);

	return <></>;
}

AutoSave.propTypes = propTypes;
