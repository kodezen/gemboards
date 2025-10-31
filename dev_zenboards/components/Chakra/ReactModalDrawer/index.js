import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import { Button, Flex, Box, Text, CloseButton } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { sizeIcons } from '@ZBComponents/Chakra/ZBDrawer/helper';

if (document.getElementById('ZenBoardsAppElement')) {
	Modal.setAppElement('#ZenBoardsAppElement');
}

const ReactModalDrawer = ({
	isOpen,
	onRequestClose,
	title = __('Drawer Title', 'zenboards'),
	children,
	size = 'lg',
	resize = true,
	backdrop = true,
	showCloseButton = true,
	shrinkPageOnOpen = false,
	suffix = '',
	footerButtons = null,
	closeOnOverlayClick = false,
	placement = 'right', // "right" | "left"
}) => {
	const [drawerSize, setDrawerSize] = useState(size);
	const [isVisible, setIsVisible] = useState(false);
	const [shouldAnimateIn, setShouldAnimateIn] = useState(false);

	// to Fix for smooth open & close
	useEffect(() => {
		if (isOpen) {
			setIsVisible(true);
			// Wait a frame so browser renders off-screen first
			const timer = requestAnimationFrame(() => setShouldAnimateIn(true));
			return () => cancelAnimationFrame(timer);
		} else {
			setShouldAnimateIn(false);
			const timer = setTimeout(() => setIsVisible(false), 500);
			return () => clearTimeout(timer);
		}
	}, [isOpen]);

	const toggleDrawerSize = () => {
		setDrawerSize((prevSize) =>
			prevSize === 'lg' ? 'xl' : prevSize === 'xl' ? 'full' : 'lg'
		);
	};

	// Manage shrink-page class
	useEffect(() => {
		if (!shrinkPageOnOpen) return;
		const className = `zenboards-drawer-open--${placement}-${drawerSize}`;
		if (isOpen) document.body.classList.add(className);
		else document.body.classList.remove(className);
		return () => document.body.classList.remove(className);
	}, [isOpen, drawerSize, shrinkPageOnOpen, placement]);

	const modalWidth =
		drawerSize === 'lg'
			? '720px'
			: drawerSize === 'xl'
			? '960px'
			: '100vw';

	const modalStyles = {
		overlay: {
			background: backdrop ? 'rgba(35, 40, 45, 0.62)' : 'transparent',
			display: 'flex',
			justifyContent: placement === 'right' ? 'flex-end' : 'flex-start',
			zIndex: 9999,
			overflow: 'hidden',
			transition: 'background 0.5s ease',
		},
		content: {
			position: 'relative',
			inset: 'unset',
			padding: 0,
			margin: 0,
			border: 0,
			width: modalWidth,
			height: '100vh',
			overflowY: 'auto',
			borderRadius: '0',
			boxShadow:
				placement === 'right'
					? 'rgba(0,0,0,0.15) -2px 0px 8px'
					: 'rgba(0,0,0,0.15) 2px 0px 8px',
			[placement]: 0,
			top: 0,
			transform: shouldAnimateIn
				? 'translateX(0)'
				: placement === 'right'
				? 'translateX(100%)'
				: 'translateX(-100%)',
			transition: 'transform 0.5s ease-in-out',
			background: '#fff',
		},
	};

	if (!isVisible && !isOpen) return null;

	return (
		<Modal
			isOpen={isVisible}
			onRequestClose={onRequestClose}
			shouldCloseOnOverlayClick={closeOnOverlayClick}
			ariaHideApp={true}
			contentLabel={title}
			style={modalStyles}
			closeTimeoutMS={500}
		>
			<Box
				display="flex"
				flexDirection="column"
				height="100%"
				bg="var(--zenboards-bg-color, #fff)"
				className={`zenboards-modal-drawer ${suffix}`}
				onClick={(e) => e.stopPropagation()}
			>
				{/* HEADER */}
				<Flex
					p="12px 24px"
					borderBottom="1px solid var(--zenboards-border-color)"
					alignItems="center"
					justifyContent="space-between"
				>
					<Text fontWeight="600" fontSize="sm">
						{__(title, 'zenboards')}
					</Text>

					<Flex gap={1} alignItems="center">
						{resize && (
							<Button
								size="xs"
								variant="outline"
								onClick={toggleDrawerSize}
							>
								{sizeIcons?.[drawerSize] ?? '⤢'}
							</Button>
						)}
						{showCloseButton && (
							<CloseButton
								size="sm"
								border="1px solid var(--zenboards-border-color)"
								onClick={onRequestClose}
							/>
						)}
					</Flex>
				</Flex>

				{/* BODY */}
				<Box flex="1" overflowY="auto" p={6} position="relative">
					{children}
				</Box>

				{/* FOOTER */}
				{footerButtons && (
					<Flex
						p="16px"
						borderTop="1px solid var(--zenboards-border-color)"
						justifyContent="flex-end"
						gap="8px"
					>
						{footerButtons}
					</Flex>
				)}
			</Box>
		</Modal>
	);
};

export default ReactModalDrawer;
