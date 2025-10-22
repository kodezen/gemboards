import React, { useEffect, useRef, useState } from 'react';
import { __ } from "@wordpress/i18n";
import { Button, CloseButton, Flex } from '@chakra-ui/react';
import { sizeIcons } from "./helper";

import './styles.scss';

const ZBCustomDrawer = ({
    key,
    placement = "end",
    backdrop = true,
    resize = true,
    title = __("Drawer Title", "zenboards"),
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
        const className = `zenboards-drawer-open--${placement}-${drawerSize}`;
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
            setTimeout(() => drawerRef.current?.classList.add('zenboards-drawer--open'), 10);
            if (initialFocusEl) {
                setTimeout(() => initialFocusEl.current?.focus(), 200);
            }
        } else {
            drawerRef.current?.classList.remove('zenboards-drawer--open');
            setTimeout(() => setIsVisible(false), 300);
        }
    }, [open]);

    const handleClose = () => {
        if (typeof close === "function") close();
        onOpenChange(false);
    };

    // if (!isVisible) return triggerOpener || (
    //     <button
    //         className="zenboards-drawer__trigger"
    //         onClick={() => onOpenChange(true)}
    //     >
    //         Open Drawer
    //     </button>
    // );

    return (
        <>
            {(triggerOpen && triggerOpener) && (
                <div onClick={() => onOpenChange(true)}>
                    {triggerOpener}
                </div>
            )}

            <div
                ref={drawerRef}
                className={`zenboards-drawer zenboards-drawer--${placement} zenboards-drawer--${drawerSize} ${suffix ? `zenboards-drawer--${suffix}` : ""}`}
            >
                {backdrop && (
                    <div
                        className="zenboards-drawer__overlay"
                        onClick={() => closeOnInteractOutside && handleClose()}
                    ></div>
                )}

                <div className="zenboards-drawer__panel">
                    <Flex justifyContent="space-between" alignItems="center">
                        <h3 className="zenboards-drawer__title">{title}</h3>
                        <div className="zenboards-drawer__header-actions">
                            {resize && (
                                <Button
                                    size="xs"
                                    variant="plain"
                                    border="1px solid var(--zenboards-border-color)"
                                    onClick={toggleDrawerSize}
                                >
                                    {sizeIcons[drawerSize]}
                                </Button>
                            )} 
                            {showCloseButton && (
                                <CloseButton onClick={handleClose} size="xs" />
                            )}
                        </div>
                    </Flex>

                    <div className="zenboards-drawer__body">
                        {children}
                    </div>

                    {footerButtons && (
                        <div className="zenboards-drawer__footer">
                            {footerButtons}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ZBCustomDrawer;
