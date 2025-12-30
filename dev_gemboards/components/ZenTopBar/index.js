import React, { useState, useEffect } from 'react';
import { Flex } from '@chakra-ui/react';
import ZBLabel from '@GemBoardsComponents/Chakra/Labels';

const ZenTopBar = ({
    title = "",
    subtitle = "",
    leftContent,
    rightContent,
    titleSize = "24px",
    titleWeight = "600",
    titleColor = "#141A24",
    subtitleSize = "14px",
    subtitleWeight = "400",
    subtitleColor = "#738496",
    marginBottom = "40px",
    padding = "16px 0",
    borderBottomWidth = "1px",
    isStickyScroll = false,
}) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        if (!isStickyScroll) return;

        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            setIsScrolled(scrollTop > 40);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isStickyScroll]);

    const stickyStyles = isStickyScroll && isScrolled ? {
        position: "sticky",
        top: "0",
        zIndex: 1000,
        bg: "var(--gemboards-secondary-color)",
        marginTop: "0px"
    } : {
        position: "static",
        top: "auto",
        zIndex: "auto",
        bg: "transparent",
        marginTop: isStickyScroll ? "40px" : undefined
    };

    const commonStyles = {
        alignItems: "center",
        gap: 6,
        width: "100%",
        borderBottomWidth,
        borderColor: "gray.200",
        padding,
        marginBottom,
        transition: isStickyScroll ? "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)" : "none",
        ...stickyStyles
    };

    const titleWrap = (
        <Flex direction="column" gap="6px">
            <ZBLabel
                label={title} 
                fontSize={titleSize} 
                fontWeight={titleWeight} 
                color={titleColor} 
            />
            {subtitle && (
                <ZBLabel
                    label={subtitle} 
                    fontSize={subtitleSize} 
                    fontWeight={subtitleWeight} 
                    color={subtitleColor} 
                />
            )}
        </Flex>
    );

    if (leftContent) {
        return (
            <Flex {...commonStyles}>
                {leftContent}
                <Flex justifyContent="space-between" width="100%" alignItems="center">
                    {titleWrap}
                    {rightContent}
                </Flex>
            </Flex>
        );
    }

    return (
        <Flex 
            {...commonStyles}
            justifyContent={rightContent ? "space-between" : "flex-start"}
        >
            {titleWrap}
            {rightContent}
        </Flex>
    );
};

export default ZenTopBar;
