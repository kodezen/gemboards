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
            title: 'To Do',
            slug: 'to-do',
            sort_order: [],
        },
        {
            title: 'In Progress',
            slug: 'in-progress',
            sort_order: [],
        },
        {
            title: 'Done',
            slug: 'done',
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
