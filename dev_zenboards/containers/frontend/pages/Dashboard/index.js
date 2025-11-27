import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
    Button, useRecipe, Text, Icon
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { initialColumnData } from './helper';
import {
    createBoard,
    getAllBoards,
    openBoardDrawer,
    updateBoard
} from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { createColumn } from '@ZBRedux/slices/BoardSlice/columns/columns';
import { IoFilter } from "react-icons/io5";
import { LuSquareKanban } from "react-icons/lu";
import ZBTabs from '@ZBComponents/Chakra/Tabs';
import Overview from './Overview';
import Project from './Projects';
import { LuChartColumnBig } from "react-icons/lu";
import MarketingTag from '@ZBComponents/MarketingTag';
import { current_user_id } from '@ZBUtils/helper';
import Tag2 from '@ZBComponents/MarketingTag/Tag2';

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
            if(current_user_id === "0" || !current_user_id) return;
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
            value: "overview",
            label: "Overview",
            icon: <LuChartColumnBig/>,
            content: <>
                <Overview />
            </>
        },
        {
            value: "projects",
            label: "Projects",
            icon: <LuSquareKanban/>,
            content: <>
                <Project />
            </>
        },
    ]

    return (
        <>
            <Text padding="14px 20px" fontSize='14px' fontWeight='500' color='#454F59' lineHeight='20px' borderBottom='1px solid var(--zenboards-border-color)'>{__('Dashboard', 'zenboards')}</Text>

            <ZBTabs
                headerStyles={{ height: "48px" }}
                tabs={tabs}
                defaultValue="overview"
                tabSelectedStyle={{ color: "var(--zenboards-primary-color)" }}
                tabHoverStyle={{ color: "var(--zenboards-primary-color)" }}
                // externalItem={
                //     <>
                //         <Button
                //             variant="outline"
                //             fontSize="12px"
                //             fontWeight="500"
                //             lineHeight="16px"
                //             height="32px"
                //             marginTop="4px"
                //             padding="4px 8px"
                //             size="xs"
                //         // onClick={() => setIsOpenTaskDrawer(true)}
                //         >
                //             <Icon as={IoFilter} boxSize="16px" />
                //             {__('Filter', 'zenboards')}
                //         </Button>
                //     </>
                // }
            />
        </>
    );
};

export default Dashboard;
