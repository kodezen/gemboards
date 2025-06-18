import { current_user_id } from "@ZUtils/helper";

export const getInitialValue = (id = null, data = null) => {
    if (id && data) {
        const item = data.find(item => item.id === id);
        return item;
    }
    return {
        title: '',
        slug: '',
        board_type: '',
        description: '',
        owner_id: current_user_id,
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