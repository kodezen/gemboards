import React from "react";
import {
    Tabs,
    TabList,
    TabPanels,
    Tab  as ChakraTab,
    TabPanel,
} from "@chakra-ui/react";

const Tab = ({
    tabs,
    defaultIndex = 0,
    tabValue,
    onValueChange = () => { },
    defaultValue= '',
}) => {
    return (
        <Tabs
            defaultIndex={defaultIndex}
            isFitted
            variant="enclosed"
            defaultValue={defaultValue}
            value={tabValue}
            onValueChange={onValueChange}
        >
            <TabList>
                {tabs.map((tab) => (
                    <ChakraTab
                        key={tab.value}
                        className={`zenboards-tab-trigger${tabValue === tab.value ? '--active' : ''}`}
                    >
                        {tab.label}
                    </ChakraTab>
                ))}
            </TabList>

            <TabPanels>
                {tabs.map((tab) => (
                    <TabPanel
                        key={tab.value}
                    >
                        {tab.content}
                    </TabPanel>
                ))}
            </TabPanels>
        </Tabs>
    );
};

export default Tab;
