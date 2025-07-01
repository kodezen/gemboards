import { Field, Input, Textarea, HStack, Flex } from "@chakra-ui/react";
import { __ } from '@wordpress/i18n';
import Dropdown from "@ZComponents/Dropdown";
import { useFormikContext } from "formik";

const options = [
    { value: 'kanaban', label: 'Kanaban Board' },
    { value: 'scrum', label: 'Scrum Board' },
    { value: 'another', label: 'Another Board' },
]

const AddBoardDrawerInner = () => {
    const { setFieldValue, values } = useFormikContext();
    return (
        <Flex flexDirection="column" gap="12px" width="full">
            <Field.Root required>
                <Field.Label>{__('Name', 'zenboards')} <Field.RequiredIndicator /></Field.Label>
                <Input
                    placeholder="Development Team"
                    name="board_title"
                    defaultValue={values?.board_title}
                    isRequired
                    onBlur={(e) => {
                        setFieldValue('board_title', e.target.value);
                        setFieldValue('board_slug', e.target.value.toLowerCase().replace(/\s+/g, '-'));
                    }}
                />
            </Field.Root>
            <Dropdown
                name="board_type"
                label="Type"
                placeholder='Select Board'
                options={options}
                width="100%"
                isMulti={false}
                isRequired={true}
                _defaultValue={values.board_type}
            />
            <Field.Root>
                <Field.Label>
                   {__('Description', 'zenboards')} <span style={{ fontWeight: 'normal', fontSize: '0.875rem' }}>(optional)</span>
                </Field.Label>
                <Textarea
                    placeholder="Add More details description..."
                    name="description"
                    onBlur={(e) => setFieldValue('description', e.target.value)}
                />
            </Field.Root>
        </Flex>
    );
};

export default AddBoardDrawerInner;