# ZbDrawer Component Props

## Required Props

1. **isOpen** (`boolean`)  
   - **Description**: Controls whether the drawer is open or closed.  
   - **Example**:  
     ```jsx
     isOpen={true}
     ```

2. **onClose** (`function`)  
   - **Description**: Function to close the drawer. It receives an object from the Drawer's open state.  
   - **Example**:  
     ```jsx
     onClose={(open) => setIsOpen(open)}
     ```

3. **title** (`string`)  
   - **Description**: Title text shown in the drawer header.  
   - **Default**: `"Drawer Title"`  
   - **Example**:  
     ```jsx
     title="Edit Profile"
     ```

## Optional Props

1. **children** (`ReactNode`)  
   - **Description**: Main content of the drawer placed inside the Drawer.Body.  
   - **Example**:  
     ```jsx
     <ZbDrawer>
       <div>Your content here</div>
     </ZbDrawer>
     ```

2. **size** (`string`)  
   - **Description**: Width size of the drawer. Options include `"xs"`, `"sm"`, `"md"`, `"lg"`, etc.  
   - **Default**: `"xs"`  
   - **Example**:  
     ```jsx
     size="md"
     ```

3. **placement** (`string`)  
   - **Description**: Position of the drawer. Common values are `"start"`, `"end"`, `"top"`, or `"bottom"`.  
   - **Default**: `"end"`  
   - **Example**:  
     ```jsx
     placement="start"
     ```

4. **showCloseButton** (`boolean`)  
   - **Description**: Toggles the visibility of the close (X) button at the top-right corner.  
   - **Default**: `true`  
   - **Example**:  
     ```jsx
     showCloseButton={false}
     ```

5. **initialFocusEl** (`HTMLElement` or `null`)  
   - **Description**: A DOM element to focus on when the drawer opens.  
   - **Default**: `null`  
   - **Example**:  
     ```jsx
     initialFocusEl={() => emailRef.current}
     ```

6. **footerButtons** (`ReactNode` or `null`)  
   - **Description**: Custom footer buttons shown at the bottom of the drawer.  
   - **Default**: `null`  
   - **Example**:  
     ```jsx
     footerButtons={
       <>
         <Button>Cancel</Button>
         <Button>Submit</Button>
       </>
     }
     ```

## Structure Notes
- Required props are clearly marked and separated from optional ones
- Default values are highlighted for optional props
- Code examples are properly formatted with syntax highlighting
- Consistent markdown formatting throughout