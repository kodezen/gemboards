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
            column_title: 'To Do',
            column_slug: 'to-do',
            sort_order: [],
        },
        {
            id: `temp-${Date.now()}`,
            column_title: 'In Progress',
            column_slug: 'in-progress',
            sort_order: [],
        },
        {   
            id: `temp-${Date.now()}`,
            column_title: 'Done',
            column_slug: 'done',
            sort_order: [],
        },
    ]
}

export const activeOptions = [
    { label: "Active", value: "Active" },
    { label: "Inactive", value: "inactive" },
];
export const ascendingOptions = [
    { label: "Ascending", value: "Ascending" },
    { label: "Deascending", value: "deascending" },
];
