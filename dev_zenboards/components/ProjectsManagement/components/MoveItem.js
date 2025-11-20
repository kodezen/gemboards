import { Box, Flex, Icon, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { reactRenderIcon } from '@ZBComponents/IconPicker/helper';
import ReactModal from '@ZBComponents/Modal/ReactModal';
import React, { useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { folderIcon } from '../../../../assets/staticIcons';
import { updateBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { createFolder } from '@ZBRedux/slices/projectSlice/folderActions';

const MoveItem = ({ openModal, setOpenModal }) => {
  const projects = useSelector(state => state.projects.data);
  const folders = useSelector(state => state.projects.folders);
  const boards = useSelector(state => state.boards.data);
  const [openItemIds, setOpenItemIds] = useState([]);
  const dispatch = useDispatch();

  const createData = () => {
    const projectMap = {};
    const folderMap = {};
    const tree = [];

    projects.forEach(p => {
      projectMap[p.id] = {
        id: p.id,
        type: "project",
        title: p.title,
        icon: p.icon,
        folders: [],
        boards: []
      };

      tree.push(projectMap[p.id]);
    });

    folders.forEach(f => {
      folderMap[f.id] = {
        id: f.id,
        type: "folder",
        title: f.title,
        project_id: f.project_id,
        parent_id: f.parent_id,
        folders: [],
        boards: []
      };
    });

    folders.forEach(f => {
      const node = folderMap[f.id];

      if (f.parent_id) {
        folderMap[f.parent_id]?.folders.push(node);
      } else {
        projectMap[f.project_id]?.folders.push(node);
      }
    });

    boards.forEach(b => {
      const boardNode = {
        id: b.id,
        type: "board",
        title: b.title
      };

      if (b.folder_id && folderMap[b.folder_id]) {
        folderMap[b.folder_id].boards.push(boardNode);
      } else {
        projectMap[b.project_id]?.boards.push(boardNode);
      }
    });

    return tree;
  };
  const renderArray = createData();
  const currentBoard = boards.find(item => Number(item.id) === Number(openModal.openId));
  const currentFolder = folders.find(item => Number(item.id) === Number(openModal.openId));

  console.log({ openModal, renderArray })

  const handleMoveToProject = (projectID) => {
    if (openModal.itemType === 'board') {
      dispatch(updateBoard({
        id: currentBoard?.id,
        board_id: currentBoard?.id,
        board_title: currentBoard?.title,
        board_slug: currentBoard?.slug,
        board_type: currentBoard?.board_type,
        board_icon_color: currentBoard?.icon_color,
        board_icon_bg_color: currentBoard?.board_icon_bg_color,
        description: currentBoard?.description,
        owner_id: currentBoard?.owner_id,
        folder_id: currentBoard?.folder_id,
        board_assignee: currentBoard?.board_assignee,
        member_count: currentBoard?.member_count,
        is_private: currentBoard?.is_private,
        project_id: projectID
      }))
    } else {
      dispatch(createFolder({ ...currentFolder, folder_title: currentFolder?.title, project_id: projectID }))
    }
  }
  const handleMoveToFolder = (projectID, folderID) => {
    dispatch(updateBoard({
      id: currentBoard?.id,
      board_id: currentBoard?.id,
      board_title: currentBoard?.title,
      board_slug: currentBoard?.slug,
      board_type: currentBoard?.board_type,
      board_icon_color: currentBoard?.icon_color,
      board_icon_bg_color: currentBoard?.board_icon_bg_color,
      description: currentBoard?.description,
      owner_id: currentBoard?.owner_id,
      board_assignee: currentBoard?.board_assignee,
      member_count: currentBoard?.member_count,
      is_private: currentBoard?.is_private,
      project_id: projectID,
      folder_id: folderID
    }))
  }

  return (
    <ReactModal
      title={openModal.itemType === "board" ? __('Move Board', 'zenboards') : __('Move Folder', 'zenboards')}
      isOpen={openModal.isOpen}
      onRequestClose={() => setOpenModal({
        isOpen: false,
        openId: null,
        itemType: ''
      })}
      suffix="move-items"
      size="small"
      style={{
        overlay: {
          background: 'rgba(41, 42, 46, 0.28)',
          overflow: 'visible',
          display: 'flex',
          justifyContent: 'center',
          zIndex: 99999,
        },
        content: {
          inset: 'unset',
          padding: 0,
          border: 0,
          overflow: 'none',
          marginTop: '50px',
        },
      }}
    >
      <Box>
        <Text>{__("List:", "zenboards")}</Text>
        <Flex direction={'column'} gap={'8px'}>
          {renderArray.length > 0 && renderArray?.map((project) => {
            const isBoard = openModal.itemType === 'board';
            const isBoardUnderCurrentProject = isBoard && Number(currentBoard?.project_id) === Number(project.id) && Number(currentBoard?.folder_id) === 0;
            const isFolderUnderCurrentProject = !isBoard && (Number(currentFolder?.project_id) === Number(project.id));
            console.log({
              isBoard,
              isBoardUnderCurrentProject,
              isFolderUnderCurrentProject
            }, (isBoardUnderCurrentProject || isFolderUnderCurrentProject))
            return (
              <Flex direction={'column'} gap={'8px'}>
                <Flex justify={'space-between'} alignItems={'center'} onClick={() => handleMoveToProject(project.id)}>
                  <Flex alignItems={'center'} gap={'10px'}>
                    <Text
                      onClick={() => setOpenItemIds(prev => prev?.includes(project?.id) ? [...prev, project?.id] : prev.fillter(item => Number(item) === Number(project?.id)))}
                    >
                      {reactRenderIcon(project?.icon)}
                    </Text>
                    <Text>
                      {project.title}
                    </Text>
                  </Flex>
                  {(isBoardUnderCurrentProject || isFolderUnderCurrentProject) && <Icon as={FaCheck} />}
                </Flex>
                {(isBoard && project.folders.length > 0) && (
                  project.folders.map(folder => {
                    const isUnderCurrentFolder = Number(currentBoard?.project_id) === Number(project.id) && Number(currentBoard?.folder_id) === Number(folder.id);
                    return (
                      <Flex direction={'column'} gap={'8px'}>
                        <Flex justify={'space-between'} alignItems={'center'} onClick={() => handleMoveToFolder(project.id, folder.id)}>
                          <Flex alignItems={'center'} gap={'10px'}>
                            <Icon as={folderIcon} boxSize="16px" />
                            <Text>
                              {folder.title}
                            </Text>
                          </Flex>
                          {isUnderCurrentFolder && <Icon as={FaCheck} />}
                        </Flex>
                      </Flex>
                    )
                  })
                )}
              </Flex>
            )
          })}
        </Flex>
      </Box>
    </ReactModal >
  );
};

export default MoveItem;
