import React from 'react';
import { Box, Flex, Tabs } from "@chakra-ui/react"
import { LuFolder, LuSquareCheck, LuUser } from "react-icons/lu"

const ZBTabs = ({
    variant = "line",
    size = "md",
    defaultValue = "0",
    tabs = [],
    externalItem,
}) => {
    return (
        <Tabs.Root size={size} variant={variant} defaultValue={defaultValue}>
            <Flex justifyContent="space-between" alignItems="center" borderBottomWidth="1px">
                <Tabs.List borderBottomWidth="0">
                    {tabs.map((tab) => (
                        <Tabs.Trigger key={tab.value} value={tab.value}>
                            {tab?.icon}
                            {tab?.label}
                        </Tabs.Trigger>
                    ))}
                </Tabs.List>

                <Tabs.List borderBottomWidth="0">
                    {externalItem}
                </Tabs.List>
            </Flex>

            {tabs.map((tab) => (
                <Tabs.Content key={tab.value} value={tab.value}>
                    {tab.content}
                </Tabs.Content>
            ))}
        </Tabs.Root>
    );
};

export default ZBTabs;
