import React, { useState, useRef, useEffect } from 'react';

import "./styles.scss";

const ZenBoardsTooltip = ({
    children,
    content,
    position = 'top',
    showArrow = true,
    disabled = false,
    variant = "light-blue",
    delay = 150,
    showDelay = 1000,
    suffix,
}) => {
    const [visible, setVisible] = useState(false);
    const timeoutRef = useRef(null);
    const shouldShow = !disabled && content;

    const showTooltip = () => {
        if (!shouldShow) return;

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            setVisible(true);
            timeoutRef.current = null;
        }, showDelay);
    };

    const hideTooltip = () => {
        if (!shouldShow) return;

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        if (visible) {
            timeoutRef.current = setTimeout(() => {
                setVisible(false);
                timeoutRef.current = null;
            }, delay);
        }
    };

    const handleTooltipMouseEnter = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
    };

    const handleTooltipMouseLeave = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setVisible(false);
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const classNames = [
        "zenboards-tooltip",
        suffix && `zenboards-tooltip--${suffix}`
    ].filter(Boolean).join(" ");

    return (
        <div
            className={classNames}
            onMouseEnter={showTooltip}
            onMouseLeave={hideTooltip}
        >
            {children}
            {shouldShow && visible && (
                <div 
                    className={`zenboards-tooltip__box zenboards-tooltip__variant--${variant} zenboards-tooltip__box--${position} ${visible ? 'zenboards-tooltip__box--visible' : ''}`}
                    onMouseEnter={handleTooltipMouseEnter}
                    onMouseLeave={handleTooltipMouseLeave}
                >
                    {content}
                    {showArrow && <div className={`zenboards-tooltip__arrow zenboards-tooltip__arrow--${position}`} />}
                </div>
            )}
        </div>
    );
};

export default ZenBoardsTooltip;
