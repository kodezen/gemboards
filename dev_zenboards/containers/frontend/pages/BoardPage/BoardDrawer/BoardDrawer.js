import React from 'react';
import { __ } from '@wordpress/i18n';
import ZbDrawer from '@ZComponents/Drawer';
import AddBoardDrawerInner from './AddBoardDrawerInner';
import { Button } from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { useDispatch } from 'react-redux';
import { openBoardDrawer } from '@ZRedux/slices/BoardSlice/BoardSlice';

const BoardDrawer = ({
    openDrawer,
    setOpenDrawer,
}) => {
    const { handleSubmit, isSubmitting } = useFormikContext()
    const dispatch = useDispatch();
    console.log({openDrawer});
    return (
        <ZbDrawer
            title="Add new board"
            isOpen={openDrawer}
            onClose={() => {
                dispatch(openBoardDrawer(false));
                setOpenDrawer(false)
            }}
            footerButtons={
                <>
                    <Button
                        variant="outline"
                        onClick={() => setOpenDrawer(false)}>
                        {__("Cancel", "zenboards")}
                    </Button>
                    <Button
                        bg="var(--zenboards-primary-color)"
                        onClick={handleSubmit}
                        loading={isSubmitting}
                        disabled={isSubmitting}
                        variant={isSubmitting ? 'disabled' : 'solid'}
                    >
                        {__("Add Board", "zenboards")}
                    </Button>
                </>
            }
        >
            <AddBoardDrawerInner />
        </ZbDrawer>
    );
};

export default BoardDrawer;