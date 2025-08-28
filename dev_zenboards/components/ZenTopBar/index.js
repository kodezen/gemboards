import React, { useState, useEffect } from 'react';
import { Flex } from '@chakra-ui/react';
import ZBLabel from '@ZComponents/Chakra/ZbLabel';



const ZenTopBar= ({
    title = "",
    subtitle = "",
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
        
        const handleScroll
       = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            setIsScrolled(scrollTop > 40);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isStickyScroll]);

    return (
        <Flex
            justifyContent="space-between"
            alignItems="center"
            gap={6}
            width="100%"
            borderBottomWidth={borderBottomWidth}
            borderColor="gray.200"
            padding={padding}
            marginBottom={marginBottom}
            marginTop={isStickyScroll && (isScrolled ? "0px" : "40px")}
            position={isStickyScroll && isScrolled ? "sticky" : "static"}
            top={isStickyScroll && isScrolled ? "0" : "auto"}
            zIndex={isStickyScroll && isScrolled ? 1000 : "auto"}
            bg={isStickyScroll && isScrolled ? "var(--zenboards-secondary-color)" : "transparent"}
            transition={isStickyScroll ? "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)" : "none"}
        >
            <Flex direction="column">
                <ZBLabel label={title} fontSize={titleSize} fontWeight={titleWeight} color={titleColor} />
                <ZBLabel label={subtitle} fontSize={subtitleSize} fontWeight={subtitleWeight} color={subtitleColor} />
            </Flex>

            {rightContent}
        </Flex>
    );
};

export default ZenTopBar;
