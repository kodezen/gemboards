import React, { useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Text, } from '@chakra-ui/react';
import { Routes, Route } from 'react-router-dom';
import ZbSidebar from '@ZComponents/Sidebar';
import TaskPage from './pages/TaskPage';
import Modal from '@ZComponents/Modal/Modal';
import ZbDrawer from '@ZComponents/Drawer';


const Frontend = () => {

    const [openModal, setOpenModal] = useState(false);
    const [openDrawer, setOpenDrawer] = useState(false);
    const initialFocusRef = useRef();


    const handleSave = () => {
        console.log("Saved!");
        setOpenModal(false);
    };

    const handleCloseModal = () => {
        console.log("Cancelled.");
        setOpenModal(false);
    };
    const handleCloseDrawer = () => {
        console.log("Cancelled.");
        setOpenDrawer(false);
    };


    return (
        <Flex height="100vh" overflow="hidden">

            <Button variant="outline" onClick={() => setOpenModal(true)}>
                Open Modal
            </Button>
            <Button variant="outline" onClick={() => setOpenDrawer(true)}>
                Open Drawer
            </Button>

            <Modal
                open={openModal}
                onOpenChange={(e) => setOpenModal(e.open)}
                title="Custom Title"
                onSave={handleSave}
                onCancel={handleCloseModal}
                footerButtons={
                    <>
                        <Button variant="outline" onClick={() => setOpenModal(false)}>
                            Cancel
                        </Button>
                        <Button colorScheme="blue" onClick={() => alert("Action Confirmed")}>
                            Save
                        </Button>
                    </>
                }
            >
                However, it seems you're using Chakra UI with a non-standard Drawer API — probably Chakra UI's recipe system or custom components built on top of Radix or a similar system.
                Here’s a checklist to ensure everything works and a few suggestions for improvement
            </Modal>



            <ZbDrawer
                isOpen={openDrawer}
                onClose={() => setOpenDrawer(false)}
                closeOnInteractOutside={true}
                title="Manage Your Settings"
                size="sm"
                placement="end"
                showCloseButton={true}
                initialFocusEl={initialFocusRef}
                footerButtons={
                    <>
                        <Button variant="outline" onClick={() => setOpenDrawer(false)}>
                            Cancel
                        </Button>
                        <Button colorScheme="blue" onClick={() => alert("Action Confirmed")}>
                            Confirm
                        </Button>
                    </>
                }
            >
                <Text ref={initialFocusRef}>
                    This is the main content area inside the drawer. You can place forms, information,
                    or any other interactive elements here.
                </Text>
            </ZbDrawer>




        </Flex>
    );
};

export default Frontend;