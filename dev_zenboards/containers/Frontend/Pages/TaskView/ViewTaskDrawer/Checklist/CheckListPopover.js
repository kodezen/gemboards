
import {
    Box,
    Input,
    Button,
    Field as ChakraField,
    CloseButton,
    Flex,
    Text,
} from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { makeRequest } from "@ZBUtils/helper";
import { Field, useFormikContext } from "formik";
import { useEffect, useState } from "react";
import { CiSquareCheck } from "react-icons/ci";
import Checklist from "../Checklist/index.js";

const CheckListPopover = () => {
    const [isOpenChecklistPopover, setOpenChecklistPopover] = useState(false);
    const [labelData, setLabelData] = useState("");
    const [showPlaceHolder, setShowPlaceHolder] = useState(false);
    const [checkListData, setCheckListData] = useState([]);

    const { values } = useFormikContext();
    const handleAddChecklist = () => {
        makeRequest('add_checklist_item', {
            label: labelData,
            task_id: values.task_id
        }).then(res => {
            if (res) {
                setCheckListData(prev => [...prev, res])
            }
            setShowPlaceHolder(false);
            setOpenChecklistPopover(false);
        })
    }

    const fetchCheckList = () => {
        makeRequest('get_checklist', {
            task_id: values.task_id
        }).then(res => {
            setCheckListData(res);
        })
    }
    useEffect(() => {
        fetchCheckList();
    }, [])

    return (
        <>
            <Flex justifyContent={'space-between'} alignItems={'center'} marginBottom={!!checkListData.length ? '10px' : 0}>
                <Text color="#161A1D" fontSize="14px" fontWeight="600" m="16px 0 12px 0">
                    {__("Add Checklist", "zenboards")}
                </Text>
                <Button
                    onClick={() => setOpenChecklistPopover(true)}
                    display="flex"
                    gap={1}
                    alignItems="center"
                    border="1px solid var(--zenboards-border-color)"
                    bg="var(--zenboards-primary-color)"
                    color="white"
                >
                    <CiSquareCheck /> {__("Add Checklist", "zenboards")}
                </Button>
            </Flex>
            <Box display={'flex'} flexDirection={'column'} gap={'10px'}>
                {!!checkListData.length && (
                    <Checklist
                        checkListData={checkListData}
                        setCheckListData={setCheckListData}
                    />
                )}
                {(showPlaceHolder || isOpenChecklistPopover) && (
                    <Flex alignItems={'center'} padding={'0 10px'} gap={'10px'}>
                        <Input
                            autoFocus
                            size="sm"
                            value={labelData}
                            border="1px solid var(--zenboards-border-color)"
                            outline={'none'}
                            onChange={(e) => {
                                setLabelData(e.target.value)
                            }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleAddChecklist();
                                }
                            }}
                            fontWeight="600"
                            fontSize="14px"
                            color="#161A1D"
                        />
                        <Button
                            onClick={() => {
                                setOpenChecklistPopover(false);
                                setLabelData("")
                            }}
                            bg="#FF5000">
                            {__('Cancel', 'zenboards')}
                        </Button>
                        <Button
                            onClick={() => {
                                setShowPlaceHolder(true);
                                handleAddChecklist();
                            }}
                            bg="var(--zenboards-primary-color)">
                            {__('Save', 'zenboards')}
                        </Button>
                    </Flex>
                )}
                {!!checkListData.length && (
                    <Button
                        onClick={() => setOpenChecklistPopover(true)}
                        display="flex"
                        gap={1}
                        alignItems="center"
                        border="1px solid var(--zenboards-border-color)"
                        bg="var(--zenboards-primary-color)"
                        color="white"
                        marginRight={'auto'}
                    >
                        <CiSquareCheck /> {__("Add Checklist", "zenboards")}
                    </Button>
                )}
            </Box>
        </>
    );
};
export default CheckListPopover;