import { Field, Input, Textarea, HStack, Flex } from "@chakra-ui/react";
import { CustomOption, CustomSingleValue, PriorityPlaceholder } from "@GemBoardsComponents/ZenSelect";
import { useFormikContext } from "formik";
import Select from 'react-select';
import { __ } from '@wordpress/i18n';

const options = [
    { value: 'kanban', label: 'Kanban Board' },
    { value: 'scrum', label: 'Scrum Board' },
    { value: 'another', label: 'Another Board' },
]

const AddBoardDrawerInner = () => {
    const { setFieldValue, values } = useFormikContext();
    return (
        <Flex flexDirection="column" gap="12px" width="full">
            <Field.Root required>
                <Field.Label>{__('Name', 'gemboards')}<Field.RequiredIndicator /></Field.Label>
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
            <Field.Root required>
                <Field.Label>{__('Type', 'gemboards')} <Field.RequiredIndicator /></Field.Label>
                <Select
                    name="board_type"
                    options={options}
                    placeholder={__('Priority', 'gemboards')}
                    className="gemboards-select gemboards-select--width-full"
                    classNamePrefix="gemboards-select"
                    components={{
                        Option: CustomOption,
                        SingleValue: CustomSingleValue,
                        Placeholder: PriorityPlaceholder
                    }}
                    defaultValue={options.find(opt => opt.value === values?.board_type)}
                    onChange={(e) => setFieldValue('board_type', e.value)}
                />
            </Field.Root>
            <Field.Root>
                <Field.Label>
                    Description <span style={{ fontWeight: 'normal', fontSize: '0.875rem' }}>(optional)</span>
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