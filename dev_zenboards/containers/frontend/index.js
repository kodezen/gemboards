import { Button, Input, Stack } from '@chakra-ui/react';
import ZbDrawer from '@ZComponents/Drawer';
import React, { useRef, useState } from 'react';


const Frontend = () => {
    const [isOpen, setIsOpen] = useState(false);
    const emailRef = useRef(null);

    return (
        <div>
            {/* Demo test */}
            <Button onClick={() => setIsOpen(true)} variant="outline" size="sm">
                Open Drawer
            </Button>

            <ZbDrawer
                isOpen={isOpen}
                onClose={(open) => setIsOpen(open)}
                title="My Reusable Drawer"
                placement='end'
                initialFocusEl={() => emailRef.current}
                footerButtons={
                    <>
                        <Button variant="outline" onClick={() => setIsOpen(false)}>
                            Cancel
                        </Button>
                        <Button colorScheme="blue" ml={3} onClick={() => alert("Submitted!")}>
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