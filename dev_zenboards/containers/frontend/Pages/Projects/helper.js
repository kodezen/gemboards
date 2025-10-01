import { current_user_id } from "@ZUtils/helper";

export const getInitialValues = (id = null, data = null) => {
    if (id && data) {
        const item = data.find(item => Number(item.id) === Number(id));
        return item;
    }

    return {
        id: 0,
        title: '',
        slug: '',
        description: '',
        icon: 'M',
        color: '#388BFF',
        owner_id: current_user_id,
    };
}