import { current_user_id } from "@GemBoardsUtils/helper";

export const getInitialValues = (id = null, projectsData = null, members = null) => {
    if (id && projectsData) {
        const project = projectsData.find(item => Number(item.id) === Number(id));

        return {
            ...project,
            selectedMembers: members[id] ? members[id] : [],
        };
    }

    return {
        id: 0,
        title: '',
        slug: '',
        description: '',
        icon: 'M',
        color: '#388BFF',
        background: '',
		background_type: '',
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
