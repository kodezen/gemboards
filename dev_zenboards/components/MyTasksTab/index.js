import { __ } from '@wordpress/i18n';
import Tab from '@ZBComponents/Tab';
import CompletedTab from '@ZBComponents/MyTasksTab/CompletedTab';
import OthersTab from '@ZBComponents/MyTasksTab/OthersTab';
import OverDueTab from '@ZBComponents/MyTasksTab/OverDueTab';
import UpcomingTab from '@ZBComponents/MyTasksTab/UpcomingTab';
import { getDashboardTasks } from '@ZBRedux/slices/tasksSlice/tasksSlice';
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
            label: __('Upcoming', 'zenboards'),
            value: 'upcoming',
            content: <UpcomingTab tasks={tasks?.data?.upcoming} />
        },
        {
            label: __("Over Due", 'zenboards'),
            value: 'over_due',
            content: <OverDueTab tasks={tasks?.data?.overdue} />
        },
        {
            label: __('Completed', 'zenboards'),
            value: 'completed',
            content: <CompletedTab tasks={tasks?.data?.completed} />
        },
        {
            label: __("Others", 'zenboards'),
            value: 'others',
            content: <OthersTab tasks={tasks?.data?.no_due_date} />
        }
    ];
    return (
        <div>
            <Tab
                defaultValue="upcoming"
                tabValue={tabValue}
                tabs={tabs}
                onValueChange={(e) => setTabValue(e.value)}
                tabContentStyles={{ minH: "244px", p: "16px" }}
            />
        </div>
    );
};
export default MyTasksTab;