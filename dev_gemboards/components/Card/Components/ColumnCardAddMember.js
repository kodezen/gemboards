import React from 'react';
import { __ } from '@wordpress/i18n';
import SelectAndAddMembers from '@GemBoardsComponents/SelectAndAddMembers';
import { Avatar, AvatarGroup, Button, Icon } from '@chakra-ui/react';
import { RiCloseLargeLine } from 'react-icons/ri';
import { plugin_root_url } from '@GemBoardsUtils/helper';
import { useFormikContext } from 'formik';
import { useDispatch } from 'react-redux';
import { removeMemberFromCard } from '@GemBoardsRedux/slices/BoardSlice/cardMember/cardMember';
import { FiUserPlus } from 'react-icons/fi';

const ColumnCardAddMember = ({ hasAssignees, disableAssigneeEdit, handleRemoveMember, btnStyles, height, kanbanTabGridView, projectID, boardType }) => {
    const { setFieldValue, values } = useFormikContext();
    const dispatch = useDispatch();

    return (
        <SelectAndAddMembers
            btnTitle={
                <>
                    {hasAssignees ? (
                        <>
                            <AvatarGroup size="xs" stacking="last-on-top" cursor="pointer">
                                {values?.assignees.slice(0, 2).map((item) => (
                                    <Avatar.Root key={item.name || item.id} className="gemboards-avatar" boxSize="24px">
                                        <Avatar.Fallback name={item.name || item.id} />
                                        <Avatar.Image
                                            src={
                                                item?.avatar
                                                    ? item?.avatar
                                                    : plugin_root_url + "/assets/images/avatar_placeholder.png"
                                            }
                                            boxSize="24px"
                                        />
                                        {!disableAssigneeEdit && (
                                            <Button
                                                position="absolute"
                                                top="-4px"
                                                left="-4px"
                                                bg="red"
                                                color="#fff"
                                                borderRadius="50%"
                                                padding="2px"
                                                width="auto"
                                                minWidth="auto"
                                                height="auto"
                                                border={'1px solid var(--gemboards-border-color)'}
                                                className='gemboards-avatar-btn'
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    dispatch(
                                                        removeMemberFromCard({
                                                            board_id: values?.board_id,
                                                            column_id: values?.column_id,
                                                            card_id: values?.id,
                                                            user_id: item.id,
                                                            board_type: boardType
                                                        })
                                                    );
                                                }}
                                            >
                                                <Icon as={RiCloseLargeLine} color="#fff" boxSize="8px" />
                                            </Button>
                                        )}
                                    </Avatar.Root>
                                ))}
                                {values?.assignees.length > 2 && (
                                    <Avatar.Root boxSize="24px">
                                        <Avatar.Fallback>+{values?.assignees.length - 2}</Avatar.Fallback>
                                    </Avatar.Root>
                                )}
                            </AvatarGroup>
                        </>
                    ) : (
                        <Icon as={FiUserPlus} boxSize="16px" />
                    )}
                </>
            }
            btnIcon=""
            btnStyles={btnStyles}
            btnBorder='1px solid transparent'
            assignees={values?.assignees}
            addAction={(member) => {
                const members = values?.assignees;
                setFieldValue("assignees", [...members, member])
            }}
            removeAction={(member) => {
                const members = (values?.assignees || []).filter(item => Number(item.id) !== Number(member.id))
                setFieldValue("assignees", members)
            }}
            height={height}
            projectID={projectID}
        />
    );
};

export default ColumnCardAddMember;
