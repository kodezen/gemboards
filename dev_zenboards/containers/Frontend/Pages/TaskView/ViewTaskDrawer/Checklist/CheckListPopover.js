import { useEffect, useState } from "react";
import {
    Input,
    Button,
    Flex,
    Text,
} from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { makeRequest } from "@ZBUtils/helper";
import { useFormikContext } from "formik";
import Checklist from "../Checklist/index.js";
import ZenBoardsTooltip from "@ZBComponents/ZenBoardsTooltip/index.js";
import { GoPlus } from "react-icons/go";

const CheckListPopover = ({ isOpenChecklistPopover, setOpenChecklistPopover }) => {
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
            {!!checkListData.length && (
                <Flex alignItems="center" justifyContent="space-between" pt={4} mb={4}>
                    <Text fontSize="16px" fontWeight="500" lineHeight="24px">
                        {__("Checklist", "zenboards")}
                    </Text>

                    <ZenBoardsTooltip content={__("Add another checklist", "zenboards")} position="left">
                        <>
                            {!!checkListData.length && (
                                <Button
                                    onClick={() => setOpenChecklistPopover(true)}
                                    size="xs"
                                    bg="transparent"
                                    color="var(--zenboards-font-black)"
                                    height="auto"
                                    minWidth="auto"
                                    padding="8px"
                                    border="1px solid var(--zenboards-border-color)"
                                >
                                    <GoPlus />
                                </Button>
                            )}
                        </>
                    </ZenBoardsTooltip>
                </Flex>
            )}

            {!!checkListData.length && (
                <Checklist
                    checkListData={checkListData}
                    setCheckListData={setCheckListData}
                    isOpenChecklistPopover={isOpenChecklistPopover}
                    setOpenChecklistPopover={setOpenChecklistPopover}
                    showPlaceHolder={showPlaceHolder}
                    labelData={labelData}
                    setLabelData={setLabelData}
                />
            )}

            {(showPlaceHolder || isOpenChecklistPopover) && (
                <Flex alignItems={'center'} gap={'8px'} border="1px solid var(--zenboards-primary-color)" borderRadius="4px">
                    <Input
                        autoFocus
                        size="sm"
                        value={labelData}

                        outline={'none'}
                        onChange={(e) => {
                            setLabelData(e.target.value)
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleAddChecklist();
                            }
                        }}
                        fontWeight="500"
                        fontSize="14px"
                        color="var(--zenboards-font-black)"

                        border="none"
                        style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                    />

                    <Button
                        onClick={() => {
                            setOpenChecklistPopover(false);
                            setLabelData("")
                        }}
                        size="xs"
                        bg="transparent"
                        color="var(--zenboards-font-black)"
                        border="1px solid var(--zenboards-border-color)"
                        _hover={{ bg: "var(--zenboards-secondary-color)" }}
                        lineHeight="16px"
                        fontSize="12px"
                        fontWeight="500"
                        height="auto"
                        padding="4px 8px"
                    >
                        {__('Cancel', 'zenboards')}
                    </Button>

                    <Button
                        onClick={() => {
                            setShowPlaceHolder(true);
                            handleAddChecklist();
                        }}
                        size="xs"
                        bg="var(--zenboards-primary-color)"
                        color="#FFF"
                        lineHeight="16px"
                        fontSize="12px"
                        fontWeight="500"
                        height="auto"
                        padding="4px 8px"
                        mr="10px"
                    >
                        {__('Save', 'zenboards')}
                    </Button>
                </Flex>
            )}
        </>
    );
};

export default CheckListPopover;
