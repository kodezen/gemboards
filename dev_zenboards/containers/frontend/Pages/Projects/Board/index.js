import React from 'react';
import { __ } from '@wordpress/i18n';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import CreateBoardFormInner from './FormInner/CreateBoardFormInner';
import { current_user_id } from '@ZUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { createBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';

const CreateBoard = ({ onRequestClose, isOpen, project_id, folder_id, id = null }) => {
  const boards = useSelector(state => state.boards);

  const dispatch = useDispatch();

  const onSubmitHandler = (values, action) => {
    dispatch(createBoard(values))
    .finally(() => {
      action.setSubmitting(false);
      onRequestClose();
    })
  };

  const getInitialValues = (id = null, data = null) => {
    if (id && data) {
      data = data.find((item) => parseInt(item?.id) === parseInt(id));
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
      suffix="board"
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
