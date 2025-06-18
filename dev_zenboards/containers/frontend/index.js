import React, { useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Text, } from '@chakra-ui/react';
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
            <Box width="260px" borderRight="1px solid #E2E8F0" bg="white">
                <Button variant="outline" onClick={() => setOpenModal(true)}>
                    Open Modal
                </Button>
                <Button variant="outline" onClick={() => setOpenDrawer(true)}>
                    Open Drawer
                </Button>
                <ZbSidebar />
            </Box>
            <Box flex="1" p={6} bg="gray.50" overflowY="auto">
                <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>{__('Welcome to the Board Page', 'zenboards')}</h1>
                <Routes>
                    <Route path="/board-page" element={<TaskPage />} />
                </Routes>
            </Box>
            
            <Modal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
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
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nunc sapien, egestas in orci varius, aliquet tincidunt neque. Proin vel imperdiet purus. Nulla felis nulla, vulputate vel enim in, rutrum bibendum libero. Vivamus tincidunt libero urna, ut ultricies arcu condimentum sit amet. Sed lacinia ac erat in efficitur. Vivamus lacus lectus, ultrices vel felis et, consequat tincidunt magna. Quisque non arcu sed sem facilisis auctor. Sed nec magna sed purus vestibulum viverra quis ac lorem. Maecenas tempor dolor ac aliquet lacinia. Nam ultrices sed nibh in hendrerit. Fusce hendrerit auctor tellus eu efficitur. Praesent gravida turpis nec odio pellentesque, vitae consectetur est molestie. Aliquam erat volutpat. Aenean nec quam molestie nunc sodales aliquam.
            </Modal>

            <ZbDrawer
                isOpen={openDrawer}
                onClose={() => setOpenDrawer(false)}
                closeOnInteractOutside={true}
                title="Manage Your Settings"
                size="sm"
                placement="end"
                showCloseButton={true}
                initialFocusEl={initialFocusRef.current}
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
                <Text>
                    This is the main content area inside the drawer. You can place forms, information,
                    or any other interactive elements here.
                </Text>
                <Input ref={initialFocusRef} placeholder="Focus First" />
            </ZbDrawer>
        </Flex>
    );
};

export default Frontend;