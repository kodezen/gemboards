import React from 'react';
import { __ } from '@wordpress/i18n';
import ZBDrawer from '@GemBoardsComponents/Chakra/GemBoardDrawer';
import AddBoardDrawerInner from './AddBoardDrawerInner';
import { Button } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { openBoardDrawer } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';
import { useDispatch, useSelector } from 'react-redux';

const BoardDrawer = () => {
    const { handleSubmit, isSubmitting } = useFormikContext();
    const { isDrawerOpen } = useSelector((state) => state.boards);
    const dispatch = useDispatch();

    return (
        <ZBDrawer
            key={`board-drawer-${isDrawerOpen ? 'open' : 'closed'}`}
            title={__('Add New Board', 'gemboards')}
            open={isDrawerOpen}
            close={() => dispatch(openBoardDrawer(false))}
            footerButtons={
                <>
                    <Button
                        variant="outline"
                        onClick={() => dispatch(openBoardDrawer(false))}>
                        {__('Cancel', 'gemboards')}
                    </Button>
                    <Button
                        bg="var(--gemboards-primary-color)"
                        onClick={handleSubmit}
                        loading={isSubmitting}
                        disabled={isSubmitting}
                        variant={isSubmitting ? 'disabled' : 'solid'}
                    >
                        {__('Add Board', 'gemboards')}
                    </Button>
                </>
            }
        >
            <AddBoardDrawerInner />
        </ZBDrawer>
    );
};

export default BoardDrawer;