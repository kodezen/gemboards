import React from 'react';
import { Avatar, Flex, Table, Badge, Text, Menu, Portal } from '@chakra-ui/react';
import { HiDotsHorizontal } from 'react-icons/hi';
import { BsPersonGear } from 'react-icons/bs';
import { CgBlock } from 'react-icons/cg';
import { RiDeleteBinLine, RiUserSettingsLine } from 'react-icons/ri';
import ZBLabel from '@ZComponents/Chakra/ZbLabel';
// import CustomSwitch from '@Components/CustomSwitch';

const UserRow = ({ item, index, onEdit }) => {
  return (
    <Table.Row key={item.user_id ?? index} background="white" borderTop="1px solid #CBD1D7">
      <Table.Cell padding="10px 14px" fontWeight="medium" color="#38414A" display="flex" gap="5px">
        <Avatar.Root size="sm">
          <Avatar.Fallback />
          <Avatar.Image src={item?.avatar_url || '/assets/images/avatar_placeholder.png'} rounded="full" />
        </Avatar.Root>
        <Flex flexDirection="column" alignItems="flex-start" w="100%">
          <ZBLabel fontSize="sm" fontWeight="medium" label={`${item?.first_name} ${item?.last_name}`} />
          <ZBLabel type="subtitle" fontSize="xs" fontWeight="medium" label={`${item?.email ?? 'N/A'}`} />
        </Flex>
      </Table.Cell>

      <Table.Cell padding="10px 14px">
        {Array.isArray(item?.roles) && item.roles.length > 0 ? (
          item.roles.map((r, i) => {
            return (
              <Badge key={i} bg={"#fff"} color={"#454F59"} fontSize="xs" px={2} py={1} border={"1px solid #CBD1D7"} borderRadius="md" mr="6px">
                {r}
              </Badge>
            );
          })
        ) : (
          <Text fontSize="sm" color="#38414A">
            N/A
          </Text>
        )}
      </Table.Cell>

      <Table.Cell padding="10px 14px" fontWeight="medium" color="#38414A">
        <Menu.Root>
          <Menu.Trigger display="flex" gap={2} alignItems="center" background="#F6F7F8" padding="10px" borderRadius="md" cursor="pointer">
            <HiDotsHorizontal />
          </Menu.Trigger>
          <Portal>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.Item color='#586774' cursor="pointer">
                  <RiUserSettingsLine /> {'Manage permission'}
                </Menu.Item>
                <Menu.Item color="#E2483D" cursor="pointer">
                  <RiDeleteBinLine /> {'Remove'}
                </Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </Table.Cell>
    </Table.Row>
  );
};

export default UserRow;

