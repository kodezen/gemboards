import { Button, Flex, Spinner, Table } from '@chakra-ui/react';
import React from 'react';
import {
    primaryBtn,
    settingsContent,
} from '../../../../../../assets/scss/chakra';
import ZenTopBar from '@GemBoardsComponents/ZenTopBar';
import ZBLabel from '@GemBoardsComponents/Chakra/Label/ZBLabel';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import Checkbox from '@GemBoardsComponents/Formik/Checkbox';

const Permission = () => {
    const { values, handleSubmit, dirty, isSubmitting } = useFormikContext();

    const permissions = [
        {
            id: 1,
            key: "allow_comments",
            label: __("Allow Comments", "gemboards"),
            desc: __("Permit replying to card", "gemboards"),

            guest: (
                <Checkbox
                    name="permissions.allow_comments.guest"
                    defaultValue={values?.permissions?.allow_comments?.guest}
                    suffix="justify-center"
                />
            ),
            member: (
                <Checkbox
                    name="permissions.allow_comments.member"
                    defaultValue={values?.permissions?.allow_comments?.member}
                    suffix="justify-center"
                />
            ),
            manager: (
                <Checkbox
                    name="permissions.allow_comments.manager"
                    defaultValue={values?.permissions?.allow_comments?.manager}
                    suffix="justify-center"
                />
            ),
            admin: (
                <Checkbox
                    name="permissions.allow_comments.admin"
                    defaultValue={values?.permissions?.allow_comments?.admin}
                    suffix="justify-center"
                />
            ),
        },

        {
            id: 2,
            key: "update_projects",
            label: __("Update Projects", "gemboards"),
            desc: __("Allow to update and modify projects.", "gemboards"),

            guest: (
                <Checkbox
                    name="permissions.update_projects.guest"
                    defaultValue={values?.permissions?.update_projects?.guest}
                    suffix="justify-center"
                />
            ),
            member: (
                <Checkbox
                    name="permissions.update_projects.member"
                    defaultValue={values?.permissions?.update_projects?.member}
                    suffix="justify-center"
                />
            ),
            manager: (
                <Checkbox
                    name="permissions.update_projects.manager"
                    defaultValue={values?.permissions?.update_projects?.manager}
                    suffix="justify-center"
                />
            ),
            admin: (
                <Checkbox
                    name="permissions.update_projects.admin"
                    defaultValue={values?.permissions?.update_projects?.admin}
                    suffix="justify-center"
                />
            ),
        },

        {
            id: 3,
            key: "view_projects",
            label: __("View Projects", "gemboards"),
            desc: __("Allow viewing boards & tasks.", "gemboards"),

            guest: (
                <Checkbox
                    name="permissions.view_projects.guest"
                    defaultValue={values?.permissions?.view_projects?.guest}
                    suffix="justify-center"
                />
            ),
            member: (
                <Checkbox
                    name="permissions.view_projects.member"
                    defaultValue={values?.permissions?.view_projects?.member}
                    suffix="justify-center"
                />
            ),
            manager: (
                <Checkbox
                    name="permissions.view_projects.manager"
                    defaultValue={values?.permissions?.view_projects?.manager}
                    suffix="justify-center"
                />
            ),
            admin: (
                <Checkbox
                    name="permissions.view_projects.admin"
                    defaultValue={values?.permissions?.view_projects?.admin}
                    suffix="justify-center"
                />
            ),
        },

        {
            id: 4,
            key: "manage_tasks",
            label: __("Manage Tasks", "gemboards"),
            desc: __("Allow creating, updating and deleting tasks.", "gemboards"),

            guest: (
                <Checkbox
                    name="permissions.manage_tasks.guest"
                    defaultValue={values?.permissions?.manage_tasks?.guest}
                    suffix="justify-center"
                />
            ),
            member: (
                <Checkbox
                    name="permissions.manage_tasks.member"
                    defaultValue={values?.permissions?.manage_tasks?.member}
                    suffix="justify-center"
                />
            ),
            manager: (
                <Checkbox
                    name="permissions.manage_tasks.manager"
                    defaultValue={values?.permissions?.manage_tasks?.manager}
                    suffix="justify-center"
                />
            ),
            admin: (
                <Checkbox
                    name="permissions.manage_tasks.admin"
                    defaultValue={values?.permissions?.manage_tasks?.admin}
                    suffix="justify-center"
                />
            ),
        },
    ];

    return (
        <Flex {...settingsContent}>
            <ZenTopBar
                isStickyScroll={true}
                title={__("Permissions", "gemboards")}
                subtitle={__("Manage Permissions", "gemboards")}
                rightContent={
                    <Button {...primaryBtn} loading={isSubmitting} disabled={isSubmitting || !dirty} onClick={handleSubmit}>
                        {isSubmitting ? (
                            <>
                                <Spinner
                                    color="var(--gemboards-primary-color)"
                                    css={{ "--spinner-track-color": "var(--gemboards-secondary-color)" }}
                                />

                                {__('Save changes', 'gemboards')}
                            </>
                        ) : __('Save changes', 'gemboards')}
                    </Button>
                }
            />

            <ZenTopBar
                title={__("Permission", "gemboards")}
                titleSize="md"
                subtitle={__(
                    'Configure the basic settings for your projects.',
                    'gemboards'
                )}
                subtitleSize="sm"
                subtitleWeight="normal"
                marginBottom="16px"
                padding="0"
                borderBottomWidth="0"
            />

            <Table.ScrollArea>
                <Table.Root size="lg" mb={10}>
                    <Table.Header border="1px solid #CBD1D7">
                        <Table.Row>
                            <Table.ColumnHeader
                                border="none"
                                padding="none"
                                margin="0"
                                paddingBlock="10px"
                                textAlign="left"
                            >
                                <ZBLabel
                                    type="basic"
                                    label={__("ACTION", "gemboards")}
                                    color="#586774"
                                />
                            </Table.ColumnHeader>

                            <Table.ColumnHeader
                                paddingBlock="12px"
                                border="none"
                                padding="none"
                                margin="0"
                                width="115px"
                                textAlign="center"
                            >
                                <ZBLabel type="basic" label={__("GUEST", "gemboards")} color="#586774" />
                            </Table.ColumnHeader>

                            <Table.ColumnHeader
                                paddingBlock="12px"
                                border="none"
                                padding="none"
                                margin="0"
                                width="115px"
                                textAlign="center"
                            >
                                <ZBLabel type="basic" label={__("MEMBER", "gemboards")} color="#586774" />
                            </Table.ColumnHeader>

                            <Table.ColumnHeader
                                paddingBlock="12px"
                                border="none"
                                padding="none"
                                margin="0"
                                width="115px"
                                textAlign="center"
                            >
                                <ZBLabel type="basic" label={__("MANAGER", "gemboards")} color="#586774" />
                            </Table.ColumnHeader>

                            <Table.ColumnHeader
                                paddingBlock="12px"
                                border="none"
                                padding="none"
                                margin="0"
                                width="115px"
                                textAlign="center"
                            >
                                <ZBLabel type="basic" label={__("ADMIN", "gemboards")} color="#586774" />
                            </Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>

                    <Table.Body>
                        {permissions.map((item) => (
                            <Table.Row
                                key={item.id}
                                width="100%"
                                border="1px solid #CBD1D7"
                            >
                                <Table.Cell
                                    border="none"
                                    display="flex"
                                    flexDirection="column"
                                    alignItems="self-start"
                                    justifyContent="center"
                                >
                                    <ZBLabel type="basic" label={item.label} />
                                    <ZBLabel type="miniTitle" label={item.desc} />
                                </Table.Cell>

                                <Table.Cell border="none" textAlign="center" margin="auto">
                                    {item.guest}
                                </Table.Cell>

                                <Table.Cell border="none" textAlign="center" margin="auto">
                                    {item.member}
                                </Table.Cell>

                                <Table.Cell border="none" textAlign="center" margin="auto">
                                    {item.manager}
                                </Table.Cell>

                                <Table.Cell border="none" textAlign="center" margin="auto">
                                    {item.admin}
                                </Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table.Root>
            </Table.ScrollArea>
        </Flex>
    );
};

export default Permission;