//custom pop over it will be updated after created pop over components
import {
    Box,
    Input,
    Button,
    Field,
    CloseButton,
} from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { addCheckListInCard } from "@ZRedux/slices/BoardSlice/checkList/checkList";
import { useFormikContext } from "formik";
import { useState } from "react";
import { useDispatch } from "react-redux";

const CheckListPopover = ({
    isOpen,
    onClose,
    cardData
}) => {
    if (!isOpen) return null;

    const [label, setLabel] = useState("");
    const dispatch = useDispatch();
    console.log({ cardData });

    const handleAddChecklistItem = () => {
        const checklistData = {
            task_id: cardData.task_id,
            label: label,
            board_id: cardData.board_id,
            column_id: cardData.column_id,
        };

        dispatch(addCheckListInCard(checklistData));
        setLabel("");
        onClose();
    };

    return (
        <Box
            position="absolute"
            top="272px"
            right="65px"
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
                    name="label"
                    placeholder={__('Enter Title Here', 'zenboards')}
                    onChange={(e) => setLabel(e.target.value)}
                />
            </Field.Root>

            <Button
                onClick={handleAddChecklistItem}
                bg="var(--zenboards-primary-color)">
                {__('Save', 'zenboards')}
            </Button>
        </Box>
    );
};
export default CheckListPopover;