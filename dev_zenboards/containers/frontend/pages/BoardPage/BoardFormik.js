import React from 'react';
import { __ } from '@wordpress/i18n';
import ZbDrawer from '@ZComponents/Drawer';
import AddBoardDrawerInner from './AddBoardDrawerInner';
import { Button } from '@chakra-ui/react';
import { Formik } from 'formik';
import { getInitialValue } from './helper';
import { useDispatch, useSelector } from 'react-redux';
import { createBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';

const BoardFormik = ({
    openDrawer,
    setOpenDrawer,
}) => {
    const boards = useSelector((state) => state.boards);
    const [id, setId] = React.useState(null);

    const dispatch = useDispatch();
    
    return (
        <Formik
        enableReinitialize={true}
            initialValues={getInitialValue(id, boards.data)}
            onSubmit={(values, { setSubmitting, resetForm }) => {
                delete values.description; // Remove description for test purpose

                if (!id) {
                    dispatch(createBoard(values)).then(({ payload }) => {
                        if (payload?.success) {
                            setId(payload.data.id);
                            setOpenDrawer(false);
                            resetForm();
                        } 
                    }).finally(() => {
                        setSubmitting(false);
                    });
                }


                // Handle form submission logic here
                console.log('Form submitted with values:', values);
                setSubmitting(false);
                // resetForm();
                // setOpenDrawer(false);
            }}
        >
            {({ handleSubmit, isSubmitting }) => (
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
            )}
        </Formik>
    );
};

export default BoardFormik;