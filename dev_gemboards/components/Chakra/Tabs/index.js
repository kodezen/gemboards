import React, { useState } from 'react';
import { Box, Flex, Icon, Tabs, Text } from "@chakra-ui/react";

const ZBTabs = ({
    variant = "unstyled",
    size = "md",
    defaultValue = "",
    tabs = [],
    externalItem,
    localStorageKey = "",
    onValueChange = () => { },
    padding,
}) => {
    // if you want to use localStorage then add need to add different referrence name for different tabs
    const getInitialTab = () => {
        if (localStorageKey) {
            const saved = localStorage.getItem(localStorageKey);
            if (saved) return saved;
            localStorage.setItem(localStorageKey, defaultValue);
        }
        return defaultValue;
    };
    const [currentTab, setCurrentTab] = useState(getInitialTab ?? defaultValue);

    const handleTabChange = (value) => {
        let actualValue = value;
        if (typeof value === 'object' && value !== null) {
            actualValue = value.value || value.target?.value || value;
        }

        setCurrentTab(actualValue);

        if (localStorageKey) {
            localStorage.setItem(localStorageKey, actualValue);
        }
    };

    return (
        <Tabs.Root
            size={size}
            variant={variant}
            value={currentTab}
            onValueChange={(value) => {
                handleTabChange(value);
                onValueChange(value);
            }}
            defaultValue={defaultValue}
        >
            {externalItem ? (
                <Flex justifyContent="space-between" alignItems="center" borderBottom="1px solid var(--gemboards-border-color)" position="relative" padding="0 16px 0 0" bg="#fff">
                    <Tabs.List borderBottomWidth="0">
                        {tabs.map((tab) => (
                            <Tabs.Trigger
                                key={tab.value}
                                value={tab.value}
                                fontSize="14px"
                                fontWeight="400"
                                color="var(--gemboards-font-color)"
                                _selected={{
                                    borderBottom: "2px solid var(--gemboards-primary-color)",
                                    color: "var(--gemboards-primary-color)",
                                    fontWeight: "500",
                                }}
                            >
                                {tab?.icon && (typeof tab?.icon === 'object' ? (
                                    <Box boxSize="14px">{tab?.icon}</Box>
                                ) : (
                                    <Icon as={tab?.icon} boxSize="14px"></Icon>
                                ))}
                                <Text fontSize="14px" fontWeight="500" lineHeight="20px">{tab?.label}</Text>
                            </Tabs.Trigger>
                        ))}
                    </Tabs.List>

                    <Tabs.List borderBottomWidth="0">
                        {externalItem}
                    </Tabs.List>
                </Flex>
            ) : (
                <Flex borderBottom="1px solid var(--gemboards-border-color)" bg="#fff">
                    <Tabs.List padding={padding}>
                        {tabs.map((tab) => (
                            <Tabs.Trigger
                                key={tab.value}
                                value={tab.value}
                                fontSize="14px"
                                fontWeight="400"
                                color="var(--gemboards-font-color)"
                                _selected={{
                                    borderBottom: "2px solid var(--gemboards-primary-color)",
                                    color: "var(--gemboards-primary-color)",
                                }}
                            >
                                {tab?.icon && (typeof tab?.icon === 'object' ? (
                                    <Box boxSize="14px">{tab?.icon}</Box>
                                ) : (
                                    <Icon as={tab?.icon} boxSize="14px"></Icon>
                                ))}
                                <Text fontSize="14px" fontWeight="500" lineHeight="20px">{tab?.label}</Text>
                            </Tabs.Trigger>
                        ))}
                    </Tabs.List>
                </Flex>
            )}

            {tabs.map((tab) => (
                tab.value === currentTab && (
                    <Tabs.Content key={tab.value} value={tab.value} padding={padding}>
                        {tab.content}
                    </Tabs.Content>
                )
            ))}
        </Tabs.Root>
    );
};

export default ZBTabs;