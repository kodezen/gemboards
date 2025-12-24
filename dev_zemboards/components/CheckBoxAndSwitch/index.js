import { Switch, Checkbox } from "@chakra-ui/react";
import './styles.scss';

const CheckBoxAndSwitch = ({
  label = "",
  isChecked,
  onChange,
  isCheckbox = false,
  ...props
}) => {
  const ComponentRoot = isCheckbox ? Checkbox.Root : Switch.Root;
  const ComponentHiddenInput = isCheckbox ? Checkbox.HiddenInput : Switch.HiddenInput;
  const ComponentControl = isCheckbox ? Checkbox.Control : Switch.Control;
  const ComponentLabel = isCheckbox ? Checkbox.Label : Switch.Label;

  return (
    <ComponentRoot
      width="100%"
      display="flex"
      alignItems="flex-start"
      justifyContent="space-between"
      checked={isChecked}
      onCheckedChange={onChange}
      {...props}
    >
      <ComponentHiddenInput />
      <ComponentLabel>{label}</ComponentLabel>
      <ComponentControl
        className="gemboards-checkbox-switch__control"
      />
    </ComponentRoot>
  );
};

export default CheckBoxAndSwitch;