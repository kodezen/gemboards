import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
// import Button from '@Components/Button';
import Modal from 'react-modal';
// import OptionMenu from '@Components/OptionMenu';
import { suffixClassNames, contentClassNames } from './helper';
import './styles.scss';
import { Button } from '@chakra-ui/react';

// Need to manage common id - future will be improve here
if (document.getElementById('ZenBoardsAppElement')) {
	Modal.setAppElement('#ZenBoardsAppElement');
} 
// else if (document.getElementById('academyLessonsWrap')) {
// 	Modal.setAppElement('#academyLessonsWrap');
// } else if (document.getElementById('academyFrontendDashWrap')) {
// 	Modal.setAppElement('#academyFrontendDashWrap');
// } else if (document.getElementById('academyFrontendModalWrap')) {
// 	Modal.setAppElement('#academyFrontendModalWrap');
// }

export default function ReactModal({
	children,
	externalComponent,
	suffix = '',
	title = '',
	subtitle = '',
	onAfterOpen,
	onRequestClose,
	isOpen = false,
	isEnabledHeader = true,
	isEnabledResizer = true,
	isSmallAvailable = true,
	isLargeAvailable = true,
	size = 'medium',
	largeModalMarginTop = '30px',
	style = {
		overlay: {
			background: 'rgba(35, 40, 45, 0.62)',
			overflowY: 'scroll',
			display: 'flex',
			justifyContent: 'center',
			zIndex: 9999,
		},
		content: {
			inset: 'unset',
			padding: 0,
			overflow: 'none',
			border: 0,
			marginTop: '50px',
		},
	},
}) {
	const [devicePreview, setDevicePreview] = useState({
		expandableSize: size,
		activeIconIndex: 3,
	});

	const iconOptions = [
		'zb-icon zb-icon--large-screen',
		'zb-icon zb-icon--medium-screen',
		'zb-icon zb-icon--small-screen',
		'zb-icon zb-icon--columns',
	];

	const toggleIcon = (index) => {
		setDevicePreview((prevState) => ({
			...prevState,
			activeIconIndex: index,
			expandableSize: ['large', 'medium', 'small'][index],
		}));
	};

	const modalStyle =
		devicePreview?.expandableSize === 'large'
			? {
					...style,
					content: {
						...style.content,
						marginTop: largeModalMarginTop,
					},
			  }
			: style;

	const showLargeTab = isLargeAvailable
		? [
				{
					type: 'button',
					label: <span>{__('Full screen', 'zenboards')}</span>,
					icon: (
						<span className="zb-icon zb-icon--large-screen" />
					),
					onClick: () => toggleIcon(0),
				},
		  ]
		: [];
	const showSmallTab = isSmallAvailable
		? [
				{
					type: 'button',
					label: <span>{__('Small screen', 'zenboards')}</span>,
					icon: (
						<span className="zb-icon zb-icon--small-screen" />
					),
					onClick: () => toggleIcon(2),
				},
		  ]
		: [];

	const modalClass = suffixClassNames(suffix, devicePreview?.expandableSize);
	const contentClass = contentClassNames(devicePreview?.expandableSize);

	useEffect(() => {
		if (window.innerWidth <= 768) {
			setDevicePreview((prevState) => ({
				...prevState,
				activeIconIndex: 0,
				expandableSize: 'large',
			}));
		} else {
			setDevicePreview({
				activeIconIndex: 3,
				expandableSize: size,
			});
		}
	}, [window.innerWidth]);

	return (
		<React.Fragment>
			<Modal
				isOpen={isOpen}
				onAfterOpen={onAfterOpen}
				onRequestClose={onRequestClose}
				contentLabel={title}
				style={modalStyle}
				shouldCloseOnOverlayClick={false}
				ariaHideApp={true}
			>
				<div className={modalClass}>
					{isEnabledHeader && (
						<div className="zb-react-modal__head">
							{title && (
								<>
									<h3 className="zb-react-modal__head-title">
										{title}
									</h3>
									{subtitle && (
										<p>
											<span className="zb-icon zb-icon--angle-right"></span>
											{subtitle}
										</p>
									)}
								</>
							)}
							<div className="zb-react-modal-buttons">
								{/* {isEnabledResizer && (
									<OptionMenu
										icon={
											iconOptions[
												devicePreview?.activeIconIndex
											]
										}
										options={[
											...showLargeTab,
											{
												type: 'button',
												label: (
													<span>
														{__(
															'Medium screen',
															'zenboards'
														)}
													</span>
												),
												icon: (
													<span className="zb-icon zb-icon--medium-screen" />
												),
												onClick: () => toggleIcon(1),
											},
											...showSmallTab,
										]}
									/>
								)} */}
								{externalComponent}
								<Button
									type="button"
									onClick={() => onRequestClose()}
									icon={
										<span className="zb-icon zb-icon--close-small" />
									}
									className="zb-btn-close-modal"
								/>
							</div>
						</div>
					)}
					<div className={contentClass}>
						{!isEnabledHeader && (
							<Button
								type="button"
								onClick={() => onRequestClose()}
								icon={
									<span className="zb-icon zb-icon--close"></span>
								}
								className="zb-btn-close-modal"
							/>
						)}
						{children}
					</div>
				</div>
			</Modal>
		</React.Fragment>
	);
}
