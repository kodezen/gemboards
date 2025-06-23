import {
  Box,
  Flex,
  Text,
  IconButton,
} from "@chakra-ui/react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Menu } from "@chakra-ui/react"
import { useSelector } from "react-redux"
import {
  boardTypes,
  ChevronDownIcon,
  mainItems,
  PlusIcon
} from "./helper"



const ZbSidebar = () => {
  const boards = useSelector((state) => state.boards);
  console.log({ boards });
  const [expandedBoards, setExpandedBoards] = useState(["Kanban board"]);
  const [activeBoardId, setActiveBoardId] = useState(null);
  const navigate = useNavigate();

  const toggleBoard = (boardTitle) => {
    setExpandedBoards((prev) =>
      prev.includes(boardTitle)
        ? prev.filter((title) => title !== boardTitle)
        : [...prev, boardTitle]
    )
  }

  return (
    <Box w="64" divideY={1} borderRight="1px" borderColor="gray.200" h="100vh" bg="white">
      <Box py={3}>
        <Text fontSize="12px" my={'6px'} fontWeight="medium" color="gray.500" ml='25px' letterSpacing="wider">
          MAIN
        </Text>
        <Box as="ul" align="stretch" spacing={1} px={3} mb={4}>
          {mainItems.map((item) => (
            <Flex
              textDecoration="none"
              onClick={() => navigate(item.url)}
              justify="space-between"
              align="center"
              px={3}
              py={2}
              cursor="pointer"
              _hover={{ bg: "gray.50" }}
              borderRadius="lg"
              as="li"
              key={item.title}
              justifyContent="flex-start"
              size="sm"
              fontWeight={item.isActive ? "medium" : "normal"}
              variant="ghost"
              bg={item.isActive ? "#E9F2FF" : "transparent"}
              color={item.isActive ? "blue.600" : "gray.600"}
              hover={{ bg: "blue.50", color: "blue.600" }}
              gap={3}
              mb={1}
            >
              {item.icon && <item.icon />}
              <Text fontSize={item.isActive ? "md" : "sm"} color={item.isActive ? "blue.600" : "gray.600"}>
                {item.title}
              </Text>

            </Flex>
          ))}
        </Box>
      </Box>
      <Box >
        <Flex justify="space-between" align="center" mt={4}>
          <Text fontSize="xs" fontWeight="medium" color="gray.500" ml='25px' letterSpacing="wider">
            BOARD
          </Text>
          <IconButton
            aria-label="Add board"
            icon={PlusIcon}
            variant="ghost"
            size="sm"
            color="gray.400"
          >{PlusIcon}</IconButton>
        </Flex>
        <Box as="ul" align="stretch" spacing={1} px={3}>
          {boardTypes.map((item) => (
            <Box as="li" key={item.title}>
              {item.hasSubmenu ? (
                <Menu.Root>
                  <Menu.Trigger asChild>
                    <Flex
                      align="center"
                      px={3}
                      py={2}
                      cursor="pointer"
                      _hover={{ bg: "gray.50" }}
                      borderRadius="lg"
                      gap={3}
                      justify="space-between"
                    >
                      <Flex align="center" gap={3}>
                        {item.icon && <item.icon />}
                        <Text fontSize="sm" color="gray.600">
                          {item.title}
                        </Text>
                      </Flex>
                      <Box>
                        <ChevronDownIcon />
                      </Box>
                    </Flex>
                  </Menu.Trigger>
                  <Menu.Positioner style={{ position: 'static', margin: 0, transform: 'none' }}>
                    <Menu.Content bg="transparent" boxShadow="none" p={0}>
                      {boards?.data
                        ?.filter(board => board.board_type === item.value)
                        .map((subItem, subIndex) => (
                          <Menu.Item
                            key={subIndex}
                            as="Box"
                            onClick={() => {
                              setActiveBoardId(subItem.board_id);
                              navigate(`/boards/${subItem.board_id}`)
                            }}
                            style={{
                              marginLeft: 24,
                              marginTop: 5,
                              borderRadius: 8,
                              width: 195,
                              background: activeBoardId === subItem.board_id ? '#E9F2FF' : 'transparent',
                              color: activeBoardId === subItem.board_id ? '#2563eb' : '#4B5563',
                              fontWeight: activeBoardId === subItem.board_id ? 500 : 400,
                              fontSize: 14,
                            }}
                             _hover={{ bg: "blue.50", color: "blue.600" }}
                              cursor="pointer"
                          >
                            {subItem.board_title}
                          </Menu.Item>
                        ))}
                    </Menu.Content>
                  </Menu.Positioner>
                </Menu.Root>
              ) : (
                <Flex
                  align="center"
                  px={3}
                  py={2}
                  cursor="pointer"
                  _hover={{ bg: "gray.50" }}
                  borderRadius="lg"
                  gap={3}
                >
                  {item.icon && <item.icon />}
                  <Text fontSize="sm" color="gray.600">
                    {item.board_title}
                  </Text>
                </Flex>
              )}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

export default ZbSidebar
