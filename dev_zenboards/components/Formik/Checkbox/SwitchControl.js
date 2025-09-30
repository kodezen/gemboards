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
			<div className="zen-boards-cb-switch">
				<label className="zen-boards-cb-switcher">
					<input
						type="checkbox"
						className="form-control"
						{...field}
						{...props}
						checked={disabled ? false : isChecked}
						defaultChecked={disabled ? false : field.value}
						disabled={disabled}
					/>
					<span className="zen-boards-cb-slider"></span>
				</label>
				<span className="zen-boards-cb-title"></span>
				{errors[field.name] && touched[field.name] ? (
					<span className="zen-boards-cb-switch__error">
						{errors[field.name]}
					</span>
				) : null}
			</div>
		</>
	);
};
export default SwitchControl;
