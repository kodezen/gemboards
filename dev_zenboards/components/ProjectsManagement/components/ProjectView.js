import React, { useState } from 'react';
import { RiArrowDownSLine, RiArrowUpSLine } from 'react-icons/ri';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

const ProjectView = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const projects = useSelector(state => state.projects.data);
    const folders = useSelector(state => state.projects.folders);
    const boards = useSelector(state => state.boards.data || []);

    const getInitialToggleStates = () => {
        const stored = localStorage.getItem(`zb-project-folder-${projectId}`);
        return stored ? JSON.parse(stored) : {};
    };

    const [folderToggles, setFolderToggles] = useState(getInitialToggleStates);

    const toggleFolder = (folderId) => {
        const newToggles = {
            ...folderToggles,
            [folderId]: !folderToggles[folderId]
        };
        setFolderToggles(newToggles);
        localStorage.setItem(`zb-project-folder-${projectId}`, JSON.stringify(newToggles));
    };

    const isFolderOpen = (folderId) => {
        return folderToggles[folderId] !== false;
    };

    const currentProject = projects.find(
        project => Number(project.id) === Number(projectId)
    );

    if (!currentProject) return <p>Project not found.</p>;

    const projectFolders = folders.filter(
        folder => Number(folder.project_id) === Number(projectId)
    );

    const projectBoards = boards.filter(
        board =>
            Number(board.project_id) === Number(projectId) &&
            Number(board.folder_id) === 0
    );

    return (
        <div style={{ padding: '1rem' }}>
            <h2>Project: {currentProject.title}</h2>

            {projectBoards.length > 0 && (
                <>
                    <h3>Boards directly under this project:</h3>
                    <ul>
                        {projectBoards.map(board => (
                            <li key={board.id}>
                                <button
                                    onClick={() => navigate(`/boards/${board.id}`)}
                                >
                                    {board.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            {projectFolders.length > 0 && (
                <>
                    <h3>Folders:</h3>
                    <ul>
                        {projectFolders.map(folder => {
                            const isOpen = isFolderOpen(folder.id);
                            
                            const folderBoards = boards.filter(
                                board =>
                                    Number(board.project_id) === Number(projectId) &&
                                    Number(board.folder_id) === Number(folder.id)
                            );

                            return (
                                <React.Fragment key={folder.id} >
                                    <>
                                        <button
                                            onClick={() => toggleFolder(folder.id)}
                                        >
                                            {isOpen ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
                                        </button>
                                        <button
                                            onClick={() =>
                                                navigate(`/projects/${projectId}/folders/${folder.title}`)
                                            }
                                        >
                                            {folder.title}
                                        </button>
                                    </>

                                    {isOpen && (
                                        folderBoards.length > 0 ? (
                                            <>
                                                {folderBoards.map(board => (
                                                    <React.Fragment key={board.id}>
                                                        <button
                                                            onClick={() =>
                                                                navigate(`/boards/${board.id}`)
                                                            }
                                                        >
                                                            {board.title}
                                                        </button>
                                                    </React.Fragment>
                                                ))}
                                            </>
                                        ) : (
                                            <>
                                                No boards found for this folder.
                                            </>
                                        )
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </ul>
                </>
            )}

            {projectBoards.length === 0 && projectFolders.length === 0 && (
                <p>No folders or boards found for this project.</p>
            )}
        </div>
    );
};

export default ProjectView;
