/* eslint jsx-a11y/label-has-associated-control: 0 */
import React from 'react';
import '../styles/switchfield.scss'

const SwitchControl = ({
	field,
	disabled,
	form: { touched, errors },
	...props
}) => {
	const isChecked = typeof field.value === 'boolean' ? field.value : false;

	return (
		<>
			<div className="gemboard-cb-switch">
				<label className="gemboard-cb-switcher">
					<input
						type="checkbox"
						className="form-control"
						{...field}
						{...props}
						checked={disabled ? false : isChecked}
						defaultChecked={disabled ? false : field.value}
						disabled={disabled}
					/>
					<span className="gemboard-cb-slider"></span>
				</label>
				<span className="gemboard-cb-title"></span>
				{errors[field.name] && touched[field.name] ? (
					<span className="gemboard-cb-switch__error">
						{errors[field.name]}
					</span>
				) : null}
			</div>
		</>
	);
};

export default SwitchControl;
