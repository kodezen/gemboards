import React from 'react';
import { __ } from '@wordpress/i18n';
import { deleteProject } from '@ZRedux/slices/projectSlice/projectSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Flex, IconButton, Menu, Portal, Text } from '@chakra-ui/react';
import ZBMenu from '@ZComponents/Chakra/ZBMenu';
import { useState } from 'react';
import { deleteFolder } from '@ZRedux/slices/folderSlice/folderSlice';
import CreateFolder from '../CreateFolder';
import CreateBoard from '../Board';
import { useNavigate } from 'react-router-dom';

//icons
import { GoLink, GoPlus } from 'react-icons/go';
import { TbAlignBoxTopCenter, TbDroplet } from 'react-icons/tb';
import { LuCopy, LuPencil } from 'react-icons/lu';
import { FaRegStar } from 'react-icons/fa6';
import { HiOutlineArchive } from 'react-icons/hi';
import { FaRegTrashAlt } from 'react-icons/fa';

const ProjectMenus = ({ setId, setOpenModal }) => {
    const projects = useSelector(state => state.projects);
    const folders = useSelector(state => state.folders);
    const boards = useSelector(state => state.boards);

    const [openFolders, setOpenFolders] = useState([]);
    const [openProjects, setOpenProjects] = useState([]);
    const [openFolderModal, setOpenFolderModal] = useState(false);
    const [openBoardModal, setOpenBoardModal] = useState(false);
    const [projectId, setProjectId] = useState(null);
    const [folderId, setFolderId] = useState(null);

    const closeFolderModal = () => {
        setOpenFolderModal(false);
    };

    const dispatch = useDispatch();
    const navigate = useNavigate();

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
        if (board.folder_id) {
            // normal: group by folder_id
            if (!acc[board.folder_id]) acc[board.folder_id] = [];
            acc[board.folder_id].push(board);
        } else {
            // no folder_id -> push into folderMap under project_id
            if (!folderMap[board.project_id]) folderMap[board.project_id] = [];
            folderMap[board.project_id].push(board);
        }
        return acc;
    }, {});

    const handleDelete = (id) => {
        dispatch(deleteProject(id));
    };

    const handleDeleteFolder = (id) => {
        dispatch(deleteFolder(id));
    };

    const handleDeleteBoard = (id) => {
        // dispatch(deleteFolder(id));
    };

    const menuOptions = [
        {
            icon: (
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
            ),
            title: 'Folder',
            desc: 'Organize tasks and files',
            value: 'folder',
            onclick: () => { setOpenFolderModal(true) }
        },
        {
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                >
                    <path
                        d="M12.3333 2.33333C12.3333 1.96514 12.0348 1.66666 11.6666 1.66666H2.33331C1.96512 1.66666 1.66665 1.96514 1.66665 2.33333V11.6667C1.66665 12.0349 1.96512 12.3333 2.33331 12.3333H11.6666C12.0348 12.3333 12.3333 12.0349 12.3333 11.6667V2.33333ZM8.99998 9.66666V3.66666C8.99998 3.29847 9.29846 2.99999 9.66665 2.99999C10.0348 2.99999 10.3333 3.29847 10.3333 3.66666V9.66666C10.3333 10.0349 10.0348 10.3333 9.66665 10.3333C9.29846 10.3333 8.99998 10.0349 8.99998 9.66666ZM3.66665 8.33333V3.66666C3.66665 3.29847 3.96512 2.99999 4.33331 2.99999C4.7015 2.99999 4.99998 3.29847 4.99998 3.66666V8.33333C4.99998 8.70152 4.7015 9 4.33331 9C3.96512 9 3.66665 8.70152 3.66665 8.33333ZM6.33331 6.33333V3.66666C6.33331 3.29847 6.63179 2.99999 6.99998 2.99999C7.36817 2.99999 7.66665 3.29847 7.66665 3.66666V6.33333C7.66665 6.70152 7.36817 7 6.99998 7C6.63179 7 6.33331 6.70152 6.33331 6.33333ZM13.6666 11.6667C13.6666 12.7712 12.7712 13.6667 11.6666 13.6667H2.33331C1.22874 13.6667 0.333313 12.7712 0.333313 11.6667V2.33333C0.333313 1.22876 1.22874 0.333328 2.33331 0.333328H11.6666C12.7712 0.333328 13.6666 1.22876 13.6666 2.33333V11.6667Z"
                        fill="#738496"
                    />
                </svg>
            ),
            title: 'Kanban',
            desc: 'Manage workflow with boards',
            value: 'kanban',
            onclick: (pid) => {
                setProjectId(pid);
                setOpenBoardModal(true);
            },
        },
        {
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                >
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M6.99998 1.58335C5.95016 1.58335 4.94335 2.00039 4.20102 2.74272C3.45868 3.48505 3.04165 4.49187 3.04165 5.54168C3.04165 6.5915 3.45868 7.59832 4.20102 8.34065C4.94335 9.08298 5.95016 9.50002 6.99998 9.50002H11.5333L9.68331 7.65002L10.5666 6.76668L13.4833 9.68335C13.6004 9.80054 13.6661 9.95939 13.6661 10.125C13.6661 10.2906 13.6004 10.4495 13.4833 10.5667L10.5666 13.4833L9.68331 12.6L11.5333 10.75H0.333313V9.50002H3.61498C2.95097 8.93219 2.44048 8.20645 2.13049 7.3896C1.82051 6.57275 1.72099 5.69105 1.8411 4.82566C1.96121 3.96027 2.29709 3.13899 2.81781 2.43744C3.33854 1.73589 4.02739 1.17661 4.82093 0.811078C5.61448 0.445548 6.48723 0.285516 7.35884 0.345715C8.23046 0.405914 9.07292 0.684409 9.80868 1.15556C10.5444 1.62672 11.1499 2.27539 11.5692 3.04187C11.9885 3.80834 12.2083 4.66799 12.2083 5.54168H10.9583C10.9583 4.49187 10.5413 3.48505 9.79894 2.74272C9.05661 2.00039 8.04979 1.58335 6.99998 1.58335Z"
                        fill="#738496"
                    />
                </svg>
            ),
            title: 'Scrum',
            desc: 'Plan and track work in sprints',
            value: 'scrum',
            onclick: () => { },
        },
    ];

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
                        borderRadius={2}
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

                            <Menu.Root
                                positioning={{
                                    placement: 'right-start',
                                    gutter: 8,
                                    offset: { crossAxis: 8 },
                                    flip: false,
                                }}
                            >
                                <Menu.Trigger asChild>
                                    <IconButton aria-label="Add project" variant="ghost" size="xs" color="gray.700" onClick={() => setProjectId(project.id)}>
                                        {/* onclick this button will fire the menu portal */}
                                        <GoPlus />
                                    </IconButton>

                                </Menu.Trigger>
                                <Portal>
                                    <Menu.Positioner>
                                        <Menu.Content>
                                            <Text color="var(--zenboards-text-color)" fontSize="12px" fontWeight="500" padding={'4px'}>
                                                {__('Create', 'zenboards')}
                                            </Text>

                                            {menuOptions.map((item) => (
                                                <Menu.Item
                                                    key={item.value}
                                                    value={item.value}
                                                    onClick={item.value === 'kanban' ? () => item.onclick(project.id) : item.onclick}
                                                    marginTop='6px'
                                                >
                                                    <Flex gap={'8px'}>
                                                        <Box>{item.icon}</Box>
                                                        <Box>
                                                            <Text
                                                                color="var(--zenboards-text-color)"
                                                                font-size="14px"
                                                                fontWeight="500"
                                                            >
                                                                {item.title}
                                                            </Text>
                                                            <Text
                                                                color="var(--zenboards-text-color)"
                                                                fontSize="12px"
                                                                fontWeight="400"
                                                            >
                                                                {item.desc}
                                                            </Text>
                                                        </Box>
                                                    </Flex>
                                                </Menu.Item>
                                            ))}
                                        </Menu.Content>
                                    </Menu.Positioner>
                                </Portal>
                            </Menu.Root>
                        </Flex>
                    </Flex>

                    {openProjects.includes(project.id) && folderMap[project.id]?.length > 0 && (
                        <Box ml={6} mt={1}>
                            {folderMap[project.id].map((folder) => {
                                { console.log(folderMap) }
                                return (
                                    <Box key={folder?.id || folder?.board_id}>
                                        <Flex justifyContent="space-between" alignItems={'center'} pr={4} _hover={{ bg: 'gray.100' }} borderRadius={2}>
                                            <Flex alignItems="center" gap={2} padding={2} cursor="pointer" onClick={() => toggleFolder(folder?.id ?? folder?.board_id)}>
                                                {folder?.board_id ? (
                                                    <Box padding={1} borderRadius={1} color={folder?.icon_color}>
                                                        <TbAlignBoxTopCenter size={20} />
                                                    </Box>
                                                ) : (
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
                                                )}
                                                <Text fontSize="0.875rem" margin={0} fontWeight="500">
                                                    {folder.title ?? folder?.board_title}
                                                </Text>
                                            </Flex>

                                            <ZBMenu
                                                variant="ghost"
                                                items={[
                                                    {
                                                        label: __('Update', 'zenboards'),
                                                        value: 'update',
                                                        styles: { fontWeight: '600' },
                                                        onClick: () => {
                                                            if (folder?.board_id) {
                                                                setProjectId(project.id);
                                                                setOpenBoardModal(true);
                                                                return;
                                                            }
                                                            setFolderId(folder.id);
                                                            setOpenFolderModal(true);
                                                        },
                                                    },
                                                    ...(!folder?.board_id ? [
                                                        {
                                                            label: __('Create Board', 'zenboards'),
                                                            value: 'create',
                                                            styles: { fontWeight: '600' },
                                                            onClick: () => {
                                                                setProjectId(project.id);
                                                                setFolderId(folder.id);
                                                                setOpenBoardModal(true);
                                                            },
                                                        }
                                                    ] : []),
                                                    {
                                                        label: __('Delete', 'zenboards'),
                                                        value: 'delete',
                                                        styles: {
                                                            color: 'fg.error',
                                                            fontWeight: '600',
                                                            _hover: { bg: 'bg.error', color: 'fg.error' },
                                                        },
                                                        onClick: () => {
                                                            if (!folder?.board_id) {
                                                                handleDeleteFolder(folder.id);
                                                                return;
                                                            };
                                                            handleDeleteBoard(folder?.board_id);
                                                        },
                                                    },
                                                ].filter(Boolean)}
                                            />

                                        </Flex>
                                        {openFolders.includes(folder.id) && boardMap[folder.id]?.length > 0 && (
                                            <Box ml={4} mt={1}>
                                                {boardMap[folder.id].map((board) => (
                                                    <Flex key={board.id} justifyContent="space-between" alignItems={'center'} pr={4} _hover={{ bg: 'gray.100' }} borderRadius={2} cursor="pointer"
                                                        onClick={() => {
                                                            navigate(`/board/${board.id}`);
                                                        }}
                                                    >
                                                        <Flex
                                                            alignItems="center"
                                                            gap={2}
                                                            padding={2}
                                                        >
                                                            <Box padding={1} borderRadius={1} color={board.icon_color}>
                                                                <TbAlignBoxTopCenter size={20} />
                                                            </Box>
                                                            <Text fontSize="0.875rem" margin={0} fontWeight="500">
                                                                {board.board_title}
                                                            </Text>
                                                        </Flex>
                                                        {/* <OptionMenu /> */}

                                                        <ZBMenu
                                                            variant="ghost"
                                                            items={[
                                                                {
                                                                    label: __('Rename', 'zenboards'),
                                                                    value: 'rename',
                                                                    icon: <LuPencil />,
                                                                    styles: { fontWeight: '500' },
                                                                    onClick: () => {

                                                                    },
                                                                },
                                                                {
                                                                    label: __('Copy Link', 'zenboards'),
                                                                    value: 'copy-link',
                                                                    icon: <GoLink />,
                                                                    styles: { fontWeight: '500' },
                                                                    onClick: () => {

                                                                    },
                                                                },
                                                                {
                                                                    label: __('Color', 'zenboards'),
                                                                    value: 'color',
                                                                    icon: <TbDroplet />,
                                                                    styles: { fontWeight: '500' },
                                                                    onClick: () => {

                                                                    },
                                                                },
                                                                {
                                                                    label: __('Favorite', 'zenboards'),
                                                                    value: 'favorite',
                                                                    icon: <FaRegStar />,
                                                                    styles: { fontWeight: '500' },
                                                                    onClick: () => {

                                                                    },
                                                                },
                                                                {
                                                                    label: __('Duplicate', 'zenboards'),
                                                                    value: 'duplicate',
                                                                    icon: <LuCopy />,
                                                                    styles: { fontWeight: '500' },
                                                                    onClick: () => {

                                                                    },
                                                                },
                                                                {
                                                                    label: __('Archive', 'zenboards'),
                                                                    value: 'archive',
                                                                    icon: <HiOutlineArchive />,
                                                                    styles: { fontWeight: '500' },
                                                                    onClick: () => {

                                                                    },
                                                                },
                                                                {
                                                                    label: __('Delete', 'zenboards'),
                                                                    value: 'delete',
                                                                    icon: <FaRegTrashAlt />,
                                                                    styles: {
                                                                        color: 'fg.error',
                                                                        fontWeight: '600',
                                                                        _hover: { bg: 'bg.error', color: 'fg.error' },
                                                                    },
                                                                    onClick: () => {

                                                                    },
                                                                },
                                                            ]}
                                                        />
                                                    </Flex>
                                                ))}
                                            </Box>
                                        )}
                                    </Box>
                                )
                            })}
                        </Box>
                    )}
                </Box>
            ))}

            {openFolderModal &&
                <CreateFolder
                    openModal={openFolderModal}
                    onRequestClose={closeFolderModal}
                    project_id={projectId}
                    id={folderId}
                />
            }

            {openBoardModal &&
                <CreateBoard
                    isOpen={openBoardModal}
                    onRequestClose={() => setOpenBoardModal(false)}
                    project_id={projectId}
                    folder_id={folderId}
                />
            }
        </Flex>
    );
};

export default ProjectMenus;