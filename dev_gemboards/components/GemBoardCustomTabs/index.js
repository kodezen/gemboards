import React, { useState } from 'react';
import { Box, Button, Flex } from '@chakra-ui/react';
import './styles.scss';

const GemBoardCustomTabs = ({ 
    tabs, 
    defaultTab, 
    onChange,
    activeColor = "var(--gemboards-primary-color)",
    inactiveColor = "#738496",
    variant = "plain",
    presets,
    position = "center",
    suffix,
    contentPadding = "0 16px"
}) => {
    const [selectedTab, setSelectedTab] = useState(defaultTab || tabs[0]?.value);

    const handleTabChange = (value) => {
        setSelectedTab(value);
        if (onChange) {
            onChange(value);
        }
    };

    const classes = [
        'gemboards-custom-tabs',
        presets && `gemboards-custom-tabs--${presets}`,
        position && `gemboards-custom-tabs--${position}`,
        suffix && `gemboards-custom-tabs--${suffix}`,
    ].filter(Boolean).join(" ");

    return (
        <>
            <Flex gap={2} mb="16px" className={classes} bg="#fff">
                {tabs.map((tab, index) => {
                    const isSelected = selectedTab === tab.value;
                    return (
                        <Button
                            key={index}
                            variant={variant}
                            bg="transparent"
                            color={isSelected ? activeColor : inactiveColor}
                            borderBottom={isSelected ? `1px solid ${activeColor}` : "1px solid transparent"}
                            onClick={() => handleTabChange(tab.value)}
                        >
                            {tab.label}
                        </Button>
                    );
                })}
            </Flex>

            <Box p={contentPadding}>
                {tabs.find(tab => tab.value === selectedTab)?.content}
            </Box>
        </>
    );
};

export default GemBoardCustomTabs;
