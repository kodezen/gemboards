import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Grid, GridItem, Input, InputGroup, Tabs, Text } from '@chakra-ui/react';
import { DownArrowIcon, GridIcon, MenuIcon, SearchIcon } from '../../../../../assets/StaticIcons';
import BoardCard from '@ZComponents/Card/BoardCard';
import TabContent from './TabContent';
import { useDispatch, useSelector } from 'react-redux';
import { createBoard, getAllBoards, updateBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { useNavigate } from 'react-router-dom';
import Loader from '@ZComponents/Loader';
import BoardDrawer from './BoardDrawer';
import { Formik } from 'formik';
import { getInitialValue, initialColumnData } from './helper';
import { createColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import Dropdown from '@ZComponents/Dropdown';
import Tab from '@ZComponents/Tab';

 const tabsData = [
    {
      value: "upcoming",
      label: __("Upcoming", "zenboards"),
      content: <div>Upcoming Tasks</div>,
    },
    {
      value: "overdue",
      label: __("Overdue", "zenboards"),
      content: <div>Overdue Tasks</div>,
    },
    {
      value: "completed",
      label: __("Completed", "zenboards"),
      content: <div>Completed Tasks</div>,
    },
    {
      value: "others",
      label: __("Others", "zenboards"),
      content: <div>Other Tasks</div>,
    },
  ];

const activeOptions = [
    { label: "Active", value: "Active" },
    { label: "Inactive", value: "inactive" },
];
const ascendingOptions = [
    { label: "Ascending", value: "Ascending" },
    { label: "Deascending", value: "deascending" },
];

const BoardPage = () => {
    const boards = useSelector((state) => state.boards);
    const [tabValue, setTabValue] = useState('upcoming');
    const [openDrawer, setOpenDrawer] = useState(false);
    const [dataFetchingStatus, setDataFetchingStatus] = useState(false);
    const [id, setId] = useState(null);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!boards.data || !boards.data.length ) {
            setDataFetchingStatus(true);
            dispatch(getAllBoards()).then(({ payload }) => {
                setDataFetchingStatus(false);
            })
        }
    }, [])

    const onSubmit = async (values, { setSubmitting, resetForm }) => {
        setSubmitting(true);
        delete values.description; // Remove description for test purpose

        try {
            if (!values.id) {
                const { payload } = await dispatch(createBoard(values));

                if (payload?.id) {
                    const columnData = initialColumnData();
                    await Promise.all(
                        columnData.map((column) =>
                            dispatch(createColumn({ ...column, board_id: payload.id }))
                        )
                    );
                }
            } else {
                await dispatch(updateBoard(values));
            }
        } finally {
            resetForm();
            setOpenDrawer(false);
            setSubmitting(false);
        }
    };


    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            margin="0px auto auto auto"
            gap="40px"
            maxW="1072px"
        >

            <Formik
                enableReinitialize={true}
                initialValues={getInitialValue(id, boards.data)}
                onSubmit={onSubmit}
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

                            <BoardDrawer
                                openDrawer={openDrawer}
                                setOpenDrawer={setOpenDrawer}
                            />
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
                                placeholder='Select'
                                options={activeOptions}
                                isMulti={false}
                            />
                            <Dropdown
                                placeholder='Select'
                                options={ascendingOptions}
                                isMulti={false}
                            />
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
                    <Grid
                        templateColumns={{
                            base: "repeat(1, 1fr)", 
                            sm: "repeat(2, 1fr)",    
                            md: "repeat(2, 1fr)",    
                            lg: "repeat(2, 1fr)",     
                            xl: "repeat(3, 1fr)" 
                        }}
                        gap="16px"
                        padding="16px"
                        borderRadius="6px"
                        bg="#FFF"
                        boxShadow="var(--zenboards-box-shadow)"
                        w="100%"
                    >

                        {dataFetchingStatus ? (
                            <Loader />
                        ) : boards.data.map(item => (
                            <GridItem colSpan={1}>
                                <BoardCard
                                    key={item.id}
                                    setId={setId}
                                    setOpenDrawer={setOpenDrawer}
                                    id={item.id}
                                    title={item.title}
                                    status={item.board_status}
                                    tag={item.board_type}
                                    onClick={() => {
                                        navigate(`/boards/${item.id}`)
                                    }}
                                />
                            </GridItem>
                        ))}

                    </Grid>
                </Box>
            </Formik >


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
                    {/* <Tabs.Root value={tabValue} onValueChange={(e) => setTabValue(e.value)} defaultValue="upcoming">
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
                    </Tabs.Root> */}

                    <Tab
                    tabs={tabsData}
                    defaultValue="upcoming"
                    tabValue={tabValue}
                    onValueChange={(e) => setTabValue(e.value)}
                    />

                </Box>
            </Box>
        </Box >
    );
};

export default BoardPage;