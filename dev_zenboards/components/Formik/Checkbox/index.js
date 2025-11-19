import React from 'react';
import { Field, useFormikContext } from 'formik';
// import { is_pro } from '@Utils/helper';
import SwitchControl from './SwitchControl';
import { __ } from '@wordpress/i18n';
import _ from 'lodash';
import { VStack, Text } from '@chakra-ui/react';

import '../styles/styles.scss'
import '../styles/suffix.scss'

const Checkbox = ({
	title,
	subtitle,
	desc,
	name,
	customContent,
	suffix = '',
	preset = '',
	isPro = false,
	handleCheckboxChangeProps,
	defaultValue = false,
	checked = false,
	type = 'toggle',
}) => {
	const is_pro = window?.appConfig?.isPro || false;
	const id = _.uniqueId(name + '_');
	const isProOption = !is_pro && isPro;
	const formik = useFormikContext();

	const classNames = [
		'zen-boards-cb-wrap',
		suffix && 'zen-boards-cb--' + suffix,
		preset && 'zen-boards-cb--' + preset,
		!subtitle && 'zen-boards-cb-wrap--center',
	].filter(Boolean).join(' ');

	const childClassNames = ['zen-boards-cb'].filter(Boolean).join(' ');

	const handleCheckboxChange = (event) => {
		const { checked } = event.target;
		formik.setFieldValue(name, checked);
		formik.setFieldTouched(name, true);
	};

	return (
		<>
			{type === 'toggle' ? (
				<div className={`${classNames}`}>
					{customContent ? (
						customContent
					) : (
						<>
							{title && (
								<VStack align="start" spacing={1}>
									<label htmlFor={id}>
										<Text fontSize="14px" fontWeight="500" lineHeight='20px' margin="0" color="var(--zenboards-font-black)">
											{title}
										</Text>
										{isProOption && (
											<span className="zen-boards-pro-badge">
												{__('PRO', 'zencommunity')}
											</span>
										)}
									</label>
									{subtitle &&
										<Text fontSize="12px" fontWeight="400" lineHeight='16px' color="var(--zenboards-font-color)">
											{subtitle}
										</Text>}
								</VStack>
							)}
						</>
					)}

					<div
						className={`${childClassNames}`}
						disabled={isProOption}
					>
						<Field
							id={id}
							type="checkbox"
							name={name}
							component={SwitchControl}
							defaultValue={defaultValue}
							disabled={isProOption}
							onChange={
								handleCheckboxChangeProps
									? handleCheckboxChangeProps
									: handleCheckboxChange
							}
						/>
						{desc && <span className="desc">{desc}</span>}
					</div>
				</div>
			) : (
				<div className={`${classNames}`}>
					{customContent ? (
						customContent
					) : (
						<VStack align="start" spacing={1}>
							<label htmlFor={id}>
								<Text fontSize="14px" fontWeight="500" lineHeight='20px' margin="0" color="var(--zenboards-font-black)">
									{title}
								</Text>
								{isProOption && (
									<span className="zen-boards-pro-badge">
										{__('PRO', 'zencommunity')}
									</span>
								)}
							</label>
							{subtitle && <Text fontSize="12px" fontWeight="400" lineHeight='16px' color="var(--zenboards-font-color)">
								{subtitle}
							</Text>}
						</VStack>
					)}

					<div
						className={`${childClassNames}`}
						disabled={isProOption}
					>
						<Field
							id={id}
							type={type}
							name={name}
							checked={checked}
							defaultValue={defaultValue}
							disabled={isProOption}
							onChange={
								handleCheckboxChangeProps
									? handleCheckboxChangeProps
									: handleCheckboxChange
							}
						/>
						{desc && <Text fontSize="12px" fontWeight="400" lineHeight='16px' color="var(--zenboards-font-color)">
							{desc}
						</Text>}
					</div>
				</div>
			)}
		</>
	);
}

export default Checkbox;
