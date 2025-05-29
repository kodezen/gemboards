import { Button } from '@chakra-ui/react';
import ZbDrawer from '@ZComponents/Drawer';
import React, { useState } from 'react';


const Frontend = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div>
            <Button  onClick={() => setIsOpen(true)} variant="outline" size="sm">
                Open Drawer
            </Button>

            <ZbDrawer
                isOpen={isOpen}
                onClose={(open) => setIsOpen(open)}
                title="My Reusable Drawer"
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
                <p>Here is My reusable components function </p>
            </ZbDrawer>
        </div>
    );
};

export default Frontend;