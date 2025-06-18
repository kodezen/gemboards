import { createListCollection, Select } from '@chakra-ui/react';
import React from 'react';

const Dropdown = ({
    label = "",
    placeholder = "Choose...",
    options = [],
    onChange,
    value,
    showClear = true,
    ...rest
}) => {

    const { items } = createListCollection({ items: options });
    console.log({items});
    return (
        <Select.Root value={value} onValueChange={onChange} {...rest}>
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
                    {items.map((item) => (
                        <Select.Item item={item} key={item.value}>
                            {item.label}
                            <Select.ItemIndicator />
                        </Select.Item>
                    ))}
                </Select.Content>
            </Select.Positioner>
        </Select.Root>
    );
};

export default Dropdown;