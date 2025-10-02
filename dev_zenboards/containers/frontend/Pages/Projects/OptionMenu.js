import { Menu, Portal, Box, Flex, Text, Button } from '@chakra-ui/react';
import React from 'react';
import { PiDotsThreeBold } from 'react-icons/pi';
import { LuCopy, LuPencil } from 'react-icons/lu';
import { GoLink } from 'react-icons/go';
import { TbDroplet } from 'react-icons/tb';
import { FaRegStar } from 'react-icons/fa6';
import { HiOutlineArchive } from 'react-icons/hi';
import { FaRegTrashAlt } from 'react-icons/fa';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { __ } from '@wordpress/i18n';
import { useState } from 'react';
import { TbAlignBoxTopCenter } from 'react-icons/tb';
import IconColor from '@ZComponents/IconColor';

const colors = [
  '#22A06B',
  '#6B38EC',
  '#388BFF',
  '#E2483D',
  '#CD519D',
  '#000',
  '#EA580C',
  '#E2B203',
  '#0891B2',
  '#E0E4E8',
  'linear-gradient(to top, #0074E9,#7E33FF,#CF00DA,#E93E00,#FE8888)',
];

const OptionMenu = () => {
  const [iconColor, setIconColor] = useState('var(--zenboards-primary-color)');
  const [isClose, setIsClose] = useState(true)
  const [openMenu, setOpenMenu] = useState(false)
  const options = [
    { label: 'Rename', value: 'rename', color: 'var(--zenboards-text-color)', icon: <LuPencil />, borer: 'none' },
    { label: 'Copy Link', value: 'copy', color: 'var(--zenboards-text-color)', icon: <GoLink />, borer: '1px solid var(--zenboards-border-color)' },
    {
      label: 'Color',
      value: 'color',
      color: 'var(--zenboards-text-color)',
      icon: <TbDroplet />,
      borer: 'none',
      rightIcon: (
        <IconColor
          colors={colors}
          textTitle="Colors"
          defaultTextColor={iconColor}
          onSelectColor={setIconColor}
          setOpenMenu={setOpenMenu}
        >
          <MdOutlineKeyboardArrowRight size={15} color="var(--zenboards-text-color)" />
        </IconColor>
      ),
    },
    { label: 'Favorite', value: 'favorite', color: 'var(--zenboards-text-color)', icon: <FaRegStar />, borer: 'none', rightIcon: '' },
    { label: 'Duplicate', value: 'duplicate', color: 'var(--zenboards-text-color)', icon: <LuCopy />, borer: '1px solid rgba(20, 26, 36, 0.10)' },
    { label: 'Archive', value: 'archive', color: 'var(--zenboards-text-color)', icon: <HiOutlineArchive />, borer: 'none' },
    { label: 'Delete', value: 'delete', color: '#E2483D', icon: <FaRegTrashAlt />, borer: 'none' },
  ];

  const handleItemClick = (value) => {
    if (value === 'color') {
      setIsClose(false);
    } else {
      setIsClose(true);
    }
  };


  return (
    <Menu.Root positioning={{
      placement: 'right-start'
    }}
      closeOnSelect={isClose}
      open={openMenu}
      onOpenChange={setOpenMenu}
    >
      <Menu.Trigger asChild>
        <Flex alignItems={'center'} justifyContent={'space-between'} marginLeft={'15px'} marginRight={'5px'}>
          <Flex alignItems={'center'} gap='5px'>
            <TbAlignBoxTopCenter color={iconColor} />
            <Text fontSize={'14px'} fontWeight={'500'}>Plugin Development</Text>
          </Flex>
          <PiDotsThreeBold onClick={() => setOpenMenu(true)} />
        </Flex>
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner>
          <Menu.Content
            minW="212px"
            maxH="none"
            overflow="visible"
            py="10px"
            p={0}
          >
            {options.map((option) => {
              return (
                <Menu.Item
                  key={option.value}
                  value={option.value}
                  color={option.color}
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  borderBottom={option.borer}
                  paddingBlock="8px"
                  onClick={() => handleItemClick(option.value)}
                >
                  <Flex alignItems="center" gap="6px">
                    {option.icon}
                    <span>{__(option.label, 'zenboards')}</span>
                  </Flex>
                  {option.rightIcon &&
                    <Box variant='plain'>{option.rightIcon}</Box>
                  }
                </Menu.Item>
              )
            })}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default OptionMenu;
