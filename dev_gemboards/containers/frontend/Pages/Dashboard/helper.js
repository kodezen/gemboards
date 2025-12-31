import { current_user_id } from "@GemBoardsUtils/helper";
import { __ } from '@wordpress/i18n';

export const getBoardsInitialValue = (id = null, data = null) => {
    if (id && data) {
        const item = data.find(item => parseInt(item.board_id) === parseInt(id));
        return item;
    }
    return {
        board_title: '',
        board_slug: '',
        board_type: '',
        description: '',
        owner_id: current_user_id,
        board_assignee: [],
        member_count: 0,
    };
}

export const initialColumnData = () => {
    return [
        {   
            id: `temp-${Date.now()}`,
            column_title: __('To Do', 'gemboards'),
            column_slug: 'to-do',
            sort_order: 1,
        },
        {
            id: `temp-${Date.now()}`,
            column_title: __('In Progress', 'gemboards'),
            column_slug: 'in-progress',
            sort_order: 2,
        },
        {   
            id: `temp-${Date.now()}`,
            column_title: __('Done', 'gemboards'),
            column_slug: 'done',
            sort_order: 3,
        },
    ]
}

export const activeOptions = [
    { label: __("Active", "gemboards"), value: "Active" },
    { label: __("Inactive", "gemboards"), value: "inactive" },
];

export const ascendingOptions = [
    { label: __("Ascending", "gemboards"), value: "Ascending" },
    { label: __("Deascending", "gemboards"), value: "deascending" },
];

