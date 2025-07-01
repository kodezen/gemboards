import { current_user_id } from "@ZUtils/helper";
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
            column_title: __('To Do', 'zenboards'),
            column_slug: 'to-do',
            sort_order: [],
        },
        {
            id: `temp-${Date.now()}`,
            column_title: __('In Progress', 'zenboards'),
            column_slug: 'in-progress',
            sort_order: [],
        },
        {   
            id: `temp-${Date.now()}`,
            column_title: __('Done', 'zenboards'),
            column_slug: 'done',
            sort_order: [],
        },
    ]
}

export const activeOptions = [
    { label: __("Active", "zenboards"), value: "Active" },
    { label: __("Inactive", "zenboards"), value: "inactive" },
];
export const ascendingOptions = [
    { label: __("Ascending", "zenboards"), value: "Ascending" },
    { label: __("Deascending", "zenboards"), value: "deascending" },
];

