import React, { useState } from 'react';
import { Button, Flex, Text } from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import CardView from './CardView';
import MarketingTag from '@ZBComponents/MarketingTag';
import NoData from '@ZBComponents/NoData';
import { RiArrowDownSLine, RiArrowUpSLine } from 'react-icons/ri';
import { CiFolderOn } from 'react-icons/ci';
import { MdOutlineChecklist } from 'react-icons/md';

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
        <>            
            {projectBoards.length === 0 && projectFolders.length === 0 ? (
                <NoData
                    title={__('No item found!', 'zencommunity')}
                    subTitle={__('No folders or boards found for this project.', 'zencommunity')}
                />
            ) : (
                <Flex flexWrap="wrap" gap={4} p={4}>
                    <CardView title={__("Recently open", "zenboards")}>
                        <MarketingTag tag={__('Coming Soon', 'zenboards')} />
                    </CardView>

                    <CardView title={__("Bookmark", "zenboards")}>
                        <MarketingTag tag={__('Coming Soon', 'zenboards')} />
                    </CardView>

                    <CardView title={__("List", "zenboards")}>
                        {projectBoards.length > 0 && (
                            <>
                                <Text fontSize="16px" fontWeight="400" color="var(--zenboards-font-color)" mb={4}>
                                    {__("Boards directly under this project", "zenboards")}
                                </Text>

                                {projectBoards.map(board => (
                                    <Flex direction="column" alignItems="flex-start" gap={2}>
                                        <Button
                                            key={board.id}
                                            variant="plain"
                                            minWidth="auto"
                                            height="auto"
                                            p={0}
                                            _hover={{ bg: "var(--zenboards-secondary-color)" }}
                                            onClick={() => navigate(`/boards/${board.id}`)}
                                        >
                                            <MdOutlineChecklist /> {board?.title}
                                        </Button>
                                    </Flex>
                                ))}
                            </>
                        )}

                        {projectFolders.length > 0 && (
                            <>
                                <Text fontSize="16px" fontWeight="400" color="var(--zenboards-font-black)" mt={6} mb={4}>{__("Folders", "zenboards")}</Text>

                                <Flex direction="column" alignItems="flex-start" gap={2}>
                                    {projectFolders.map(folder => {
                                        const isOpen = isFolderOpen(folder.id);
                                        // console.log({folder});

                                        const folderBoards = boards.filter(
                                            board =>
                                                Number(board.project_id) === Number(projectId) &&
                                                Number(board.folder_id) === Number(folder.id)
                                        );

                                        return (
                                            <React.Fragment key={folder.id} >
                                                <Flex gap={1}>
                                                    <Button
                                                        variant="plain"
                                                        minWidth="auto"
                                                        height="auto"
                                                        padding={1}
                                                        _hover={{ bg: "var(--zenboards-secondary-color)" }}
                                                        onClick={() => toggleFolder(folder?.id)}
                                                    >
                                                        {isOpen ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
                                                    </Button>

                                                    <Button
                                                        variant="plain"
                                                        minWidth="auto"
                                                        height="auto"
                                                        p={0}
                                                        onClick={() =>
                                                            navigate(`/projects/${projectId}/folders/${folder?.title}`)
                                                            // TODO: NEED TO SHOW IT WITH ID
                                                            // navigate(`/projects/${projectId}/folders/${folder?.id}`)
                                                        }
                                                    >
                                                        <CiFolderOn />
                                                        {folder?.title}
                                                    </Button>
                                                </Flex>

                                                {isOpen && (
                                                    folderBoards.length > 0 ? (
                                                        <>
                                                            {folderBoards.map(board => (
                                                                <Button
                                                                    key={board.id}
                                                                    variant="plain"
                                                                    minWidth="auto"
                                                                    _hover={{ bg: "var(--zenboards-secondary-color)" }}
                                                                    height="auto"
                                                                    p={0}
                                                                    marginLeft="36px"
                                                                    onClick={() =>
                                                                        navigate(`/boards/${board.id}`)
                                                                    }
                                                                >
                                                                    <MdOutlineChecklist /> {board?.title}
                                                                </Button>
                                                            ))}
                                                        </>
                                                    ) : (
                                                        <Text fontSize="14px" fontWeight="400" color="var(--zenboards-font-color)" marginLeft="36px">
                                                            {__("No boards found for this folder.", "zenboards")}
                                                        </Text>
                                                    )
                                                )}
                                            </React.Fragment>
                                        );
                                    })}
                                </Flex>
                            </>
                        )}
                    </CardView>

                    <CardView title={__("Status overview", "zenboards")}>
                        <MarketingTag tag={__('Coming Soon', 'zenboards')} />
                    </CardView>
                </Flex>
            )}
        </>
    );
};

export default ProjectView;
