import { current_user_id } from "@ZBUtils/helper";

export const getInitialValues = (id = null, projectsData = null, boardsData = null) => {
    if (id && projectsData) {
        const project = projectsData.find(item => Number(item.id) === Number(id));
        
        const projectBoard = boardsData?.find((item) => Number(item.project_id) === Number(id));
        
        const selectedMembers = projectBoard?.board_assignee?.map(assignee => ({
            id: assignee?.id,
            name: assignee?.name,
            avatar: assignee?.avatar_url,
            email: assignee?.email || `user${assignee?.id}@example.com`
        })) || [];

        return {
            ...project,
            selectedMembers: selectedMembers,
        };
    }

    return {
        id: 0,
        title: '',
        slug: '',
        description: '',
        icon: 'M',
        color: '#388BFF',
        owner_id: current_user_id,
        selectedMembers: [],
    };
};
