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

    if (localStorageKey) {
      localStorage.setItem(localStorageKey, actualValue);
    }
  };

  return (
    <Tabs.Root
      size={size}
      variant={variant}
      value={currentTab}
      onValueChange={handleTabChange}
      colorPalette="blue"
    >
      <Flex
        justifyContent="space-between"
        alignItems="center"
        borderBottomWidth="1px"
        {...headerStyles}
      >
        <Tabs.List borderBottomWidth="0" display="flex" gap="16px" px="16px">
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.value}
              value={tab.value}
              fontWeight="500"
              fontSize="14px"
              px="6px"
              py="8px"
              borderBottom="2px solid transparent"
              color="gray.600"
              _hover={tabHoverStyle}
              _selected={tabSelectedStyle}
              transition="all 0.2s ease"
              display="flex"
              alignItems="center"
              gap="6px"
            >
              {tab?.icon}
              {tab?.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.List borderBottomWidth="0">{externalItem}</Tabs.List>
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
