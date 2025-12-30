import { __ } from '@wordpress/i18n';
import Tab from '@GemBoardsComponents/Tab';
import CompletedTab from '@GemBoardsComponents/MyTasksTab/CompletedTab';
import OthersTab from '@GemBoardsComponents/MyTasksTab/OthersTab';
import OverDueTab from '@GemBoardsComponents/MyTasksTab/OverDueTab';
import UpcomingTab from '@GemBoardsComponents/MyTasksTab/UpcomingTab';
import { getDashboardTasks } from '@GemBoardsRedux/slices/tasksSlice/tasksSlice';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import './styles.scss'

const MyTasksTab = () => {
    const tasks = useSelector((state) => state.tasks);
    const [tabValue, setTabValue] = useState('upcoming');
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getDashboardTasks());
    }, []);

    const tabs = [
        {
            label: __('Upcoming', 'gemboards'),
            value: 'upcoming',
            content: <UpcomingTab tasks={tasks?.data?.upcoming} />
        },
        {
            label: __("Over Due", 'gemboards'),
            value: 'over_due',
            content: <OverDueTab tasks={tasks?.data?.overdue} />
        },
        {
            label: __('Completed', 'gemboards'),
            value: 'completed',
            content: <CompletedTab tasks={tasks?.data?.completed} />
        },
        {
            label: __("Others", 'gemboards'),
            value: 'others',
            content: <OthersTab tasks={tasks?.data?.no_due_date} />
        }
    ];

    return (
        <Tab
            defaultValue="upcoming"
            tabValue={tabValue}
            tabs={tabs}
            onValueChange={(e) => setTabValue(e.value)}
            tabContentStyles={{ minH: "244px", p: "16px" }}
        />
    );
};

export default MyTasksTab;
