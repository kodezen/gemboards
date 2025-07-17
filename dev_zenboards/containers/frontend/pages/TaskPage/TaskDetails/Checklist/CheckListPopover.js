//custom pop over it will be updated after created pop over components
import {
    Box,
    Input,
    Button,
    Field,
    CloseButton,
} from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";

const CheckListPopover = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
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
                <Input placeholder={__('Enter Title Here', 'zenboards')} />
            </Field.Root>

            <Button  onClick={onClose} bg="var(--zenboards-primary-color)">
                {__('Save', 'zenboards')}
            </Button>
        </Box>
    );
};
export default CheckListPopover;