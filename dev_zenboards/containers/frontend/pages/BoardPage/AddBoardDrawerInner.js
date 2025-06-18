import { Field, Input, Textarea } from "@chakra-ui/react";


const AddBoardDrawerInner = () => {
    return (
        <>
            <Field.Root>
                <Field.Label>Name</Field.Label>
                <Input placeholder="Development Team" />
                <Field.Label>Type</Field.Label>
                <Input placeholder="Type" />
                <Field.Label>
                    Description <span style={{ fontWeight: 'normal', fontSize: '0.875rem' }}>(optional)</span>
                </Field.Label>
                <Textarea placeholder="Add More details description..." />
            </Field.Root>
        </>
    );
};

export default AddBoardDrawerInner;