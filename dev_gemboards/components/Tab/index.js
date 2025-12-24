import React from "react";
import { Box, Tabs } from "@chakra-ui/react";

import './styles.scss';

const Tab = ({
    tabs = [],
    defaultValue = "",
    tabValue,
    tabContentStyles = {},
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
                            className={`gemboards-tab-trigger${tabValue === tab.value ? '--active' : ''}`}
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
                        w="100%"
                        flexShrink={0}
                        sx={tabContentStyles}
                    >
                        {tab.content}
                    </Tabs.Content>
                ))}
            </Tabs.Root>
        </Box>
    );
};

export default Tab;
