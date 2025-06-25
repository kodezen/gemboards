# Dropdown Component Props

## Basic Props

1. **label** (`string`)  
   - **Description**: Text label above the dropdown.  
   - **Example**:  
     ```jsx
     <Dropdown label="Select Language" />
     ```

2. **placeholder** (`string`)  
   - **Description**: Placeholder text shown before selection.  
   - **Example**:  
     ```jsx
     <Dropdown placeholder="Choose an option" />
     ```

3. **options** (`array` of `{ label, value }`)  
   - **Description**: Options to select from.  
   - **Example**:  
     ```jsx
     <Dropdown options={[{ label: "React", value: "react" }]} />
     ```

4. **showClear** (`boolean`)  
   - **Description**: Shows a clear/reset button inside the dropdown.  
   - **Example**:  
     ```jsx
     <Dropdown showClear={true} />
     ```

## Styling & Layout

5. **size** (`string`)  
   - **Description**: Dropdown size (`"sm"`, `"md"`, etc.).  
   - **Example**:  
     ```jsx
     <Dropdown size="md" />
     ```

6. **width** (`string`)  
   - **Description**: Width of the dropdown (e.g. `"300px"`).  
   - **Example**:  
     ```jsx
     <Dropdown width="300px" />
     ```

## Functionality

7. **isMulti** (`boolean`)  
   - **Description**: Enables multi-select mode.  
   - **Example**:  
     ```jsx
     <Dropdown isMulti={true} />
     ```

8. **disabled** (`boolean`)  
   - **Description**: Disables the dropdown.  
   - **Example**:  
     ```jsx
     <Dropdown disabled={true} />
     ```

## Popover Configuration

9. **popover** (`boolean`)  
   - **Description**: Renders dropdown inside a Popover.  
   - **Example**:  
     ```jsx
     <Dropdown popover={true} />
     ```

10. **popoverSize** (`string`)  
    - **Description**: Size of the Popover container.  
    - **Example**:  
      ```jsx
      <Dropdown popover={true} popoverSize="sm" />
      ```

11. **popoverPlacement** (`string`)  
    - **Description**: Placement of the Popover (`"bottom"`, `"top"`, etc.).  
    - **Example**:  
      ```jsx
      <Dropdown popover={true} popoverPlacement="top" />
      ```

12. **popoverTriggerLabel** (`string`)  
    - **Description**: Button text to open the popover dropdown.  
    - **Example**:  
      ```jsx
      <Dropdown popover={true} popoverTriggerLabel="Choose" />
      ```

## Value Handling

13. **value** (`string` | `array`)  
    - **Description**: Selected value(s). Use string for single and array for multi-select.  
    - **Examples**:  
      ```jsx
      <Dropdown value="react" />
      ```
      ```jsx
      <Dropdown isMulti value={["react", "vue"]} />
      ```

14. **onChange** (`function`)  
    - **Description**: Callback triggered when the value changes.  
    - **Example**:  
      ```jsx
      <Dropdown onChange={(val) => console.log("Selected:", val)} />
      ```