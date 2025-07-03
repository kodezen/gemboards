import React, { cloneElement } from "react";
import { __ } from '@wordpress/i18n';
import {
  Button,
  Popover,
  Portal,
  Select,
  createListCollection,
} from "@chakra-ui/react";
import { useFormikContext } from "formik";

const Dropdown = ({
  label = "",
  placeholder = "Select...",
  name = '',
  options = [],
  showClear = true,
  size = "sm",
  width = "120px",
  isMulti = false,
  disabled = false,
  popover = false,
  popoverSize = "xs",
  popoverPlacement = "bottom",
  popoverTriggerLabel = "Open Dropdown",
  _defaultValue,
  isRequired = false,
  onChange = () => { },
  ...rest
}) => {
  const { setFieldValue, values } = useFormikContext();
  const collection = createListCollection({ items: options });;

  // const handleChange = (param) => {
  //   if (!isMulti) setFieldValue(name, param.value[0]);
  //   else setFieldValue(name, param.value);
  // }

  const handleChange = (param) => {
  if (!isMulti) {
    setFieldValue(name, param.value[0]);
    onChange(param.value[0]); // Call parent's onChange
  } else {
    setFieldValue(name, param.value);
    onChange(param.value); // Call parent's onChange with multiple values
  }
};

  const selectElement = (
    <Select.Root
      collection={collection}
      size={size}
      width={width}
      multiple={isMulti}
      disabled={disabled}
      bg="white"
      cursor="pointer"
      onValueChange={handleChange}
      defaultValue={_defaultValue}
      required={isRequired}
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
    <Popover.Root cursor="pointer" size={popoverSize} placement={popoverPlacement}>
      <Popover.Trigger asChild>
        <Button variant="outline" size={size}>
          {__(popoverTriggerLabel, "zenboards")}
        </Button>
      </Popover.Trigger>

      <Portal>
        <Popover.Positioner>
          <Popover.Content minWidth={width}>
            {label && <Popover.Header>{__(label, "zenboards")}</Popover.Header>}
            <Popover.Body>{selectElement}</Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};

export default Dropdown;