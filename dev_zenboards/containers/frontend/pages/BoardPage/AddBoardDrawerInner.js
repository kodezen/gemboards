import { Field, Input, Textarea } from "@chakra-ui/react";
import Select from 'react-select'

import './styles.scss';


const options = [
    { value: 'kanban_board', label: 'Kanban Board' },
    { value: 'serum_board', label: 'Serum Board ' },
]

const AddBoardDrawerInner = () => {
    return (
        <>
            <Field.Root>
                <Field.Label>Name</Field.Label>
                <Input placeholder="Development Team" />
                <Field.Label>
                    Type
                </Field.Label>
                <Select
                    options={options} />
                <Field.Label>
                    Description <span style={{ fontWeight: 'normal', fontSize: '0.875rem' }}>(optional)</span>
                </Field.Label>
                <Textarea placeholder="Add More details description..." />
            </Field.Root>
        </>
    );
};

export default AddBoardDrawerInner;