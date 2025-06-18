import { Field, Input, Textarea } from "@chakra-ui/react";
import { useFormikContext } from "formik";


const AddBoardDrawerInner = () => {
    const {setFieldValue} = useFormikContext();
    return (
        <>
            <Field.Root>
                <Field.Label>Name</Field.Label>
                <Input
                    placeholder="Development Team"
                    name="title"
                    isRequired
                    onBlur={(e) => {
                        setFieldValue('title', e.target.value);
                        setFieldValue('slug', e.target.value.toLowerCase().replace(/\s+/g, '-'));
                    }}
                    />
                <Field.Label>Type</Field.Label>
                <Input 
                placeholder="Type" 
                name="board_type" 
                onBlur={(e) => setFieldValue('board_type', e.target.value)}
                />
                <Field.Label>
                    Description <span style={{ fontWeight: 'normal', fontSize: '0.875rem' }}>(optional)</span>
                </Field.Label>
                <Textarea
                 placeholder="Add More details description..." 
                 name="description" 
                 onBlur={(e) => setFieldValue('description', e.target.value)}
                 />
            </Field.Root>
        </>
    );
};

export default AddBoardDrawerInner;