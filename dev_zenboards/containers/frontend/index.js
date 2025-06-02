import { Button, Input, Stack, useRecipe } from '@chakra-ui/react';
import ZbDrawer from '@ZComponents/Drawer';
import React, { useRef, useState } from 'react';


const Frontend = () => {
    const [isOpen, setIsOpen] = useState(false);
    const emailRef = useRef(null);
    const recipe = useRecipe({ key: "defaultBorderStyle" });
    const defaultBorderStyles = recipe();

    return (
        <div>
            {/* Demo test */}
            <Button onClick={() => setIsOpen(true)} variant="outline" size="sm">
                Open Drawer
            </Button>

            <ZbDrawer
                isOpen={isOpen}
                onClose={(open) => setIsOpen(open)}
                title="Update Information"
                placement='end'
                initialFocusEl={() => emailRef.current}
                closeOnEsc={false}
                closeOnOverlayClick={false}
                footerButtons={
                    <>
                        <Button
                            w="1/2"
                            variant="outline"
                            css={defaultBorderStyles}
                            onClick={() => setIsOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            w="1/2"
                            colorPalette="blue"
                            borderRadius={defaultBorderStyles.borderRadius}
                            onClick={() => alert("Submitted!")}>
                            Submit
                        </Button>
                    </>
                }
            >
                <Stack spacing={4}>
                    <Input placeholder="Name" />
                    <Input ref={emailRef} placeholder="Email (will be focused)" />
                </Stack>
            </ZbDrawer>
        </div>
    );
};

export default Frontend;