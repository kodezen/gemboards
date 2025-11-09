import React from 'react';
import { Box, Button, Flex, Text } from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import { MdOutlineChecklist } from 'react-icons/md';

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

    if (!currentFolder) return <Text fontSize="16px" fontWeight="400" color="var(--zenboards-font-color)">{__("Folder not found.", "zenboards")}</Text>;

    const folderBoards = boards.filter(
        board =>
            Number(board.project_id) === Number(projectId) &&
            Number(board.folder_id) === Number(currentFolder.id)
    );

    return (
        <Box p={6}>
            <Text fontSize="24px" fontWeight="400" color="var(--zenboards-font-black)">{currentFolder?.title}</Text>
            <Text fontSize="16px" fontWeight="400" color="var(--zenboards-font-color)">{__("Created at:", "zenboards")} {currentFolder?.created_at}</Text>

            {folderBoards.length > 0 ? (
                <>
                    <Text fontSize="16px" fontWeight="400" color="var(--zenboards-font-black)" mt={6} mb={4}>{__("Boards in this folder", "zenboards")}</Text>
                    
                    {folderBoards.map((board, index) => (
                        <Flex direction="column" alignItems="flex-start" gap={2} key={index}>
                            <Button
                                key={index}
                                variant="plain"
                                minWidth="auto"
                                height="auto"
                                p={0}
                                _hover={{ bg: "var(--zenboards-secondary-color)" }}
                                onClick={() =>
                                    navigate(`/boards/${board.id}`)
                                }
                            >
                                <MdOutlineChecklist /> {board?.title}
                            </Button>
                        </Flex>
                    ))}
                </>
            ) : (
                <Text fontSize="16px" fontWeight="400" color="var(--zenboards-font-color)" mt={6}>{__("No boards found for this folder.", "zenboards")}</Text>
            )}
        </Box>
    );
};

export default FolderView;
