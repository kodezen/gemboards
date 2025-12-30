import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import ZBChakraModal from '@GemBoardsComponents/Modal/ZBChakraModal';
import CreateBoardFormInner from './CreateBoardFormInner';
import { current_user_id } from '@GemBoardsUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { createBoard, getBoard, updateBoard } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice';
import { fetchMenus, updateMenuBoard } from '@GemBoardsRedux/slices/menuSlice/menuSlice';

const CreateBoard = ({ onRequestClose, isOpen, project_id, folder_id, id = null, boardType = 'kanban' }) => {
  const boards = useSelector(state => state.boards);
  const allBoards = [...boards?.data, ...boards?.scrumBoards]

  useEffect(() => {
      if(id && !allBoards.find(item => Number(item.id) === Number(id))) {
        dispatch(getBoard({boardId: id}))
      }
    }, [id])

  const dispatch = useDispatch();

  const onSubmitHandler = (values, actions) => {
    if (!values?.board_title || !values?.board_title.trim() === "") {
      dispatch(
        showNotification({
          message: __('Board name is required', 'gemboards'),
          isShow: true,
          type: 'error',
        })
      );
      actions.setSubmitting(false);
      return;
    }
    
    if (id || values.board_id) {
      const boardId = id || values.board_id;
      const updateData = {
        ...values,
        id: Number(boardId),
        board_id: Number(boardId),
      };

      dispatch(updateBoard(updateData))
        .then(() => {
          dispatch(updateMenuBoard(updateData))
          actions.setValues({});
          actions.setSubmitting(false);
          onRequestClose();
        })
        .catch(() => {
          actions.setSubmitting(false);
        });
    } else {
      dispatch(createBoard(values))
        .then(() => {
          dispatch(fetchMenus());
          actions.setValues({});
          actions.setSubmitting(false);
          onRequestClose();
        })
        .catch(() => {
          actions.setSubmitting(false);
        });
    }
  };

  const getInitialValues = (id = null, data = null) => {
    if (id && data) {
      const boardData = data.find((item) => parseInt(item?.id) === parseInt(id));
      if (boardData) {
        return {
          id: boardData.id,
          board_id: boardData.id,
          board_title: boardData.title || '',
          board_slug: boardData.slug || '',
          board_type: boardData.board_type || boardType,
          board_icon_color: boardData?.icon_color || boardData?.board_icon_color || '',
          board_icon_bg_color: boardData.board_icon_bg_color || '',
          description: boardData.description || '',
          owner_id: boardData.owner_id,
          project_id: boardData.project_id,
          folder_id: boardData.folder_id,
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
      board_type: boardType,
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

  const boardCreateLabel = id ? __('Update Board', 'gemboards') : __('Create Board', 'gemboards');

  const submitBoardLabel = id ? __('Update', 'gemboards') : __('Create', 'gemboards');

  return (
    <ZBChakraModal
      label={boardCreateLabel}
      open={isOpen}
      onOpenChange={onRequestClose}
      formik={{
        enableReinitialize: true,
        initialValues: getInitialValues(id, allBoards),
        onSubmit: onSubmitHandler,
      }}
      submitButtonLabel={submitBoardLabel}
      disableSubmit={values => !values?.board_title}
      disableContent={__('Board name is required', 'gemboards')}
      suffix="create-board"
    >
      <CreateBoardFormInner />
    </ZBChakraModal>
  );
};

export default CreateBoard;

// .then(async ({ payload }) => {
//   await dispatch(addMemberToBoard({ board_id: payload.board_id, user_id: current_user_id }));
//   const columns = initialColumnData();
//   await Promise.all(
//     columns.map(col =>
//       dispatch(createColumn({ ...col, board_id: payload.board_id }))
//     )
//   );
// })
