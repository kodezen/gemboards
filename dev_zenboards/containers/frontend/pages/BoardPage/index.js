import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Input, InputGroup, Tabs, Text } from '@chakra-ui/react';
import { DownArrowIcon, GridIcon, MenuIcon, SearchIcon } from '../../../../../assets/StaticIcons';
import BoardCard from '@ZComponents/Card/BoardCard';
import TabContent from './TabContent';

import './styles.scss';
import ZbDrawer from '@ZComponents/Drawer';
import AddBoardDrawerInner from './AddBoardDrawerInner';
import { useDispatch, useSelector } from 'react-redux';
import { getAllBoards } from '@ZRedux/slices/BoardSlice/BoardSlice';
import Dropdown from '@ZComponents/Dropdown';


import './styles.scss';


const tabsData = [
    {
        value: "upcoming",
        label: __('Upcoming', 'zenboards'),
    },
    {
        value: "overdue",
        label: __('Overdue', 'zenboards'),
    },
    {
        value: "completed",
        label: __('Completed', 'zenboards'),
    },
    {
        value: "others",
        label: __('Others', 'zenboards'),
    }
]


const activeOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];



const BoardPage = () => {
    const boards = useSelector((state) => state.boards);
    const [tabValue, setTabValue] = useState('upcoming');
    const [openDrawer, setOpenDrawer] = useState(false);
    const [selected, setSelected] = useState("active");

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getAllBoards());
    }, [])

    console.log({ boards });

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            margin="174px auto auto auto"
            gap="40px"
            maxW="1072px"
        >
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                gap="24px"
                width="100%"
            >
                {/* Render recent boards here */}

                <Box
                    display="flex"
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    w="100%"
                >
                    <Text fontSize="24px" fontWeight="600">{__('Recently Opens', 'zenboards')}</Text>
                    <Box
                        display="flex"
                        flexDirection="row"
                        alignItems="center"
                        gap="12px"
                    >
                        <InputGroup flex="1" startElement={<SearchIcon />} >
                            <Input placeholder="Search board..." />
                        </InputGroup>

                        <Button
                            onClick={() => setOpenDrawer(true)}
                            bg="var(--zenboards-primary-color)"
                            variant="solid">
                            <Box
                                as="svg"
                                viewBox="0 0 24 24"
                                boxSize="32px"
                                fill="#ffffff"
                                xmlns="http://www.w3.org/2000/svg"
                                color="#ffffff"
                            >
                                <path d="M6 12H18" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M12 18V6" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            </Box>
                            {__('Add new board', 'zenboards')}
                        </Button>

                        <ZbDrawer
                            title="Add new board"
                            isOpen={openDrawer}
                            onClose={() => setOpenDrawer(false)}
                            footerButtons={
                                <>
                                    <Button
                                        variant="outline"
                                        onClick={() => setOpenDrawer(false)}>
                                        Cancel
                                    </Button>
                                    <Button
                                        bg="var(--zenboards-primary-color)"
                                        onClick={() => alert("Action Confirmed")}>
                                        Add Board
                                    </Button>
                                </>
                            }
                        >
                            <AddBoardDrawerInner />
                        </ZbDrawer>
                    </Box>

                </Box>
                <Box
                    display="flex"
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    w="100%"
                >
                    <Box
                        display="flex"
                        flexDirection="row"
                        alignItems="center"
                        gap="8px"

                    >
                        <Text
                            fontSize="16px"
                            fontWeight="400"
                            color="gray.800"
                        >{__('Filter by', 'zenboards')}</Text>
                        <Dropdown
                            placeholder="Select Options"
                            value={selected}
                            onChange={setSelected}
                            options={activeOptions}
                        />



                        {/* <Button bg="#FFF" variant="outline">
                            <Text
                                fontSize="14px"
                                fontWeight="400"
                                color="#738496"
                            >{__('Active', 'zenboards')}</Text>
                            <DownArrowIcon />
                        </Button> */}
                        <Button bg="#FFF" variant="outline">
                            <Text
                                fontSize="14px"
                                fontWeight="400"
                                color="#738496"
                            >{__('Ascending', 'zenboards')}</Text>
                            <DownArrowIcon />
                        </Button>
                    </Box>

                    <Box
                        display="flex"
                        flexDirection="row"
                        alignItems="center"
                        gap="8px"
                    >
                        <Button bg="#E0E4E8" variant="outline" borderRadius="4px">
                            <GridIcon />
                        </Button>
                        <Button bg="#FFF" variant="outline" borderRadius="4px">
                            <MenuIcon />
                        </Button>
                    </Box>
                </Box>
                <Box
                    display="flex"
                    flexDirection="row"
                    alignItems="center"
                    gap="16px"
                    padding="16px"
                    borderRadius="6px"
                    bg="#FFF"
                    boxShadow="var(--zenboards-box-shadow)"
                    w="100%"
                >
                    {boards.data.slice(0, 3).map(item => (
                        <BoardCard
                        // key={item.id}
                        // title={item.title}
                        // description={item.description}
                        // status={item.status}
                        />
                    ))}

                </Box>
            </Box>
            <Box
                display="flex"
                flexDirection="column"
                alignItems="start"
                gap="16px"
                width="100%"
            >
                {/* Render my tasks here */}
                <Text fontSize="24px" fontWeight="600">{__('My Tasks', 'zenboards')}</Text>

                <Box
                    display="flex"
                    flexDirection="column"
                    bg="#FFF"
                    boxShadow="var(--zenboards-box-shadow)"
                    borderRadius="6px"
                    width="100%"
                >
                    <Tabs.Root value={tabValue} onValueChange={(e) => setTabValue(e.value)} defaultValue="upcoming">
                        <Tabs.List>
                            {tabsData.map(tab => (
                                <Tabs.Trigger
                                    key={tab.value}
                                    value={tab.value}
                                    className={`zenboards-tab-trigger${tabValue === tab.value ? '--active' : ''}`}
                                >
                                    {tab.label}
                                </Tabs.Trigger>
                            ))}
                        </Tabs.List>

                        <TabContent tabValue={tabValue} />
                    </Tabs.Root>

                </Box>
            </Box>
        </Box>
    );
};

export default BoardPage;