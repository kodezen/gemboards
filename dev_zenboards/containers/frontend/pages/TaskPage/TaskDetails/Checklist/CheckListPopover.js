//custom pop over it will be updated after created pop over components
import {
    Box,
    Input,
    Button,
    Field,
    CloseButton,
} from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { useFormikContext } from "formik";
const CheckListPopover = ({
    isOpen,
    onClose,
    cardData
}) => {
    if (!isOpen) return null;
    const {setFieldValue, handleSubmit}= useFormikContext();

    return (
        <Box
            position="absolute"
            top="62%"
            left="0"
            w="250px"
            bg="white"
            boxShadow="lg"
            borderRadius="md"
            p="16px"
            zIndex="9999"
            border="1px solid"
            borderColor="gray.200"
        >
            <CloseButton
                position="absolute"
                top="0"
                right="2px"
                onClick={onClose}
                zIndex="1"
            />
            <Field.Root mb="12px" required>
                <Field.Label>
                    {__('Title', 'zenboards')} <Field.RequiredIndicator />
                </Field.Label>
                <Input
                    name="checklist_label"
                    placeholder={__('Enter Title Here', 'zenboards')}
                    onChange={(e) => {
                        setFieldValue("checklist_label", e.target.value);
                        setFieldValue("board_id", cardData.board_id)
                        setFieldValue("column_id", cardData.column_id)
                        setFieldValue("task_id", cardData.task_id)
                    }}
                />
            </Field.Root>
            <Button
                onClick={()=>{
                    handleSubmit();
                    onclose();
                }}
                bg="var(--zenboards-primary-color)">
                {__('Save', 'zenboards')}
            </Button>
        </Box>
    );
};
export default CheckListPopover;