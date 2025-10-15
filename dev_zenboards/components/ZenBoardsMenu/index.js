import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button, Icon, Separator, Text } from '@chakra-ui/react';
import { HiOutlineDotsHorizontal } from 'react-icons/hi';

import './styles.scss';

const ZenBoardsMenu = (props) => {
	const {
		icon = <HiOutlineDotsHorizontal />,
		options = [],
		suffix = '',
		variant = 'default',
	} = props;

	const [itemSelected, setItemSelected] = useState(false);
	const menuItemRef = useRef(null);
	const relativeTo = useRef(null);

	const handleClick = (e) => {
		if (
			menuItemRef?.current &&
			!menuItemRef?.current?.contains(e.target) &&
			!relativeTo.current.contains(e.target)
		) {
			setItemSelected(false);
		}
	};

	const handleMenuToggle = () => {
		setItemSelected(!itemSelected);
	};

	useEffect(() => {
		document.addEventListener('mousedown', handleClick);
		return () => document.removeEventListener('mousedown', handleClick);
	}, []);

	useEffect(() => {
		if (itemSelected && relativeTo.current) {
			const rect = relativeTo.current.getBoundingClientRect();
			const x = rect.left + window.pageXOffset;
			const y = rect.top + window.pageYOffset;
			const buttonHeight = relativeTo.current.offsetHeight;
			menuItemRef.current.style.position = 'absolute';
			menuItemRef.current.style.left = `${x - 135}px`;
			menuItemRef.current.style.top = `${y + buttonHeight - 5}px`;
			document.body.appendChild(menuItemRef.current);
		} else if (
			relativeTo.current &&
			relativeTo.current.parentNode === document.body
		) {
			document.body.removeChild(menuItemRef.current);
		}
	}, [itemSelected, relativeTo]);

	const classNames = [
		'zenboards-dd',
		suffix && `zenboards-dd--${suffix}`,
		variant && `zenboards-dd-variant--${variant}`,
	].filter(Boolean).join(' ');

	return (
		<>
			<button
				className={classNames}
				type="button"
				ref={relativeTo}
				onClick={handleMenuToggle}
			>
				{icon}
			</button>
			{itemSelected &&
				createPortal(
					<div
						className={`zenboards-dd__lists ${suffix && `zenboards-dd-${suffix}`
							}`}
						ref={menuItemRef}
					>
						<ul className="zenboards-more-options">
							{options.map((item, itemIndex) => {
								const handleItemClick = () => {
									setItemSelected(false);
									if ('button' === item.type) {
										return item?.onClick();
									}
									return null;
								};

								return (
									<React.Fragment key={itemIndex}>
										{item.action ? (
											<form
												className="zenboards-more-options__item"
												key={itemIndex}
												action={item.action}
												method={item.method}
											>
												<Button
													{...item}
												/>
												{item.hasBorder && <Separator />}
											</form>
										) : (
											<li
												className="zenboards-more-options__item"
												key={itemIndex}
											>
												<Button
													{...item}
													onClick={handleItemClick}
													className={["Delete", "Leave"].includes(item.label) ? "zenboards-more-options__remover" : ""}
													disabled={item?.disabled} 
													padding="8px"
													margin={"0"}
												>
													<Icon as={item?.icon} width="14px" height="14px" />
													<Text fontSize="14px" fontWeight="400" lineHeight="20px">{item?.label}</Text>
												</Button>
												{item.hasBorder && <Separator />}
											</li>
										)}
									</React.Fragment>
								);
							})}
						</ul>
					</div>,
					document.body
				)}
		</>
	);
};

export default ZenBoardsMenu;
