import React from 'react';
import { __ } from '@wordpress/i18n';
import ZbDrawer from '@ZComponents/Drawer';
import AddBoardDrawerInner from './AddBoardDrawerInner';
import { Button } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { getInitialValue } from './helper';
import { useDispatch, useSelector } from 'react-redux';
import { createBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';

const BoardDrawer = ({
    openDrawer,
    setOpenDrawer,
}) => {
    const { handleSubmit, isSubmitting } = useFormikContext()

    return (
        <ZbDrawer
            title="Add new board"
            isOpen={openDrawer}
            onClose={() => setOpenDrawer(false)}
            footerButtons={
                <>
                    <Button
                        variant="outline"
                        onClick={() => setOpenDrawer(false)}>
                        Cancel
                    </Button>
                    <Button
                        bg="var(--zenboards-primary-color)"
                        onClick={handleSubmit}
                        loading={isSubmitting}
                        disabled={isSubmitting}
                        variant={isSubmitting ? 'disabled' : 'solid'}
                    >
                        Add Board
                    </Button>
                </>
            }
        >
            <AddBoardDrawerInner />
        </ZbDrawer>
    );
};

export default BoardDrawer;