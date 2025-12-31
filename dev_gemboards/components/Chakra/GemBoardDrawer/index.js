import React, { useState, useEffect } from "react";
import {
    Button,
    CloseButton,
    Drawer,
    Flex,
    Portal,
    Box,
    Text,
} from "@chakra-ui/react";
import { __, sprintf } from "@wordpress/i18n";
import { sizeIcons } from "./helper";

import './styles.scss';
import './suffix.scss';

const GemBoardDrawer = ({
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
    triggerOpener,
    size = "md",
    close,
    closeOnInteractOutside = false,
    initialFocusEl = null,
    shrinkPageOnOpen = false,
    showCloseButton = true,
    suffix = "",
}) => {
    const [drawerSize, setDrawerSize] = useState(size);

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

    return (
        <Drawer.Root
            key={key}
            size={drawerSize}
            placement={placement}
            open={open}
            onOpenChange={onOpenChange}
            initialFocusEl={initialFocusEl}
            closeOnInteractOutside={closeOnInteractOutside}
            modal={closeOnInteractOutside && !shrinkPageOnOpen}
            suffix={suffix}
        >
            {triggerOpen && (
                <Drawer.Trigger asChild>
                    <Button variant="outline" size="sm">
                        {triggerOpener}
                    </Button>
                </Drawer.Trigger>
            )}

            <Portal>
                {backdrop && (closeOnInteractOutside || !shrinkPageOnOpen) && (
                    <Drawer.Backdrop />
                )}

                <Drawer.Positioner
                    right={placement === "end" ? 0 : "unset"}
                    style={
                        !closeOnInteractOutside || shrinkPageOnOpen
                            ? { pointerEvents: "auto", insetInlineStart: "unset" }
                            : {}
                    }
                >
                    <Drawer.Content>
                        <Drawer.Header
                            padding="12px 48px 12px 24px"
                            borderBottom="1px solid var(--gemboards-border-color)"
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                        >
                            <Text fontSize="sm" fontWeight="semibold" lineHeight="28px">
                                {/* translators: %s: title */}
                                {sprintf(
                                    __('%s', 'gemboards'),
                                    title,
                                )}
                            </Text>

                            <Flex gap={1}>
                                {resize && (
                                    <Button
                                        size="xs"
                                        variant="plain"
                                        border="1px solid var(--gemboards-border-color)"
                                        onClick={toggleDrawerSize}
                                    >
                                        {sizeIcons[drawerSize]}
                                    </Button>
                                )}

                                {showCloseButton && (
                                    <Drawer.CloseTrigger asChild>
                                        <CloseButton
                                            size="xs"
                                            border="1px solid var(--gemboards-border-color)"
                                            onClick={close}
                                        />
                                    </Drawer.CloseTrigger>
                                )}
                            </Flex>
                        </Drawer.Header>

                        <Drawer.Body p={6}>{children}</Drawer.Body>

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
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    );
};

export default GemBoardDrawer;
