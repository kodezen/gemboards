import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Input, Text } from '@chakra-ui/react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { formatDateForTaskDetails, formatTimeAMPM, makeRequest } from '@ZBUtils/helper';
import { useFormikContext } from 'formik';
import { combineDateTimeToISO } from './helper.js';
import { RiCloseLargeLine } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { createCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';

const CustomDateDropdown = ({ setIsOpen, cardData, top, left, dropDownType }) => {
	const { setFieldValue, handleSubmit, values } = useFormikContext();
	const dispatch = useDispatch();

	const [startDate] = useState(new Date());

	const [endDate, setEndDate] = useState(
		cardData?.due_date ? new Date(cardData.due_date) : null
	);

	useEffect(() => {
		if (cardData?.due_date) {
			setEndDate(new Date(cardData.due_date));
		}
	}, [cardData?.due_date]);

	const handleSave = async() => {
		const formattedStart = combineDateTimeToISO({
			dateParam: formatDateForTaskDetails(startDate),
			time: formatTimeAMPM(startDate),
		});

		// const formattedEnd = combineDateTimeToISO({
		// 	dateParam: formatDateForTaskDetails(endDate || new Date()),
		// 	time: formatTimeAMPM(endDate || new Date()),
		// });
		const formattedEnd = formatDateForTaskDetails(endDate || new Date());
		
		setFieldValue('due_date', formattedEnd);
		if (dropDownType === 'listView') {
			console.log(values)
		try {
			await makeRequest('create_card', {
				id: cardData?.id ?? cardData?.task_id ?? values?.task_id ?? values?.id,
				due_date: formattedEnd,
				title: values?.title,
				board_id: values?.board_id,
				column_id: values?.column_id,
				sort_order: values?.sort_order,
			});
			dispatch(showNotification({
				message: __('Due date saved successfully', 'zenboards'),
				isShow: true,
				type: 'success',
			}));
		} catch (error) {
			dispatch(showNotification({
				message: error?.message || __('Failed to save due date', 'zenboards'),
				isShow: true,
				type: 'error',
			}));
		}
		} else if (dropDownType === 'drawerView') {
			handleSubmit();
		}
		setIsOpen(false);
	};

	const handleRemove = async () => {
		setFieldValue('due_date', '');
		if (dropDownType === 'listView') {
			try {
				await makeRequest('create_card', {
					id: cardData?.id ?? cardData?.task_id ?? values?.task_id ?? values?.id,
					due_date: '', // clearing the date
				});
				dispatch(showNotification({
					message: __('Due date removed', 'zenboards'),
					isShow: true,
					type: 'success',
				}));
			} catch (error) {
				dispatch(showNotification({
					message: error?.message || __('Failed to remove due date', 'zenboards'),
					isShow: true,
					type: 'error',	
				}));
			}
		} else if (dropDownType === 'drawerView') {
			handleSubmit();
		}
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
			{/* <Flex gap="4px" flexDirection="column">
				<Text fontSize="14px" fontWeight="600">
					{__('Start Date', 'zenboards')}
				</Text>
				<Input
					isDisabled
					width="100%"
					value={formatDateForTaskDetails(startDate)}
					readOnly
				/>
			</Flex> */}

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
					{/* <Input
						width="50%"
						value={formatTimeAMPM(endDate)}
						readOnly
						placeholder="Time"
					/> */}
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
