import React from 'react';
import { __ } from '@wordpress/i18n';
import ReactFormikModal from '@ZBComponents/Modal/ReactFormikModal';
import CreateBoardFormInner from './CreateBoardFormInner';
import { current_user_id, initialColumnData } from '@ZBUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { createBoard, updateBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { createColumn } from '@ZBRedux/slices/BoardSlice/columns/columns';
import { addMemberToBoard } from '@ZBRedux/slices/BoardSlice/boardMember/boardMember';

const CreateBoard = ({ onRequestClose, isOpen, project_id, folder_id, id = null }) => {
  const boards = useSelector(state => state.boards);
  console.log("CreateBoard", {folder_id});

  const dispatch = useDispatch();

  const onSubmitHandler = (values, action) => {
    if (id || values.board_id) {
      const boardId = id || values.board_id;
      const updateData = {
        ...values,
        // id: boardId,
        id: Number(boardId),
        board_id: Number(boardId),
      };

      dispatch(updateBoard(updateData))
        .then(() => {
          action.setSubmitting(false);
          action.setValues({})
          onRequestClose();
        });
    } else {
      dispatch(createBoard(values))
        .then(async ({ payload }) => {
          await dispatch(addMemberToBoard({ board_id: payload.board_id, user_id: current_user_id }));
          const columns = initialColumnData();
          await Promise.all(
            columns.map(col =>
              dispatch(createColumn({ ...col, board_id: payload.board_id }))
            )
          );
        })
        .finally(() => {
          action.setSubmitting(false);
          action.resetForm();
          onRequestClose();
        });
    }
  };

  const getInitialValues = (id = null, data = null) => {
    if (id && data) {
      const boardData = data.find((item) => parseInt(item?.board_id) === parseInt(id));
      console.log("CreateBoard", {boardData});
      if (boardData) {
        return {
          id: boardData.board_id,
          board_id: boardData.board_id,
          board_title: boardData.board_title || '',
          board_slug: boardData.board_slug || '',
          board_type: boardData.board_type || 'kanban',
          board_icon_color: boardData.icon_color || boardData.board_icon_color || '',
          board_icon_bg_color: boardData.board_icon_bg_color || '',
          description: boardData.description || '',
          owner_id: boardData.owner_id || current_user_id,
          project_id: boardData.project_id || project_id,
          folder_id: boardData.folder_id || folder_id,
          board_assignee: boardData.board_assignee || [],
          member_count: boardData.member_count || 0,
          is_private: boardData.is_private || false
        };
      }
    }

    return {
      id: 0,
      board_id: 0,
      board_title: '',
      board_slug: '',
      board_type: 'kanban',
      board_icon_color: '',
      board_icon_bg_color: '',
      description: '',
      owner_id: current_user_id,
      project_id,
      folder_id,
      board_assignee: [],
      member_count: 0,
      is_private: false
    };
  };

  return (
    <ReactFormikModal
      title={__(id ? 'Update Board' : 'Create Board', 'zenboards')}
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      submitButtonLabel={__(id ? 'Update' : 'Create', 'zenboards')}
      suffix="create-board"
      size="small"
      formik={{
        enableReinitialize: true,
        initialValues: getInitialValues(id, boards.data),
        onSubmit: onSubmitHandler,
      }}
    >
      <CreateBoardFormInner />
    </ReactFormikModal>
  );
};

export default CreateBoard;
