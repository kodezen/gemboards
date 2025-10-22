import React from 'react';
import { __ } from '@wordpress/i18n';
import ZbDrawer from '@ZBComponents/Drawer';
import AddBoardDrawerInner from './AddBoardDrawerInner';
import { Button } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { openBoardDrawer } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { useDispatch, useSelector } from 'react-redux';

const BoardDrawer = () => {
    const { handleSubmit, isSubmitting } = useFormikContext();
    const { isDrawerOpen } = useSelector((state) => state.boards);
    const dispatch = useDispatch();

    return (
        <ZbDrawer
            key={`board-drawer-${isDrawerOpen ? 'open' : 'closed'}`}
            title={__('Add New Board', 'zenboards')}
            isOpen={isDrawerOpen}
            onClose={() => dispatch(openBoardDrawer(false))}
            footerButtons={
                <>
                    <Button
                        variant="outline"
                        onClick={() => dispatch(openBoardDrawer(false))}>
                        {__('Cancel', 'zenboards')}
                    </Button>
                    <Button
                        bg="var(--zenboards-primary-color)"
                        onClick={handleSubmit}
                        loading={isSubmitting}
                        disabled={isSubmitting}
                        variant={isSubmitting ? 'disabled' : 'solid'}
                    >
                        {__('Add Board', 'zenboards')}
                    </Button>
                </>
            }
        >
            <AddBoardDrawerInner />
        </ZbDrawer>
    );
};

export default BoardDrawer;