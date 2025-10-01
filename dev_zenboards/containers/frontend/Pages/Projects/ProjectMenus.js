import React from 'react';
import { __ } from '@wordpress/i18n';
import { deleteProject } from '@ZRedux/slices/projectSlice/projectSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Flex, IconButton, Text } from '@chakra-ui/react';
import { GoPlus } from 'react-icons/go';
import ZBMenu from '@ZComponents/Chakra/ZBMenu';
import { useState } from 'react';

const ProjectMenus = ({ setId, setOpenModal }) => {
    const projects = useSelector(state => state.projects);
    const folders = useSelector(state => state.folders);
    const boards = useSelector(state => state.boards);
    const [openFolders, setOpenFolders] = useState([]);
    const [openProjects, setOpenProjects] = useState([]);

    const dispatch = useDispatch();

    const toggleProject = (projectId) => {
        // For single-project expansion:
        // setOpenProjects(openProjects === projectId ? null : projectId);

        // For multi-project expansion:
        setOpenProjects((prev) =>
            prev.includes(projectId) ? prev.filter((id) => id !== projectId) : [...prev, projectId]
        );
    };

    const toggleFolder = (folderId) => {
        setOpenFolders((prev) =>
            prev.includes(folderId) ? prev.filter((id) => id !== folderId) : [...prev, folderId]
        );
    };

    // Precompute folder mapping for efficiency
    const folderMap = folders.data.reduce((acc, folder) => {
        if (!acc[folder.project_id]) acc[folder.project_id] = [];
        acc[folder.project_id].push(folder);
        return acc;
    }, {});

    // Precompute board mapping
    const boardMap = boards.data.reduce((acc, board) => {
        if (!acc[board.folder_id]) acc[board.folder_id] = [];
        acc[board.folder_id].push(board);
        return acc;
    }, {});

    const handleDelete = (id) => {
        dispatch(deleteProject(id));
    };

    return (
        <Flex direction="column" gap={3} >
            <Flex justify="space-between" align="center" mt={4}>
                <Text
                    fontSize="xs"
                    fontWeight="medium"
                    color="gray.500"
                    ml="25px"
                >
                    {__('PROJECT', 'zenboards')}
                </Text>
                <IconButton
                    aria-label="Add project"
                    variant="ghost"
                    size="sm"
                    color="gray.700"
                    onClick={() => setOpenModal(true)}
                >
                    <GoPlus />
                </IconButton>
            </Flex>

            {projects.data.map((project, index) => (
                <Box key={index}>
                    <Flex
                        alignItems="center"
                        justifyContent="space-between"
                        ml={2}
                        padding={2}
                        _hover={{ bg: 'gray.100' }}
                    >
                        <Flex gap={2} alignItems="center" cursor="pointer" onClick={() => toggleProject(project.id)}>
                            <IconButton
                                size="xs"
                                variant="plain"
                                background={project.color}
                                borderRadius="4px"
                                fontWeight="500"
                                fontSize="0.875rem"
                                color="var(--zenboards-secondary-color)"
                            >
                                {__(project.icon, 'zenboards')}
                            </IconButton>
                            <Text fontSize="0.875rem" margin={0} fontWeight="500">
                                {project.title}
                            </Text>
                            {/* {folderMap[project.id]?.length > 0 && (
                                <IconButton
                                    size="xs"
                                    variant="ghost"
                                    icon={openProjects.includes(project.id) ? <GoChevronDown /> : <GoChevronRight />}
                                    aria-label={openProjects.includes(project.id) ? 'Collapse' : 'Expand'}
                                />
                            )} */}
                        </Flex>

                        <Flex gap={2} alignItems="center">
                            <ZBMenu
                                variant="ghost"
                                items={[
                                    {
                                        label: __('Update', 'zenboards'),
                                        value: 'update',
                                        styles: { fontWeight: '600' },
                                        onClick: () => {
                                            setId(project.id);
                                            setOpenModal(true);
                                        },
                                    },
                                    {
                                        label: __('Delete', 'zenboards'),
                                        value: 'delete',
                                        styles: {
                                            color: 'fg.error',
                                            fontWeight: '600',
                                            _hover: { bg: 'bg.error', color: 'fg.error' },
                                        },
                                        onClick: () => handleDelete(project.id),
                                    },
                                ]}
                            />
                            <IconButton aria-label="Add project" variant="ghost" size="xs" color="gray.700">
                                <GoPlus />
                            </IconButton>
                        </Flex>
                    </Flex>

                    {openProjects.includes(project.id) && folderMap[project.id]?.length > 0 && (
                        <Box ml={6} mt={1}>
                            {folderMap[project.id].map((folder) => (
                                <Box key={folder.id}>
                                    <Flex alignItems="center" key={folder.id} gap={2} padding={2} cursor="pointer" _hover={{ bg: 'gray.100' }} onClick={() => toggleFolder(folder.id)}>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="13"
                                            viewBox="0 0 16 13"
                                            fill="none"
                                        >
                                            <path
                                                d="M0.666687 11V2.33333C0.666687 1.8029 0.877552 1.29434 1.25262 0.919266C1.6277 0.544193 2.13625 0.333328 2.66669 0.333328H5.28648L5.41083 0.337234C5.69891 0.355182 5.98008 0.435529 6.23505 0.572912C6.5265 0.729982 6.77495 0.956567 6.95705 1.23307H6.9564L7.49286 2.02669L7.49676 2.0332L6.94012 2.39973L6.91929 2.41341L7.49676 2.0332C7.55808 2.12632 7.64184 2.20279 7.74025 2.2552C7.83859 2.30757 7.94851 2.33438 8.05992 2.33333H13.3334C13.8638 2.33333 14.3723 2.54419 14.7474 2.91927C15.1225 3.29434 15.3334 3.8029 15.3334 4.33333V11C15.3334 11.5304 15.1225 12.039 14.7474 12.4141C14.3723 12.7891 13.8638 13 13.3334 13H2.66669C2.13625 13 1.6277 12.7891 1.25262 12.4141C0.877552 12.039 0.666687 11.5304 0.666687 11ZM5.84768 1.9733L5.84312 1.96679L6.39976 1.60026L5.84768 1.9733ZM2.00002 11C2.00002 11.1768 2.07031 11.3463 2.19533 11.4713C2.32036 11.5964 2.48988 11.6667 2.66669 11.6667H13.3334C13.5102 11.6667 13.6797 11.5964 13.8047 11.4713C13.9297 11.3463 14 11.1768 14 11V4.33333C14 4.15652 13.9297 3.987 13.8047 3.86197C13.6797 3.73695 13.5102 3.66666 13.3334 3.66666H8.06643V3.66601C7.73427 3.66814 7.40655 3.58845 7.1133 3.43229C6.82027 3.27622 6.57096 3.04932 6.38739 2.77278L5.84768 1.9733L6.41929 1.58658L5.84312 1.96679C5.78246 1.87469 5.69995 1.7991 5.60288 1.74674C5.5301 1.70752 5.45073 1.68207 5.36916 1.67187L5.28648 1.66666H2.66669C2.48988 1.66666 2.32036 1.73695 2.19533 1.86197C2.07031 1.987 2.00002 2.15652 2.00002 2.33333V11Z"
                                                fill="#738496"
                                            />
                                        </svg>
                                        <Text fontSize="0.875rem" margin={0} fontWeight="500">
                                            {folder.title}
                                        </Text>
                                    </Flex>
                                    {openFolders.includes(folder.id) && boardMap[folder.id]?.length > 0 && (
                                        <Box ml={6} mt={1}>
                                            {boardMap[folder.id].map((board) => (
                                                <Flex
                                                    alignItems="center"
                                                    key={board.id}
                                                    gap={2}
                                                    padding={2}
                                                    cursor="pointer"
                                                    _hover={{ bg: 'gray.100' }}
                                                >
                                                    <Box width="16px" height="13px" />
                                                    <Text fontSize="0.875rem" margin={0} fontWeight="500">
                                                        {board.board_title}
                                                    </Text>
                                                </Flex>
                                            ))}
                                        </Box>
                                    )}
                                </Box>
                            ))}
                        </Box>
                    )}
                </Box>
            ))}

        </Flex>
    );
};

export default ProjectMenus;