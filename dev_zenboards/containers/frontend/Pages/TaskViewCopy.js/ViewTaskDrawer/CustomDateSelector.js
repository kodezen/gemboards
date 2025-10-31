import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Input, Text } from '@chakra-ui/react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { formatDateForTaskDetails, formatTimeAMPM } from '@ZBUtils/helper';
import { useFormikContext } from 'formik';
import { combineDateTimeToISO } from './helper.js';
import { RiCloseLargeLine } from "react-icons/ri";

const CustomDateDropdown = ({ setIsOpen, cardData, top, left }) => {
	const { setFieldValue, handleSubmit } = useFormikContext();

	const [startDate] = useState(new Date());

	const [endDate, setEndDate] = useState(
		cardData?.due_date ? new Date(cardData.due_date) : null
	);

	useEffect(() => {
		if (cardData?.due_date) {
			setEndDate(new Date(cardData.due_date));
		}
	}, [cardData?.due_date]);

	const handleSave = () => {
		const formattedStart = combineDateTimeToISO({
			dateParam: formatDateForTaskDetails(startDate),
			time: formatTimeAMPM(startDate),
		});

		const formattedEnd = combineDateTimeToISO({
			dateParam: formatDateForTaskDetails(endDate || new Date()),
			time: formatTimeAMPM(endDate || new Date()),
		});

		setFieldValue('due_date', formattedEnd);
		handleSubmit();
		setIsOpen(false);
	};

	const handleRemove = () => {
		setFieldValue('due_date', '');
		handleSubmit();
		setIsOpen(false);
	};

	return (
		<Flex
			flexDirection="column"
			gap="8px"
			width="268px"
			borderRadius="4px"
			padding="12px"
			borderWidth="1px"
			position="absolute"
			top={top ?? '270px'}
			left={left ?? '270px'}
			zIndex="9999"
			bg="#FFF"
			boxShadow="0 0 1px 0 rgba(20, 26, 36, 0.30), 0 4px 8px 0 rgba(20, 26, 36, 0.10)"
		>
			{/* Header */}
			<Flex justifyContent="space-between" alignItems="center">
				<Text fontSize="14px" fontWeight="600">
					{__('Select Due Date', 'zenboards')}
				</Text>
				<Button
					variant="ghost"
					padding="2px"
					size="xs"
					onClick={() => setIsOpen(false)}
				>
					<RiCloseLargeLine />
				</Button>
			</Flex>

			{/* Date Picker – only for due date */}
			<DatePicker
				selected={endDate}
				onChange={(date) => setEndDate(date)}
				minDate={startDate}
				dateFormat="yyyy-MM-dd"
				inline
			/>

			{/* Start Date (fixed) */}
			<Flex gap="4px" flexDirection="column">
				<Text fontSize="14px" fontWeight="600">
					{__('Start Date', 'zenboards')}
				</Text>
				<Input
					isDisabled
					width="100%"
					value={formatDateForTaskDetails(startDate)}
					readOnly
				/>
			</Flex>

			{/* Due Date */}
			<Flex gap="4px" flexDirection="column">
				<Text fontSize="14px" fontWeight="600">
					{__('Due Date', 'zenboards')}
				</Text>
				<Flex gap="4px">
					<Input
						width="50%"
						value={formatDateForTaskDetails(endDate)}
						readOnly
						placeholder="YYYY-MM-DD"
					/>
					<Input
						width="50%"
						value={formatTimeAMPM(endDate)}
						readOnly
						placeholder="Time"
					/>
				</Flex>
			</Flex>

			<Flex gap="4px" alignItems="center" flexDirection="column" width="100%">
				<Button
					width="100%"
					size="xs"
					variant="solid"
					bg="var(--zenboards-primary-color)"
					onClick={handleSave}
				>
					{__('Save', 'zenboards')}
				</Button>
				<Button
					width="100%"
					size="xs"
					variant="outline"
					onClick={handleRemove}
				>
					{__('Remove', 'zenboards')}
				</Button>
			</Flex>
		</Flex>
	);
};

export default CustomDateDropdown;
