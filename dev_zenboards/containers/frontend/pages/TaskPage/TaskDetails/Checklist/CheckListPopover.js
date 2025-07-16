import { Button, Input, Field } from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import ReactModal from "@ZComponents/Modal/ReactModal";


const CheckListPopover = ({
    isOpen,
    onclose
}) => {
    return (
        <ReactModal
            isOpen={isOpen}
            onRequestClose={onclose}
            size="small"
            title={__('Create Subtask Checklist', 'zenboards')}
        >
            <Field.Root
            mb="12px"
            required>
                <Field.Label>
                    {__('Title', 'zenboards')} <Field.RequiredIndicator />
                </Field.Label>
                <Input
                    placeholder={__('Enter Title Here', 'zenboards')}
                />
            </Field.Root>
            <Button
             bg="var(--zenboards-primary-color)"
            >
                Save
            </Button>
        </ReactModal>
    );
};

export default CheckListPopover;