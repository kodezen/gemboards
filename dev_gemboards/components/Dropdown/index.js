import React from "react";
import { __, sprintf } from '@wordpress/i18n';
import {
  Button,
  PopoverBody,
  PopoverContent,
  PopoverHeader,
  PopoverPositioner,
  PopoverRoot,
  PopoverTrigger,
  Portal,
  SelectClearTrigger,
  SelectContent,
  SelectControl,
  SelectHiddenSelect,
  SelectIndicator,
  SelectIndicatorGroup,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectPositioner,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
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

  const collection = React.useMemo(() => createListCollection({
    items: options.map(opt => ({
      ...opt,
      value: String(opt.value),
    })),
  }), [options]);

  React.useEffect(() => {
    if (_defaultValue && name && !values?.[name]) {
      setFieldValue(name, _defaultValue);
    }
  }, [_defaultValue]);

  const handleChange = (param) => {
    if (!isMulti) {
      setFieldValue(name, param.value[0]);
      onChange(param.value[0]);
    } else {
      setFieldValue(name, param.value);
      onChange(param.value);
    }
  };

  const default_value = isMulti
    ? _defaultValue?.map?.(String) || []
    : _defaultValue !== undefined && _defaultValue !== null
      ? [String(_defaultValue)]
      : undefined;

  const isCollectionReady = default_value && collection.items.some(item => default_value?.includes(item.value));

  if (!isCollectionReady && default_value && default_value.length > 0) return null;

  const selectElement = (
    <SelectRoot
      collection={collection}
      size={size}
      width={width}
      multiple={isMulti}
      disabled={disabled}
      bg="white"
      cursor="pointer"
      onValueChange={handleChange}
      defaultValue={default_value}
      required={isRequired}
      {...rest}
    >
      <SelectHiddenSelect />
      {label && <SelectLabel>{label}</SelectLabel>}

      <SelectControl>
        <SelectTrigger>
          <SelectValueText placeholder={placeholder} />
        </SelectTrigger>
        <SelectIndicatorGroup>
          <SelectIndicator />
          {showClear && <SelectClearTrigger />}
        </SelectIndicatorGroup>
      </SelectControl>

      <SelectPositioner>
        <SelectContent>
          {collection.items.map((item) => (
            <SelectItem
              item={item}
              key={item.value}
              color={item.isDanger ? "red.500" : "gray.800"}
              _hover={{
                bg: item.isDanger ? "red.100" : "gray.100"
              }}
            >
              {item.label}
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectContent>
      </SelectPositioner>
    </SelectRoot>
  );

  if (!popover) {
    return selectElement;
  }
  return (
    <PopoverRoot cursor="pointer" size={popoverSize} placement={popoverPlacement}>
      <PopoverTrigger asChild>
        <Button variant="outline" size={size}>
          {/* translators: %s: popoverTriggerLabel */}
          {sprintf(
            __('%s', 'gemboards'),
            popoverTriggerLabel,
          )}
        </Button>
      </PopoverTrigger>

      <Portal>
        <PopoverPositioner>
          <PopoverContent minWidth={width}>
            {label && (
              <PopoverHeader>
                {/* translators: %s: label */}
                {sprintf(
                  __('%s', 'gemboards'),
                  label,
                )}
              </PopoverHeader>
            )}
            <PopoverBody>{selectElement}</PopoverBody>
          </PopoverContent>
        </PopoverPositioner>
      </Portal>
    </PopoverRoot>
  );
};

export default Dropdown;