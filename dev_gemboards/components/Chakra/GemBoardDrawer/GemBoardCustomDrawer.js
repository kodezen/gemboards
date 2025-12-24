import React, { useEffect, useRef, useState } from 'react';
import { __ } from "@wordpress/i18n";
import { Box, Button, CloseButton, Flex, Text } from '@chakra-ui/react';
import { sizeIcons } from "./helper";

import './styles.scss';
import './suffix.scss';

const GemBoardCustomDrawer = ({
    key,
    placement = "end",
    backdrop = true,
    resize = true,
    title = __("Drawer Title", "gemboards"),
    footerButtons = null,
    children,
    open,
    onOpenChange,
    triggerOpen = false,
    triggerOpener = null,
    size = "md",
    close,
    closeOnInteractOutside = false,
    initialFocusEl = null,
    shrinkPageOnOpen = false,
    header = false,
    showCloseButton = true,
    suffix = "",
}) => {
    const [drawerSize, setDrawerSize] = useState(size);
    const [isVisible, setIsVisible] = useState(open);
    const drawerRef = useRef(null);

    const toggleDrawerSize = () => {
        setDrawerSize((prevSize) =>
            prevSize === "lg" ? "xl" : prevSize === "xl" ? "full" : "lg"
        );
    };

    useEffect(() => {
        if (!shrinkPageOnOpen) return;
        const className = `gemboards-drawer-open--${placement}-${drawerSize}`;
        if (open) {
            document.body.classList.add(className);
        } else {
            document.body.classList.remove(className);
        }
        return () => document.body.classList.remove(className);
    }, [open, shrinkPageOnOpen, placement, drawerSize]);

    useEffect(() => {
        if (open) {
            setIsVisible(true);
            setTimeout(() => drawerRef.current?.classList.add('gemboards-drawer--open'), 10);
            if (initialFocusEl) {
                setTimeout(() => initialFocusEl.current?.focus(), 200);
            }
        } else {
            drawerRef.current?.classList.remove('gemboards-drawer--open');
            setTimeout(() => setIsVisible(false), 300);
        }
    }, [open]);

    const handleClose = () => {
        if (typeof close === "function") close();
        if (typeof onOpenChange === "function") onOpenChange(false);
    };

    const classNames = [
        'gemboards-drawer',
        placement && `gemboards-drawer--${placement}`,
        drawerSize && `gemboards-drawer--${drawerSize}`,
        suffix && `gemboards-drawer--${suffix}`,
    ].filter(Boolean).join(' ');

    return (
        <>
            {(triggerOpen && triggerOpener) && (
                <Button variant="plain" onClick={() => onOpenChange(true)}>
                    {triggerOpener}
                </Button>
            )}

            <div
                ref={drawerRef}
                className={classNames}
                key={key}
            >
                {backdrop && (
                    <div
                        className="gemboards-drawer__overlay"
                        onClick={() => closeOnInteractOutside && handleClose()}
                    ></div>
                )}

                <div className="gemboards-drawer__panel">
                    {header && (
                        <Flex
                            justifyContent="space-between"
                            alignItems="center"
                            padding="12px 24px"
                            borderBottom="1px solid var(--gemboards-border-color)"
                        >
                            <Text fontSize="sm" fontWeight="semibold" lineHeight="28px">{title}</Text>

                            {resize ? (
                                <Flex justifyContent="space-between" alignItems="center" gap="12px">
                                    <Button
                                        size="xs"
                                        variant="plain"
                                        border="1px solid var(--gemboards-border-color)"
                                        onClick={toggleDrawerSize}
                                    >
                                        {sizeIcons[drawerSize]}
                                    </Button>

                                </Flex>
                            ) : (
                                showCloseButton && <CloseButton onClick={handleClose} size="xs" />
                            )}
                        </Flex>
                    )}

                    <Box p={6} className="gemboards-drawer__body">
                        {children}
                    </Box>

                    {footerButtons && (
                        <Flex
                            justifyContent="space-between"
                            gap={4}
                            p={4}
                            borderTop="1px solid var(--gemboards-border-color)"
                        >
                            {footerButtons}
                        </Flex>
                    )}
                </div>
            </div>
        </>
    );
};

export default GemBoardCustomDrawer;
