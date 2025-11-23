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

export const createMenuData = (projects, folders, boards) => {
    const projectMap = {};
    const folderMap = {};
    const tree = [];

    projects.forEach(p => {
        projectMap[p.id] = {
            id: p.id,
            type: "project",
            title: p.title,
            icon: p.icon,
            folders: [],
            boards: []
        };

        tree.push(projectMap[p.id]);
    });

    folders.forEach(f => {
        folderMap[f.id] = {
            id: f.id,
            type: "folder",
            title: f.title,
            project_id: f.project_id,
            parent_id: f.parent_id,
            folders: [],
            boards: []
        };
    });

    folders.forEach(f => {
        const node = folderMap[f.id];

        if (f.parent_id) {
            folderMap[f.parent_id]?.folders.push(node);
        } else {
            projectMap[f.project_id]?.folders.push(node);
        }
    });

    boards.forEach(b => {
        const boardNode = {
            id: b.id,
            type: "board",
            title: b.title
        };

        if (b.folder_id && folderMap[b.folder_id]) {
            folderMap[b.folder_id].boards.push(boardNode);
        } else {
            projectMap[b.project_id]?.boards.push(boardNode);
        }
    });

    return tree;
};