import { Field, Input, Textarea, HStack, Flex } from "@chakra-ui/react";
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
                <Field.Label>Name <Field.RequiredIndicator /></Field.Label>
                <Input
                    placeholder="Development Team"
                    name="title"
                    defaultValue={values?.title}
                    isRequired
                    onBlur={(e) => {
                        setFieldValue('title', e.target.value);
                        setFieldValue('slug', e.target.value.toLowerCase().replace(/\s+/g, '-'));
                    }}
                />
            </Field.Root>
            <Field.Root required>
                <Field.Label>Type <Field.RequiredIndicator /></Field.Label>
                <Dropdown
                    name="board_type"
                    placeholder='Select Board'
                    options={options}
                    width="100%"
                    isMulti={false}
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