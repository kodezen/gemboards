import { Button, Input } from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import ReactModal from "@ZComponents/Modal/ReactModal";
import { Field } from "formik";


const CheckListPopover = ({
    isOpen,
    onclose
}) => {
    return (
        <ReactModal
            isOpen={isOpen}
            onRequestClose={onclose}
        >
            {/* <Input placeholder="Enter Title Here" /> */}
         
                <label>
                    Title
                </label>
                <Input placeholder="Enter Title Here" />
          
            <Button>Save</Button>
        </ReactModal>
    );
};

export default CheckListPopover;