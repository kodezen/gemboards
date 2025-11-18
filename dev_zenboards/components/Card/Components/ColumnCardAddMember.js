import React from 'react';
import { __ } from '@wordpress/i18n';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import { Avatar, AvatarGroup, Button, Icon } from '@chakra-ui/react';
import { RiCloseLargeLine } from 'react-icons/ri';
import { updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { MdPersonAddAlt1 } from 'react-icons/md';
import { plugin_root_url } from '@ZBUtils/helper';

const ColumnCardAddMember = ({ hasAssignees, values, disableAssigneeEdit, handleRemoveMember, cardData, dispatch }) => {
    return (
        <SelectAndAddMembers
            btnTitle={
                <>
                    {hasAssignees ? (
                        <AvatarGroup
                            size="xs"
                            stacking="last-on-top"
                            onClick={() => setOpenAddMembers(true)}
                            cursor="pointer"
                        >
                            {values.assignee.map((item) => (
                                <Avatar.Root
                                    key={item.name || item.id}
                                    className="zenboards-avatar"
                                    boxSize={6}
                                    size="xs"
                                    cursor="pointer"
                                >
                                    <Avatar.Fallback name={item.name || item.id} />
                                    <Avatar.Image
                                        src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"}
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
                                            border={'1px solid var(--zenboards-border-color)'}
                                            className='zenboards-avatar-btn'
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleRemoveMember(item);
                                            }}
                                        >
                                            <Icon as={RiCloseLargeLine} color='#fff' boxSize="8px" />
                                        </Button>
                                    )}
                                </Avatar.Root>
                            ))}
                        </AvatarGroup>
                    ) : (
                        <MdPersonAddAlt1 />
                    )}
                </>
            }
            btnIcon=""
            btnBorder='1px solid transparent'
            assignees={values?.assignee}
            addAction={(member) => {
                dispatch(updateCard({
                    ...cardData,
                    assignee: [...(values?.assignee || []), member]
                }));
            }}
            removeAction={(member) => {
                dispatch(updateCard({
                    ...cardData,
                    assignee: (values?.assignee || []).filter(item => Number(item.id) !== Number(member.id))
                }));
            }}
        />
    );
};

export default ColumnCardAddMember;
