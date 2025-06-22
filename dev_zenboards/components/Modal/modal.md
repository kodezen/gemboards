# Modal Component Props

## Required Props

1. **isOpen** (`boolean`)  
   - **Description**: Controls whether the modal is open or closed.  
   - **Example**:  
     ```jsx
     isOpen={true}
     ```

2. **onClose** (`function`)  
   - **Description**: Callback function that gets called when the modal is requested to close.  
   - **Example**:  
     ```jsx
     onClose={(open) => setIsOpen(open)}
     ```

## Optional Props

3. **title** (`string`)  
   - **Description**: Text shown as the modal title.  
   - **Default**: `"Modal Title"`  
   - **Example**:  
     ```jsx
     title="Confirm Action"
     ```

4. **size** (`string`)  
   - **Description**: Controls the modal size (`xs`, `sm`, `md`, `lg`, `xl`, `full`).  
   - **Default**: `"xs"`  
   - **Example**:  
     ```jsx
     size="md"
     ```

5. **placement** (`string`)  
   - **Description**: Position of the modal on the screen (`center`, `top`, `bottom`, etc).  
   - **Default**: `"center"`  
   - **Example**:  
     ```jsx
     placement="top"
     ```

6. **scrollBehavior** (`string`)  
   - **Description**: Defines how scrolling should behave when modal content overflows.  
   - **Options**: `"inside"`, `"outside"`  
   - **Default**: `"outside"`  
   - **Example**:  
     ```jsx
     scrollBehavior="inside"
     ```

7. **motionPreset** (`string`)  
   - **Description**: Animation style for modal entrance/exit.  
   - **Default**: `"slide-in-bottom"`  
   - **Example**:  
     ```jsx
     motionPreset="slide-in-top"
     ```

8. **children** (`ReactNode`)  
   - **Description**: The content of the modal body.  
   - **Example**:  
     ```jsx
     <Modal ...>
       <p>This is the modal body</p>
     </Modal>
     ```

9. **closeOnInteractOutside** (`boolean`)  
   - **Description**: If true, clicking outside the modal will close it.  
   - **Default**: `true`  
   - **Example**:  
     ```jsx
     closeOnInteractOutside={false}
     ```

10. **footerButtons** (`ReactNode`)  
    - **Description**: React elements rendered in the footer (e.g. buttons).  
    - **Default**: `null`  
    - **Example**:  
      ```jsx
      footerButtons={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button colorScheme="blue">Save</Button>
        </>
      }
      ```

11. **initialFocusEl** (`Ref` or `HTMLElement`)  
    - **Description**: A DOM element to focus on when the modal opens.  
    - **Default**: `null`  
    - **Example**:  
      ```jsx
      initialFocusEl={() => emailRef.current}
      ```