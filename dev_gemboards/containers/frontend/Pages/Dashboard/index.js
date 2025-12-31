import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Text } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllBoards } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';
import { LuSquareKanban } from "react-icons/lu";
import ZBTabs from '@GemBoardsComponents/Chakra/Tabs';
import Overview from './Overview';
import Project from './Projects';
import { LuChartColumnBig } from "react-icons/lu";
import { current_user_id } from '@GemBoardsUtils/helper';

const Dashboard = () => {
    const boards = useSelector(state => state.boards);
    const dispatch = useDispatch();

    const [dataFetching, setDataFetching] = useState(false);

    useEffect(() => {
        if (!boards.data || (boards.data && boards.data.length <= 1)) {
            if (!Number(current_user_id)) return;
            setDataFetching(true);
            dispatch(getAllBoards()).finally(() => setDataFetching(false));
        }
    }, []);

    const tabs = [
        {
            value: "overview",
            label: "Overview",
            icon: LuChartColumnBig,
            content: <>
                <Overview />
            </>
        },
        {
            value: "projects",
            label: "Projects",
            icon: LuSquareKanban,
            content: <>
                <Project />
            </>
        },
    ]

    return (
        <>
            <Text padding="14px 20px" fontSize='14px' fontWeight='500' color='#454F59' lineHeight='20px' borderBottom='1px solid var(--gemboards-border-color)'>{__('Dashboard', 'gemboards')}</Text>

            <ZBTabs
                headerStyles={{ height: "48px" }}
                tabs={tabs}
                defaultValue="overview"
                tabSelectedStyle={{ color: "var(--gemboards-primary-color)" }}
                tabHoverStyle={{ color: "var(--gemboards-primary-color)" }}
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
                //             {__('Filter', 'gemboards')}
                //         </Button>
                //     </>
                // }
            />
        </>
    );
};

export default Dashboard;
