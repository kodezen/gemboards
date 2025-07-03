
import { Switch } from '@chakra-ui/react';
import './styles.scss'
const Checkbox = ({
    label = '',
    isChecked,
    onChange,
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
            {...props}
        >
            <Switch.HiddenInput />
            <Switch.Label>{label}</Switch.Label>
            <Switch.Control />
        </Switch.Root>
    );
};
export default Checkbox;