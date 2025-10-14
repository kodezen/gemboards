import React from 'react';
import { __ } from '@wordpress/i18n';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import CreateBoardFormInner from './FormInner/CreateBoardFormInner';
import { current_user_id, initialColumnData } from '@ZUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { createBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { createColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { addMemberToBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';

const CreateBoard = ({ onRequestClose, isOpen, project_id, folder_id, id = null }) => {
  const boards = useSelector(state => state.boards);

  const dispatch = useDispatch();

  const onSubmitHandler = (values, action) => {
    dispatch(createBoard(values))
      .then(async({payload}) => {
        if (values?.board_id) return payload;
        const columns = initialColumnData();
        await Promise.all(
          columns.map(col =>
            dispatch(createColumn({ ...col, board_id: payload.board_id }))
          )
        );

        await dispatch(addMemberToBoard({ board_id: payload.board_id, user_id: current_user_id }));
      })
      .finally(() => {
        action.setSubmitting(false);
        onRequestClose();
      })
  };

  const getInitialValues = (id = null, data = null) => {
    if (id && data) {
      data = data.find((item) => parseInt(item?.board_id) === parseInt(id));
      return data;
    }
    return {
      id: 0,
      board_title: '',
      board_slug: '',
      board_type: '',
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
      title={__('Create Board', 'zenboards')}
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      submitButtonLabel={__('Create', 'zenboards')}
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
