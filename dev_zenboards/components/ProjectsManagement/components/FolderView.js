import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';

const FolderView = () => {
    const { projectId, folderTitle } = useParams();
    const projects = useSelector(state => state.projects.data);
    const folders = useSelector(state => state.projects.folders);
    const boards = useSelector(state => state.boards.data || []);
    const navigate = useNavigate();

    const currentFolder = folders?.find(
        folder =>
            Number(folder.project_id) === Number(projectId) &&
            folder.title === folderTitle
    );

    if (!currentFolder) return <p>Folder not found.</p>;

    const folderBoards = boards.filter(
        board =>
            Number(board.project_id) === Number(projectId) &&
            Number(board.folder_id) === Number(currentFolder.id)
    );

    return (
        <>
            <h2>Folder: {currentFolder.title}</h2>
            <p>Created at: {currentFolder.created_at}</p>

            {folderBoards.length > 0 ? (
                <>
                    <h3>Boards in this folder:</h3>
                    <ul>
                        {folderBoards.map((board, index) => (
                            <li key={index}>
                                <button
                                    onClick={() =>
                                        navigate(`/boards/${board.id}`)
                                    }
                                >
                                    {board.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </>
            ) : (
                <p>No boards found for this folder or project.</p>
            )}
        </>
    );
};

export default FolderView;
