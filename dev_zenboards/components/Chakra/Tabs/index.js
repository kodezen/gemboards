import React, { useState } from "react";
import { Flex, Tabs } from "@chakra-ui/react";

const ZBTabs = ({
  variant = "line",
  size = "md",
  defaultValue = "0",
  tabs = [],
  externalItem,
  localStorageKey = "",
  headerStyles = {},
  tabHoverStyle = {},
  tabSelectedStyle = {},
}) => {
  const getInitialTab = () => {
    if (localStorageKey) {
      const saved = localStorage.getItem(localStorageKey);
      if (saved) return saved;
      localStorage.setItem(localStorageKey, defaultValue);
    }
    return defaultValue;
  };

  const [currentTab, setCurrentTab] = useState(getInitialTab);

  const handleTabChange = (value) => {
    let actualValue = value;
    if (typeof value === "object" && value !== null) {
      actualValue = value.value || value.target?.value || value;
    }

    setCurrentTab(actualValue);
  }
    return (
      <Tabs.Root 
          size={size} 
          variant={variant} 
          value={currentTab} 
          onValueChange={handleTabChange}
          defaultValue={defaultValue}
      >
        <Flex justifyContent="space-between" alignItems="center" borderBottomWidth="1px">
          <Tabs.List borderBottomWidth="0">
              {tabs.map((tab) => (
                  <Tabs.Trigger key={tab.value} value={tab.value}>
                      {tab?.icon}
                      {tab?.label}
                  </Tabs.Trigger>
              ))}
          </Tabs.List>
        </Flex>

        {tabs.map(
          (tab) =>
            tab.value === currentTab && (
              <Tabs.Content key={tab.value} value={tab.value}>
                {tab.content}
              </Tabs.Content>
            )
        )}
      </Tabs.Root>
  );
};

export default ZBTabs;
