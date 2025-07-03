import { Switch, Checkbox } from "@chakra-ui/react";

const SwitchAndCheckBox = ({
  label = "",
  isChecked,
  onChange,
  colorPalette = "blue",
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
      colorPalette={colorPalette}
      {...props}
    >
      <ComponentHiddenInput />
      <ComponentLabel>{label}</ComponentLabel>
      <ComponentControl />
    </ComponentRoot>
  );
};

export default SwitchAndCheckBox;