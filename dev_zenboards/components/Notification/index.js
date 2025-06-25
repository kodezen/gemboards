import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { createPortal } from 'react-dom';
import { showNotification } from '@ZRedux/slices/notificationSlice/notificationSlice';
import { Box, Flex, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { CrossIcon } from '../../../assets/StaticIcons';

const getNotificationStyles = (type) => {
	switch (type) {
		case 'success':
			return {
				bg: '#00AD6B',
				color: '#fff',
				iconBg: '#F0FAF6',
				iconBorder: '#91dcbf',
			};
		case 'info':
			return {
				bg: '#7B68EE',
				color: '#fff',
				iconBg: '#F2F0FD',
				iconBorder: '#C6BEF8',
			};
		case 'warning':
			return {
				bg: '#FDB022',
				color: '#fff',
				iconBg: '#FFF7E9',
				iconBorder: '#FEDDA0',
			};
		case 'error':
			return {
				bg: '#FF4D4D',
				color: '#fff',
				iconBg: '#FFEDED',
				iconBorder: '#FFB2B2',
			};
		default:
			return {
				bg: '#FFF',
				color: '#000',
				iconBg: 'gray.100',
				iconBorder: 'gray.300',
			};
	}
};

const Notification = () => {
	const notificationRef = useRef(null);
	const notification = useSelector((state) => state.notification);
	const dispatch = useDispatch();
	const targetElement = document.querySelector('#ZenBoardsAppElement');

	useEffect(() => {
		if (notification.isShow && targetElement) {
			notificationRef.current.style.position = 'fixed';
			notificationRef.current.style.left = '45%';
			notificationRef.current.style.bottom = '50px';
			notificationRef.current.style.transform = 'translateX(-39%)';
			document.body.appendChild(notificationRef.current);
		} else if (
			notificationRef.current &&
			notificationRef.current.parentNode === document.body
		) {
			document.body.removeChild(notificationRef.current);
		}
		return () => {
			if (
				notificationRef.current &&
				notificationRef.current.parentNode === document.body
			) {
				document.body.removeChild(notificationRef.current);
			}
		};
	}, [notification.isShow]);

	useEffect(() => {
		if (notification.isShow) {
			const timeoutId = setTimeout(() => {
				closeHandler();
			}, 6000);

			return () => clearTimeout(timeoutId);
		}
	}, [notification.isShow]);

	const closeHandler = () => {
		dispatch(
			showNotification({
				message: '',
				isShow: false,
				type: '',
			})
		);
	};

	const { bg, color, iconBg, iconBorder } = getNotificationStyles(notification.type);

	return (
		<>
			{notification?.isShow &&
	createPortal(
		<Box
			ref={notificationRef}
			bg={bg}
			color={color}
			minW="300px"
			boxShadow="0px 12px 72px -8px rgba(16, 24, 40, 0.25)"
			borderRadius="4px"
			zIndex="99999999"
			display="flex"
			alignItems="center"
			justifyContent="space-between"
			p="10px 16px"
			gap="20px"
		>
			<Flex
				align="center"
				gap="10px"
				fontSize="14px"
				fontWeight="400"
				lineHeight="21px"
			>
				<Box
					w="26px"
					h="26px"
					borderRadius="full"
					border="1px solid"
					borderColor={iconBorder}
					bg={iconBg}
					display="flex"
					alignItems="center"
					justifyContent="center"
					fontSize="20px"
				>
					<span
						className={
							'zenboards-icon zenboards-icon--' + notification.type
						}
						aria-hidden={true}
					/>
				</Box>

				{notification.isHtml ? (
					<Box dangerouslySetInnerHTML={{ __html: notification.message }} />
				) : (
					<Text>{notification.message}</Text>
				)}
			</Flex>

			<Box
				as="button"
				onClick={closeHandler}
				bg="transparent"
				border="none"
				color="white"
				fontSize="16px"
				cursor="pointer"
				ml="8px"
			>
				<CrossIcon/>
			</Box>
		</Box>,
		document.body
	)}
		</>
	);
};

export default Notification;