// import React from 'react';
// import { useSelector } from 'react-redux';
// import { useParams, useNavigate } from 'react-router-dom';

// const FolderView = () => {
//     // const { projectId, folderTitle } = useParams();
//     // const projects = useSelector(state => state.projects.data);
//     // const folders = useSelector(state => state.projects.folders);
//     // const boards = useSelector(state => state.boards);
//     // const navigate = useNavigate();

//     // const isProject = projects.find(project => Number(project.id) === Number(projectId));

//     // const isFolder = folders.find(
//     //     f => Number(f.project_id) === Number(projectId) && f.title === folderTitle
//     // );

//     // console.log({ isProject, isFolder }, useParams());

//     const { projectId } = useParams();
//     const navigate = useNavigate();

//     const projects = useSelector(state => state.projects.data);
//     const folders = useSelector(state => state.projects.folders);

//     // 1️⃣ Find the selected project
//     const currentProject = projects.find(
//         project => Number(project.id) === Number(projectId)
//     );

//     // 2️⃣ Filter folders that belong to this project
//     const projectFolders = folders.filter(
//         folder => Number(folder.project_id) === Number(projectId)
//     );

//     return (
//         <div style={{ padding: "1rem" }}>
//             <h2>
//                 Project: <span style={{ color: currentProject.color }}>{currentProject.title}</span>
//             </h2>

//             {projectFolders.length > 0 ? (
//                 <ul>
//                     {projectFolders.map((folder, index) => (
//                         <li key={index}>
//                             <button
//                                 style={{
//                                     background: "none",
//                                     border: "1px solid #ccc",
//                                     borderRadius: "8px",
//                                     padding: "8px 12px",
//                                     cursor: "pointer",
//                                     marginTop: "8px"
//                                 }}
//                                 onClick={() =>
//                                     navigate(`/project/${projectId}/folder/${folder.title}`)
//                                 }
//                             >
//                                 {folder.title}
//                             </button>
//                         </li>
//                     ))}
//                 </ul>
//             ) : (
//                 <p>No folders found for this project.</p>
//             )}
//         </div>
//     );
// };

// export default FolderView;


import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';

const FolderView = () => {
    const { projectId, folderTitle } = useParams();
    const projects = useSelector(state => state.projects.data);
    const folders = useSelector(state => state.projects.folders);
    const boards = useSelector(state => state.boards);
    const navigate = useNavigate();

    const isProject = projects.find(project => Number(project.id) === Number(projectId));

    const currentFolder = folders.find(
        folder =>
            Number(folder.project_id) === Number(projectId) &&
            folder.title === folderTitle
    );

    if (!currentFolder) return <p>Folder not found.</p>;

    return (
        <div>
            {currentFolder.title}
            {currentFolder.created_at}
        </div>
    );
};

export default FolderView;