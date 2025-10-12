import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box, Button, useRecipe, Flex
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';

import {
    getBoardsInitialValue,
    initialColumnData
} from './helper';
import {
    createBoard,
    getAllBoards,
    openBoardDrawer,
    updateBoard
} from '@ZRedux/slices/BoardSlice/BoardSlice';
import { createColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import MyTasksTabContiner from './MyTasksTabContiner';
import DashboardFormInner from './DashboardFormInner';
import { IoFilter } from "react-icons/io5";
import { LuSquareKanban } from "react-icons/lu";
import ZBTabs from '@ZComponents/Chakra/Tabs';
import Overview from './Overview';
import Project from './Projects';
import { LuChartColumnBig } from "react-icons/lu";

const Dashboard = () => {
    const boards = useSelector(state => state.boards);
    const dispatch = useDispatch();

    const [dataFetching, setDataFetching] = useState(false);
    const [id, setId] = useState(null);
    const [layout, setLayout] = useState('grid');
    const [isOpenCardId, setIsOpenCardId] = useState(null);
    const recipe = useRecipe({ key: 'defaultBorderStyle' });
    const defaultBorderStyles = recipe();

    useEffect(() => {
        if (!boards.data || (boards.data && boards.data.length <= 1)) {
            setDataFetching(true);
            dispatch(getAllBoards()).finally(() => setDataFetching(false));
        }
    }, []);

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        setSubmitting(true);
        delete values.description;

        try {
            if (!values.board_id) {
                const { payload } = await dispatch(createBoard(values));

                if (payload?.id) {
                    const columns = initialColumnData();
                    await Promise.all(columns.map(column =>
                        dispatch(createColumn({ ...column, board_id: payload.board_id }))
                    ));
                }
            } else {
                await dispatch(updateBoard(values));
            }
        } finally {
            resetForm();
            dispatch(openBoardDrawer(true));
            setSubmitting(false);
        }
    };

    const templateColumns = layout === 'flex' ? "repeat(1, 1fr)" : {
        base: "repeat(1, 1fr)", sm: "repeat(2, 1fr)", md: "repeat(2, 1fr)", lg: "repeat(2, 1fr)", xl: "repeat(3, 1fr)"
    };

    const tabs = [
        {
            value: "Overview",
            label: "Overview",
            icon: <LuChartColumnBig size={18} />,
            content: <>
                <Overview />
            </>
        },
        {
            value: "Projects",
            label: "Projects",
            icon: <LuSquareKanban size={18} />,
            content: <>
                <Project />
            </>
        },
    ]

    return (
        <Box
            // maxW="1072px" 
            p="16px"
        // mx="auto"
        // display="flex" 
        // flexDirection="column"
        // gap="40px"
        >
            {/* <Formik
                enableReinitialize
                initialValues={getBoardsInitialValue(id, boards.data)}
                onSubmit={handleSubmit}
            >
                <DashboardFormInner 
                    boards={boards}
                    layout={layout}
                    setLayout={setLayout}
                    templateColumns={templateColumns}
                    dataFetching={dataFetching}
                    defaultBorderStyles={defaultBorderStyles}
                    setId={setId}
                    isOpenCardId={isOpenCardId}
                    setIsOpenCardId={setIsOpenCardId}
                />
            </Formik> */}
            {/* <MyTasksTabContiner /> */}
            {/* <DashboardFormInner/> */}

            <Box>
                <Box fontSize='0.875rem' padding={2} fontWeight='500' color='var(--zenboards-gray-color)' borderBottom='1px solid var(--zenboards-border-color)'>{__('Dashboard', 'zenboards')}
                </Box>

                <ZBTabs
                    tabs={tabs}
                    defaultValue="Overview"
                    localStorageKey="zenboard-board-type-view"
                    externalItem={
                        <>
                            <Flex gap="8px">
                                <Button mb="4px" variant="outline"
                                // onClick={() => setIsOpenTaskDrawer(true)}
                                >
                                    <IoFilter />
                                    {__('Filter', 'zenboards')}
                                </Button>
                            </Flex>
                        </>
                    }
                />
            </Box>
        </Box>
    );
};

export default Dashboard;
