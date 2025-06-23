import React from "react";
import { Box, Tabs } from "@chakra-ui/react";

import './styles.scss';

const Tab = ({
    tabs = [],
    defaultValue = "",
    tabValue,
    onValueChange = () => { },
}) => {

    return (
        <Box onClick={(e) => e.stopPropagation()}>
            <Tabs.Root
                defaultValue={defaultValue}
                value={tabValue}
                onValueChange={onValueChange}
            >
                <Tabs.List>
                    {tabs.map((tab) => (
                        <Tabs.Trigger
                            key={tab.value}
                            value={tab.value}
                            className={`zenboards-tab-trigger${tabValue === tab.value ? '--active' : ''}`}
                        >
                            {tab.label}
                        </Tabs.Trigger>
                    ))}
                </Tabs.List>

                {tabs.map((tab) => (
                    <Tabs.Content
                        key={tab.value}
                        value={tab.value}
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                        justifyContent="center"
                        minH="244px"
                        w="100%"
                        p="16px"
                        flexShrink={0}
                    >
                        {tab.content}
                    </Tabs.Content>
                ))}
            </Tabs.Root>
        </Box>
    );
};

export default Tab;
