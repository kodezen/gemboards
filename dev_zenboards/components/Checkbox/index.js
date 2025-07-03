
import { Switch } from '@chakra-ui/react';
const Checkbox = ({
    label = '',
    isChecked,
    onChange,
    colorPalette = 'blue',
    ...props
}) => {
    return (
        <Switch.Root
            width="100%"
            display="flex"
            alignItems="flex-start"
            justifyContent="space-between"
            checked={isChecked}
            onCheckedChange={onChange}
            colorPalette={colorPalette}
            {...props}
        >
            <Switch.HiddenInput />
            <Switch.Label>{label}</Switch.Label>
            <Switch.Control />
        </Switch.Root>
    );
};
export default Checkbox;