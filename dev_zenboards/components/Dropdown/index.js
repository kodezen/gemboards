"use client";

import {
  Select,
  createListCollection,
  Portal,
} from "@chakra-ui/react";
import React from "react";

const Dropdown = ({
  label = "",
  placeholder = "",
  options = [],
  showClear = true,
  size = "sm",
  width = "120px",
  isMulti=true,
  ...rest
}) => {
  const collections = createListCollection({ items: options });


  return (
    <Select.Root
      collection={collections}
      size={size}
      width={width}
      multiple={isMulti}
      {...rest}
    >
      <Select.HiddenSelect />
      <Select.Label>{label}</Select.Label>

      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder={placeholder} />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
          {showClear && <Select.ClearTrigger />}
        </Select.IndicatorGroup>
      </Select.Control>

      <Portal>
        <Select.Positioner>
          <Select.Content>
            {collections.items.map((collection) => (
              <Select.Item item={collection} key={collection.value} >
                {collection.label}
                <Select.ItemIndicator />
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  );
};

export default Dropdown;
