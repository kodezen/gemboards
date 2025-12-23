import { useEffect, useState } from "react";
import {
    Input,
    Button,
    Flex,
    Text,
} from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { makeRequestPro } from "@ZBUtils/helper";
import { useFormikContext } from "formik";
import ZenBoardsTooltip from "@ZBComponents/ZenBoardsTooltip/index.js";
import { GoPlus } from "react-icons/go";
import CheckListPopover from "./CheckListPopover";

const Checklist = ({ isOpenChecklistPopover, setOpenChecklistPopover }) => {
    const [labelData, setLabelData] = useState("");
    const [showPlaceGroupHolder, setShowPlaceGroupHolder] = useState(false);
    const [checkListData, setCheckListData] = useState([]);
    const [showPlaceHolder, setShowPlaceHolder] = useState(false);
    const { values } = useFormikContext();

    const handleAddChecklistGroup = () => {
        makeRequestPro('create_checklist_group', {
            label: labelData,
            card_id: values?.id
        }).then(res => {
            if (res) {
                setCheckListData(prev => [...prev, {
                    ...res,
                    items: []
                }])
                setShowPlaceHolder(res.id);
            }
            setShowPlaceGroupHolder(false);
            setOpenChecklistPopover(false);
            setLabelData("")
        })
    }

    const fetchCheckListGroup = () => {
        makeRequestPro('fetch_checklist_group', {
            card_id: values?.id
        }).then(res => {
            setCheckListData(res);
        })
    }

    useEffect(() => {
        fetchCheckListGroup();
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
                <CheckListPopover
                    checkListData={checkListData}
                    setCheckListData={setCheckListData}
                    isOpenChecklistPopover={isOpenChecklistPopover}
                    setOpenChecklistPopover={setOpenChecklistPopover}
                    labelData={labelData}
                    setLabelData={setLabelData}
                    showPlaceHolder={showPlaceHolder}
                    setShowPlaceHolder={setShowPlaceHolder}
                />
            )}

            {(showPlaceGroupHolder || isOpenChecklistPopover) && (
                <Flex alignItems={'center'} gap={'8px'} border="1px solid var(--zenboards-primary-color)" borderRadius="4px">
                    <Input
                        autoFocus
                        size="sm"
                        value={labelData}
                        placeholder={__("Enter Group Label", 'zenboards')}
                        outline={'none'}
                        onChange={(e) => {
                            setLabelData(e.target.value)
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleAddChecklistGroup();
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
                            setShowPlaceGroupHolder(true);
                            handleAddChecklistGroup();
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

export default Checklist;
