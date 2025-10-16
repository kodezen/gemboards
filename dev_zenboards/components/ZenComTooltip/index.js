import React, { useState, useRef, useEffect } from 'react';
import "./styles.scss";

const ZenComTooltip = ({
    children,
    content,
    position = 'top',
    showArrow = true,
    disabled = false,
    variant = "light-blue",
    delay = 150 
}) => {
    const [visible, setVisible] = useState(false);
    const timeoutRef = useRef(null);
    const shouldShow = !disabled && content;

    const showTooltip = () => {
        if (!shouldShow) return;
        
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        setVisible(true);
    };

    const hideTooltip = () => {
        if (!shouldShow) return;
        
        timeoutRef.current = setTimeout(() => {
            setVisible(false);
            timeoutRef.current = null;
        }, delay);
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

    return (
        <div
            className="zencom-tooltip"
            onMouseEnter={showTooltip}
            onMouseLeave={hideTooltip}
        >
            {children}
            {shouldShow && visible && (
                <div 
                    className={`zencom-tooltip__box zencom-tooltip__variant--${variant} zencom-tooltip__box--${position}`}
                    onMouseEnter={handleTooltipMouseEnter}
                    onMouseLeave={handleTooltipMouseLeave}
                >
                    {content}
                    {showArrow && <div className={`zencom-tooltip__arrow zencom-tooltip__arrow--${position}`} />}
                </div>
            )}
        </div>
    );
};

export default ZenComTooltip;
