import React, { useState } from 'react';
import { Button, Flex, Text } from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import MarketingTag from '@ZBComponents/MarketingTag';
import NoData from '@ZBComponents/NoData';
import { RiArrowDownSLine, RiArrowUpSLine } from 'react-icons/ri';
import { CiFolderOn } from 'react-icons/ci';
import { MdOutlineChecklist } from 'react-icons/md';
import BoxView from '@ZBComponents/BoxView/BoxView';
import ComingSoon from '@ZBComponents/ComingSoon';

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
                    title={__('No item found!', 'zenboards')}
                    subTitle={__('No folders or boards found for this project.', 'zenboards')}
                />
            ) : (
                <Flex flexWrap="wrap" gap={4} p={4} width={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} margin="0 auto">
                    <BoxView title={__("Recently open", "zenboards")}>
                        <Flex
                            flexDirection='column'
                            justifyContent='center'
                            alignItems='center'
                            padding='24px 16px'
                            height='100%'
                        >
                            <ComingSoon />
                        </Flex>
                    </BoxView>

                    <BoxView title={__("Bookmark", "zenboards")}>
                        <Flex
                            flexDirection='column'
                            justifyContent='center'
                            alignItems='center'
                            padding='24px 16px'
                            height='100%'
                        >
                            <ComingSoon />
                        </Flex>
                    </BoxView>

                    <BoxView title={__("List", "zenboards")}>
                        {projectBoards.length > 0 ? (
                            <>
                                {projectBoards.map((board, index, array) => (
                                    <Flex direction="column" alignItems="flex-start" mb={index === array.length - 1 ? 0 : 2}>
                                        <Button
                                            key={board.id}
                                            variant="plain"
                                            minWidth="auto"
                                            height="auto"
                                            p={0}
                                            onClick={() => navigate(`/boards/${board.id}`)}
                                        >
                                            <MdOutlineChecklist /> {board?.title}
                                        </Button>
                                    </Flex>
                                ))}
                            </>
                        ) : (
                            <Text fontSize="16px" fontWeight="400" color="var(--zenboards-font-color)" mb={4}>
                                {__("No direct boards found under this project", "zenboards")}
                            </Text>
                        )}

                        {projectFolders.length > 0 && (
                            <>
                                <Flex direction="column" alignItems="flex-start" gap={2} mt={6}>
                                    {projectFolders.map(folder => {
                                        const folderBoards = boards.filter(
                                            board =>
                                                Number(board.project_id) === Number(projectId) &&
                                                Number(board.folder_id) === Number(folder.id)
                                        );

                                        return (
                                            <React.Fragment key={folder.id} >
                                                <Button
                                                    variant="plain"
                                                    minWidth="auto"
                                                    height="auto"
                                                    p={0}
                                                    onClick={() =>
                                                        navigate(`/projects/${projectId}/folders/${folder?.id}`)
                                                    }
                                                >
                                                    <CiFolderOn />
                                                    {folder?.title}
                                                </Button>

                                                {folderBoards.length > 0 ? (
                                                    <>
                                                        {folderBoards.map(board => (
                                                            <Button
                                                                key={board.id}
                                                                variant="plain"
                                                                minWidth="auto"
                                                                height="auto"
                                                                p={0}
                                                                marginLeft="24px"
                                                                onClick={() =>
                                                                    navigate(`/boards/${board.id}`)
                                                                }
                                                            >
                                                                <MdOutlineChecklist /> {board?.title}
                                                            </Button>
                                                        ))}
                                                    </>
                                                ) : (
                                                    <Text fontSize="14px" fontWeight="400" color="var(--zenboards-font-color)" marginLeft="24px">
                                                        {__("No boards found for this folder.", "zenboards")}
                                                    </Text>
                                                )}
                                            </React.Fragment>
                                        );
                                    })}
                                </Flex>
                            </>
                        )}
                    </BoxView>

                    <BoxView title={__("Status overview", "zenboards")}>
                        <Flex
                            flexDirection='column'
                            justifyContent='center'
                            alignItems='center'
                            padding='24px 16px'
                            height='100%'
                        >
                            <ComingSoon />
                        </Flex>
                    </BoxView>
                </Flex>
            )}
        </>
    );
};

export default ProjectView;
