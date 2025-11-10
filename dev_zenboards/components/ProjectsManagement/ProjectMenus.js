import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { deleteProject } from '@ZBRedux/slices/projectSlice/projectSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, Flex, Icon, Menu, Portal, Text } from '@chakra-ui/react';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import CreateFolder from './CreateFolder';
import CreateBoard from './CreateBoard';
import MarketingTag from '@ZBComponents/MarketingTag';
import { current_user_can } from '@ZBUtils/helper';
import { reactRenderIcon } from '@ZBComponents/IconPicker/helper';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { useLocation, useNavigate } from 'react-router-dom';

//icons
import { GoPlus } from 'react-icons/go';
import FolderMap from './FolderMap';
import { FaRegTrashAlt } from 'react-icons/fa';
import { LuPencil } from 'react-icons/lu';
import { folderIcon, projectIcon, scrumIcon } from '../../../assets/icons';

const ProjectMenus = ({ setId, setOpenModal, toggleOpen }) => {
    const projects = useSelector(state => state.projects);
    const navigate = useNavigate();
    const location = useLocation();
    const [openFolders, setOpenFolders] = useState(() => {
        const saved = localStorage.getItem('zenboards_open_folders');
        return saved ? JSON.parse(saved) : [];
    });
    const [openProjects, setOpenProjects] = useState(() => {
        const saved = localStorage.getItem('zenboards_open_projects');
        return saved ? JSON.parse(saved) : [];
    });
    const [openFolderModal, setOpenFolderModal] = useState(false);
    const [openBoardModal, setOpenBoardModal] = useState(false);
    const [boardID, setBoardID] = useState(null);
    const [projectId, setProjectId] = useState(null);
    const [folderId, setFolderId] = useState(null);

    const closeFolderModal = () => {
        setOpenFolderModal(false);
        setFolderId(null);
    };

    const dispatch = useDispatch();

    const toggleProject = (projectId) => {
        setOpenProjects((prev) => {
            const newOpenProjects = prev.includes(projectId) ? prev.filter((id) => id !== projectId) : [...prev, projectId];
            localStorage.setItem('zenboards_open_projects', JSON.stringify(newOpenProjects));
            return newOpenProjects;
        });
    };

    const toggleFolder = (folderId) => {
        // console.log({ folderId });
        setOpenFolders((prev) => {
            const newOpenFolders = prev.includes(folderId) ? prev.filter((id) => id !== folderId) : [...prev, folderId];
            localStorage.setItem('zenboards_open_folders', JSON.stringify(newOpenFolders));
            return newOpenFolders;
        });
    };

    const handleDelete = (id) => {
        dispatch(deleteProject(id));
        dispatch(showNotification({
            message: __('Project deleted successful.', 'zenboards'),
            isShow: true,
            type: 'success',
        }));
    };

    const menuOptions = [
        {
            icon: folderIcon,
            title: __('Folder', 'zenboards'),
            desc: __('Organize tasks and files', 'zenboards'),
            value: 'folder',
            // tag: __('Coming Soon', 'zenboards'),
            onclick: () => { setOpenFolderModal(true) }
            // onclick: () => { },
            // disabled: true,
        },
        {
            icon: projectIcon,
            title: __('Kanban', 'zenboards'),
            desc: __('Manage workflow with boards', 'zenboards'),
            value: 'kanban',
            onclick: (pid) => {
                setBoardID(0);
                setProjectId(pid);
                setOpenBoardModal(true);
            },
        },
        {
            icon: scrumIcon,
            title: __('Scrum (Coming soon)', 'zenboards'),
            desc: __('Plan and track work in sprints', 'zenboards'),
            value: 'scrum',
            tag: __('Coming Soon', 'zenboards'),
            onclick: () => { },
            disabled: true,
        },
    ];

    return (
        <>
            <Flex justify="space-between" align="center" gap={1} padding=" 0 16px 8px 16px" mb={1}>
                {toggleOpen && (
                    <Text fontSize="12px" fontWeight="500" lineHeight="16px" p={1}>
                        {__('PROJECT', 'zenboards')}
                    </Text>
                )}
                {current_user_can.manage_options && (
                    <Button
                        aria-label="Add project"
                        variant="plain"
                        size="xs"
                        padding="4px"
                        minWidth="auto"
                        height="auto"
                        onClick={() => setOpenModal(true)}
                    >
                        <GoPlus />
                    </Button>
                )}
            </Flex>

            {(current_user_can.manage_options && projects.data?.length === 0) && (
                <Text fontSize="14px" fontWeight="500" lineHeight="16px" textAlign="center" padding=" 0 16px 0px 16px">
                    {__('Add projects to see the available list here.', 'zenboards')}
                </Text>
            )}

            {(!current_user_can.manage_options && projects.data?.length === 0) && (
                <Text fontSize="14px" fontWeight="500" lineHeight="16px" textAlign="center" padding=" 0 16px 0px 16px">
                    {__(`You don't have any projects assigned yet.`, 'zenboards')}
                </Text>
            )}

            <Box maxHeight="calc(100% - 182px)" overflowY="auto" padding="0px 0px 16px 16px"
                css={{
                    '&::-webkit-scrollbar': {
                        width: '4px',
                    },
                    '&::-webkit-scrollbar-track': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: "gray.600",
                        borderRadius: '24px',
                    },
                }}
            >
                {projects.data?.length > 0 && projects.data.map((project, index, array) => {
                    return (
                        <>
                            <Flex
                                alignItems="center"
                                justifyContent="space-between"
                                width="calc(100% - 16px)"
                                borderRadius="4px"
                                bg={location.pathname === `/projects/${project?.id}` ? 'var(--zenboards-primary-light)' : 'transparent'}
                                marginTop={array.length > 1 && index !== 0 ? "12px" : "0px"}
                                mb={2}
                                padding="6px 8px"
                                onClick={() => {
                                    navigate("/projects/" + project?.id)
                                    toggleProject(project?.id)
                                }}
                                _hover={{
                                    bg: location.pathname === `/projects/${project?.id}` ? 'var(--zenboards-primary-light)' : 'var(--zenboards-secondary-color)',
                                }}
                                cursor="pointer"
                            >
                                <Flex gap={2} alignItems="center">
                                    <Text 
                                        background={project?.color} 
                                        fontSize="10px" 
                                        fontWeight="600" 
                                        lineHeight="14px" 
                                        color="var(--zenboards-secondary-color)" 
                                        borderRadius="4px" boxSize="20px" 
                                        padding="3px 6px"
                                    >
                                        {reactRenderIcon(project?.icon)}
                                    </Text>

                                    {toggleOpen && (
                                        <Text fontSize="14px" fontWeight="500" lineHeight="20px">
                                            {project?.title}
                                        </Text>
                                    )}
                                </Flex>

                                <Flex gap={2} alignItems="center">
                                    <ZBMenu
                                        variant="ghost"
                                        btnStyles={{height: "auto"}}
                                        items={[
                                            {
                                                label: __('Update', 'zenboards'),
                                                value: 'update',
                                                icon: <LuPencil />,
                                                styles: { fontWeight: '600' },
                                                onClick: () => {
                                                    setId(project?.id);
                                                    setOpenModal(true);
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
                                                onClick: () => handleDelete(project?.id),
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
                                            <Button
                                                aria-label="Add project"
                                                variant="plain"
                                                size="xs"
                                                padding="4px"
                                                minWidth="auto"
                                                height="auto"
                                                outline={'none'}
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    setProjectId(project?.id)
                                                }}
                                            >
                                                <GoPlus />
                                            </Button>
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
                                                            onClick={item.value === 'kanban' ? () => item.onclick(project?.id) : item.onclick}
                                                            marginTop='6px'
                                                            disabled={item?.disabled}
                                                        >
                                                            <Flex gap='8px' alignItems="flex-start">
                                                                <Icon size="sm">{item.icon}</Icon>
                                                                <Flex direction="column">
                                                                    <Text
                                                                        as="span"
                                                                        color="var(--zenboards-font-black)"
                                                                        font-size="14px"
                                                                        fontWeight="500"
                                                                        lineHeight="20px"
                                                                    >
                                                                        {item.title}
                                                                        {item?.tag && (
                                                                            <MarketingTag
                                                                                tag={item.tag}
                                                                            />
                                                                        )}
                                                                    </Text>
                                                                    <Text
                                                                        as="span"
                                                                        color="var(--zenboards-font-color)"
                                                                        fontSize="12px"
                                                                        fontWeight="400"
                                                                        lineHeight="16px"
                                                                    >
                                                                        {item?.desc}
                                                                    </Text>
                                                                </Flex>
                                                            </Flex>
                                                        </Menu.Item>
                                                    ))}
                                                </Menu.Content>
                                            </Menu.Positioner>
                                        </Portal>
                                    </Menu.Root>
                                </Flex>
                            </Flex>

                            <FolderMap
                                openProjects={openProjects}
                                project={project}
                                setProjectId={setProjectId}
                                setOpenBoardModal={setOpenBoardModal}
                                setFolderId={setFolderId}
                                setOpenFolderModal={setOpenFolderModal}
                                toggleFolder={toggleFolder}
                                openFolders={openFolders}
                                setBoardID={setBoardID}
                            />
                        </>
                    )
                })}
            </Box>

            {openFolderModal && (
                <CreateFolder
                    openModal={openFolderModal}
                    onRequestClose={closeFolderModal}
                    project_id={projectId}
                    id={folderId}
                />
            )}

            {openBoardModal && (
                <CreateBoard
                    isOpen={openBoardModal}
                    onRequestClose={() => {
                        setOpenBoardModal(false);
                        setFolderId(null);
                        setProjectId(null);
                    }}
                    project_id={projectId}
                    folder_id={folderId}
                    id={boardID}
                />
            )}
        </>
    );
};

export default ProjectMenus;
