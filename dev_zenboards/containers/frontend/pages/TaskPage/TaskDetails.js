import React from 'react';
import { __ } from '@wordpress/i18n';
import Modal from '@ZComponents/Modal/Modal';

const TaskDetails = ({
    isOpen,
    setIsOpen,
    card
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title={__(card.title, "zenboards")}
            size='cover'
        >

        </Modal>
    );
};

export default TaskDetails;