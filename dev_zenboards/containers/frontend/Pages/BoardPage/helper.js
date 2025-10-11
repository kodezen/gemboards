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
        project_id: 0,
        folder_id: 0,
        is_private: true,
    };
}

export const activeOptions = [
    { label: __("Active", "zenboards"), value: "Active" },
    { label: __("Inactive", "zenboards"), value: "inactive" },
];
export const ascendingOptions = [
    { label: __("Ascending", "zenboards"), value: "asc" },
    { label: __("Deascending", "zenboards"), value: "desc" },
];