import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

const ProjectView = () => {
    const { projectId } = useParams();
    const projects = useSelector(state => state.projects.data);
    const folders = useSelector(state => state.projects.folders);
    const boards = useSelector(state => state.boards);
    const navigate = useNavigate();
    
    const isProject = projects.find(project => Number(project.id) === Number(projectId));

    const projectFolders = folders.filter(
        folder => Number(folder.project_id) === Number(projectId)
    );

    // const isFolder = folders.find(
    //     f => Number(f.project_id) === Number(projectId) && f.title === folderId
    // ); 

    // console.log({ isProject });

    return (
        <div>
            {isProject ? (
                <>
                    <>{isProject.title}</>
                </>
            ) : (
                <>Project not found</>
            )}


            {projectFolders.length > 0 ? (
                <ul>
                    {projectFolders.map((folder, index) => (
                        <li key={index}>
                            <button
                                onClick={() =>
                                    navigate(`/projects/${projectId}/folders/${folder.title}`)
                                }
                            >
                                {folder.title}
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No folders found for this project.</p>
            )}
        </div>
    );
};

export default ProjectView;
