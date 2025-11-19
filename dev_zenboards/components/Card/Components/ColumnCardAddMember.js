import React from 'react';
import { __ } from '@wordpress/i18n';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import { Avatar, AvatarGroup, Button, Icon } from '@chakra-ui/react';
import { RiCloseLargeLine } from 'react-icons/ri';
import { GoPlus } from 'react-icons/go';
import { plugin_root_url } from '@ZBUtils/helper';
import { useFormikContext } from 'formik';

const ColumnCardAddMember = ({ hasAssignees, disableAssigneeEdit, handleRemoveMember }) => {
    const { setFieldValue, values } = useFormikContext();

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
                            {values.assignees.map((item) => (
                                <Avatar.Root
                                    key={item.name || item.id}
                                    className="zenboards-avatar"
                                    boxSize="20px"
                                    size="xs"
                                    cursor="pointer"
                                >
                                    <Avatar.Fallback name={item.name || item.id} />
                                    <Avatar.Image
                                        src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"}
                                        boxSize="20px"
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
                        <GoPlus />
                    )}
                </>
            }
            btnIcon=""
            btnStyles={{bg: "var(--zenboards-secondary-color)", color: "var(--zenboards-font-black)", minWidth: "auto", width: "auto", borderRadius: "full"}}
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
        />
    );
};

export default ColumnCardAddMember;
