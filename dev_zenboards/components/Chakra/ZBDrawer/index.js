import React from 'react';
import {
    Button,
    CloseButton,
    Drawer,
    Flex,
    Portal,
} from "@chakra-ui/react"
import { useState } from 'react';
import { sizeIcons } from './helper';

const ZBDrawer = ({
    key,
    placement = "end",
    backdrop = true,
    resize = true,
    title,
    footer,
    children,
    open,
    onOpenChange,
    triggerOpen = false,
    triggerOpener,
    size = "md",
    close,
    closeOnInteractOutside = false,
    suffix = "",
}) => {
    const [drawerSize, setDrawerSize] = useState(size);

    const toggleDrawerSize = () => {
        setDrawerSize((prevSize) =>
            prevSize === "lg" ? "xl" :
                prevSize === "xl" ? "full" :
                    "lg"
        );
    };

    return (
        <Drawer.Root 
            key={key} 
            size={drawerSize} 
            placement={placement} 
            open={open} 
            onOpenChange={onOpenChange}
            closeOnInteractOutside={closeOnInteractOutside}
            modal={false}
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
                {backdrop && <Drawer.Backdrop />}
                
                <Drawer.Positioner>
                    <Drawer.Content>
                        <Drawer.Header padding="12px 24px" borderBottomWidth="1px" borderColor="var(--zenboards-border-color)">
                            <Drawer.Title fontSize="14px">{title}</Drawer.Title>

                            <Flex gap={1}>
                                {resize && (
                                    <Button size="xs" onClick={toggleDrawerSize} variant="plain" borderWidth="1px" borderColor="var(--zenboards-border-color)">
                                        {sizeIcons[drawerSize]}
                                    </Button>
                                )}

                                <CloseButton onClick={close} size="xs" borderWidth="1px" borderColor="var(--zenboards-border-color)" />
                            </Flex>
                        </Drawer.Header>

                        <Drawer.Body p={6}>
                            {children}
                        </Drawer.Body>

                        {footer && (
                            <Drawer.Footer>
                                <Drawer.ActionTrigger asChild>
                                    <Button variant="outline">Cancel</Button>
                                </Drawer.ActionTrigger>
                                <Button>Save</Button>
                            </Drawer.Footer>
                        )}
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    );
};

export default ZBDrawer;
