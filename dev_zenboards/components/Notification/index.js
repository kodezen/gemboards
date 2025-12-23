import React, { useEffect, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { useSelector, useDispatch } from 'react-redux';
import { createPortal } from 'react-dom';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { Button, Icon } from '@chakra-ui/react';
import { IoMdCheckmarkCircleOutline, IoMdClose } from 'react-icons/io';
import { IoWarningOutline } from 'react-icons/io5';
import { MdErrorOutline, MdInfoOutline } from 'react-icons/md';
import { notification_position } from '@ZBUtils/helper';

const iconType = (type) => {
	switch (type) {
		case 'success':
			return <Icon as={IoMdCheckmarkCircleOutline} boxSize="20px" />;
		case 'warning':
			return <Icon as={IoWarningOutline} boxSize="20px" />;
		case 'error':
			return <Icon as={MdErrorOutline} boxSize="20px" />;
		case 'info':
			return <Icon as={MdInfoOutline} boxSize="20px" />;
		default:
			return <Icon as={MdInfoOutline} boxSize="20px" />;
	}
};

const Notification = () => {
	const notificationRef = useRef(null);
	const dispatch = useDispatch();
	const targetElement = document.querySelector('#ZenBoardsAppElement') || document.querySelector('#ZenBoardsSettingsElement');
	const notification = useSelector((state) => state.notification);
	console.log({targetElement, notification, notification_position});

	useEffect(() => {
		if (notification.isShow && targetElement) {
			console.log("1");
			notificationRef.current.style.position = 'fixed';
			if (notification_position === 'top-left') {
				notificationRef.current.style.left = '10%';
				notificationRef.current.style.top = '8%';
			}
			if (notification_position === 'top-right') {
				console.log("2");
				notificationRef.current.style.right = '-6%';
				notificationRef.current.style.top = '8%';
			}
			if (notification_position === 'top-center') {
				notificationRef.current.style.left = '45%';
				notificationRef.current.style.top = '8%';
			}
			if (notification_position === 'bottom-left') {
				notificationRef.current.style.left = '10%';
				notificationRef.current.style.bottom = '8%';
			}
			if (notification_position === 'bottom-right') {
				notificationRef.current.style.right = '-6%';
				notificationRef.current.style.bottom = '8%';
			}
			if (!notification_position || notification_position === 'bottom-center') {
				notificationRef.current.style.left = '45%';
				notificationRef.current.style.bottom = '8%';
			} else {
				notificationRef.current.style.right = '-6%';
				notificationRef.current.style.bottom = '8%';
			}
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
	}, [notification_position]);

	// useEffect(() => {
	// 	if (notification.isShow) {
	// 		// if (notification.type === "notification") {
	// 		// 	playAudio('notification')
	// 		// };
	// 		// const timeout_id = setTimeout(() => {
	// 		// 	closeHandler();
	// 		// }, 6000);

	// 		return () => clearTimeout(timeout_id);
	// 	}
	// }, [notification.isShow]);

	const closeHandler = () => {
		dispatch(
			showNotification({
				message: '',
				isShow: false,
				type: '',
			})
		);
	};

	return (
		<>
			{notification?.isShow && createPortal(
				<div
					className={`zenboards-notification ${notification.type &&
						`zenboards-notification--${notification.type}`
						}`}
					ref={notificationRef}
				>
					<div className="zenboards-notification__message">
						{iconType(notification?.type)}
						{notification.isHtml ? (
							<div
								dangerouslySetInnerHTML={{
									__html: __(
										notification.message,
										'zenboards'),
								}}
							/>
						) : (
							__(
								notification.message,
								'zenboards')
						)}
					</div>

					<Button
						bg="transparent"
						variant="plain"
						color="#fff"
						padding={1}
						minWidth="auto"
						height="auto"
						onClick={closeHandler}
						aria-label={__(
							'Close notification',
							'zenboards'
						)}
					>
						<IoMdClose />
					</Button>
				</div>,
				document.body
			)}
		</>
	);
};

export default Notification;
