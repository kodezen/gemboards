import React from "react";
import {
  Button,
  Popover,
  Portal,
  Select,
  createListCollection,
} from "@chakra-ui/react";

const Dropdown = ({
  label = "",
  placeholder = "Select...",
  options = [],
  value,
  onChange,
  showClear = true,
  size = "sm",
  width = "240px",
  isMulti = false,
  disabled = false,
  popover = false,
  popoverSize = "xs",
  popoverPlacement = "bottom",
  popoverTriggerLabel = "Open Dropdown",
  ...rest
}) => {
  const collection = createListCollection({ items: options });

  const selectElement = (
    <Select.Root
      collection={collection}
      size={size}
      width={width}
      multiple={isMulti}
      disabled={disabled}
      value={value}
      onValueChange={onChange}
      {...rest}
    >
      <Select.HiddenSelect />
      {label && <Select.Label>{label}</Select.Label>}

      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder={placeholder} />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
          {showClear && <Select.ClearTrigger />}
        </Select.IndicatorGroup>
      </Select.Control>

      <Select.Positioner>
        <Select.Content>
          {collection.items.map((item) => (
            <Select.Item item={item} key={item.value}>
              {item.label}
              <Select.ItemIndicator />
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  );

  if (!popover) {
    return selectElement;
  }
  return (
    <Popover.Root size={popoverSize} placement={popoverPlacement}>
      <Popover.Trigger asChild>
        <Button variant="outline" size={size}>
          {popoverTriggerLabel}
        </Button>
      </Popover.Trigger>

      <Portal>
        <Popover.Positioner>
          <Popover.Content minWidth={width}>
            {label && <Popover.Header>{label}</Popover.Header>}
            <Popover.Body>{selectElement}</Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};

export default Dropdown;