import React, { useEffect } from 'react';
import { Flex, Icon } from '@chakra-ui/react';
import { RxCross2 } from 'react-icons/rx';

/**
 * Reusable Popup Component
 *
 * Props:
 * - isOpen (bool): controls popup visibility
 * - onClose (func): called when popup closes
 * - placement (string): "center" | "top" | "bottom" | "left" | "right" | "bottom-left" | etc.
 * - closeOnOverlayClick (bool): whether clicking outside closes popup
 * - showCloseButton (bool): whether to show close (X) icon
 * - children (ReactNode): content inside popup
 */
export default function GemBoardPopup({
    isOpen,
    onClose,
    children,
    placement = 'center',
    closeOnOverlayClick = true,
    showCloseButton = true,
    bgColor = '#FFFFFF',
    maxWidth = '512px',
    zIndex = 50,
}) {
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => e.key === 'Escape' && onClose?.();
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const placementStyles = {
        center: { justifyContent: 'center', alignItems: 'center' },
        top: { justifyContent: 'center', alignItems: 'flex-start' },
        bottom: { justifyContent: 'center', alignItems: 'flex-end' },
        left: { justifyContent: 'flex-start', alignItems: 'center' },
        right: { justifyContent: 'flex-end', alignItems: 'center' },
        'top-left': { justifyContent: 'flex-start', alignItems: 'flex-start' },
        'top-right': { justifyContent: 'flex-end', alignItems: 'flex-start' },
        'bottom-left': { justifyContent: 'flex-start', alignItems: 'flex-end' },
        'bottom-right': { justifyContent: 'flex-end', alignItems: 'flex-end' },
    };

    const placeStyle = placementStyles[placement];

    return (
        <Flex
            position="fixed"
            inset="0"
            zIndex={zIndex}
            transition="all 0.3s ease"
            padding="4rem"
            {...placeStyle}
            onClick={() => closeOnOverlayClick && onClose?.()}
        >
            <Flex
                direction="column"
                gap="16px"
                position="relative"
                maxW={maxWidth}
                w="90%"
                height="fit-content"
                bg={bgColor}
                p="24px"
                borderRadius="4px"
                boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                transform="scale(1)"
                transition="all 0.3s ease"
                onClick={(e) => e.stopPropagation()}
            >
                {showCloseButton && (
                    <Icon
                        as={RxCross2}
                        onClick={onClose}
                        position="absolute"
                        top="12px"
                        right="12px"
                        cursor="pointer"
                        fontSize="1.25rem"
                        _hover={{ color: 'red.500' }}
                    />
                )}
                {children}
            </Flex>
        </Flex>
    );
}
