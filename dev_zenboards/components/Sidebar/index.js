import {
  Box,
  Flex,
  Text,
  IconButton,
} from "@chakra-ui/react"
import { __ } from '@wordpress/i18n';
import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { openBoardDrawer } from "@ZRedux/slices/BoardSlice/BoardSlice";

const Grid3x3Icon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="4" height="4" x="3" y="3" /><rect width="4" height="4" x="17" y="3" /><rect width="4" height="4" x="3" y="17" /><rect width="4" height="4" x="17" y="17" /><rect width="4" height="4" x="10" y="10" /></svg>
)

const BarChart3Icon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="3" x2="3" y2="21" /><line x1="9" y1="8" x2="9" y2="21" /><line x1="15" y1="13" x2="15" y2="21" /></svg>
)

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
)

const SettingsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09c.7 0 1.3-.4 1.51-1a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09A1.65 1.65 0 0 0 9 3.09V3a2 2 0 0 1 4 0v.09c0 .7.4 1.3 1 1.51a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09c0 .7.4 1.3 1 1.51a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
)

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
)

const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
    <path d="M12.0286 5.52864C12.289 5.26829 12.711 5.26829 12.9713 5.52864C13.2317 5.78899 13.2317 6.211 12.9713 6.47134L8.97135 10.4713C8.711 10.7317 8.28899 10.7317 8.02864 10.4713L4.02864 6.47134C3.76829 6.211 3.76829 5.78899 4.02864 5.52864C4.28899 5.26829 4.711 5.26829 4.97134 5.52864L8.49999 9.05728L12.0286 5.52864Z" fill="#738496" />
  </svg>
)

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
)

const PlusIcon =
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M11 19V13H5C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11H11V5C11 4.44772 11.4477 4 12 4C12.5523 4 13 4.44772 13 5V11H19C19.5523 11 20 11.4477 20 12C20 12.5523 19.5523 13 19 13H13V19C13 19.5523 12.5523 20 12 20C11.4477 20 11 19.5523 11 19Z" fill="#738496" />
  </svg>
const mainItems = [
  { title: "Dashboard", icon: Grid3x3Icon, url: "/", },
  { title: "Boards", icon: BarChart3Icon, url: "/boards", },
  // { title: "Report", icon: ClockIcon, url: "/reports" },
  // { title: "Settings", icon: SettingsIcon, url: "/settings" },
]

const ZbSidebar = ({ toggleOpen }) => {
  const boards = useSelector((state) => state.boards);
  const [expandedBoards, setExpandedBoards] = useState(["Kanban board"]);
  const [activeBoardId, setActiveBoardId] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const toggleBoard = (boardTitle) => {
    setExpandedBoards((prev) =>
      prev.includes(boardTitle)
        ? prev.filter((title) => title !== boardTitle)
        : [...prev, boardTitle]
    )
  }

  // const boardItems = [
  //   {
  //     title: "Kanban board",
  //     icon: BarChart3Icon,
  //     hasSubmenu: true,
  //     subItems: boards.data.filter(item => item.board_type === 'kanaban').map((item) => ({ title: item.board_title, id: item.board_id })),
  //   },
  //   {
  //     title: "Scrum board",
  //     icon: CalendarIcon,
  //     hasSubmenu: true,
  //     subItems: boards.data.filter(item => item.board_type === 'scrum').map((item) => ({ title: item.board_title, id: item.board_id })),
  //   },
  // ]
  const activeRoutePath = `/${location.pathname.split('/')[1]}`;
  const activeRoutePathForBoards = `/${location.pathname.split('/')[2]}`;
  const dispatch = useDispatch();

  return (
    <Box w={toggleOpen ? '64' : '14'} divideY={1} borderRight="1px" borderColor="gray.200" h="100vh" bg="white">
      {toggleOpen ? (
        <>
          <Box py={3}>
            <Text fontSize="12px" my={'6px'} fontWeight="medium" color="gray.500" ml='25px' letterSpacing="wider">
              MAIN
            </Text>
            <Box as="ul" align="stretch" spacing={1} px={3} mb={4}>
              {mainItems.map((item) => {
                if (activeRoutePath === item.url) item.isActive = true;
                else item.isActive = false;

                return (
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
                      {__(item.title, "zenboards")}
                    </Text>

                  </Flex>
                )
              })}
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
                onClick={() => {
                  dispatch(openBoardDrawer(true));
                }}
              >{PlusIcon}
              </IconButton>
            </Flex>
            <Box as="ul" align="stretch" spacing={1} px={3}>
              {/* {boardItems.map((item) => (
                <>
                  <Flex
                    as="li"
                    onClick={() => item.hasSubmenu && toggleBoard(item.title)}
                    justify="space-between"
                    align="center"
                    px={3}
                    py={2}
                    cursor="pointer"
                    _hover={{ bg: "gray.50" }}
                    borderRadius="lg"
                  >
                    <Flex align="center" gap={3}>
                      {item.icon && <item.icon />}
                      <Text fontSize="sm" color="gray.600">
                        {__(item.title, "zenboards")}
                      </Text>
                    </Flex>
                    {item.hasSubmenu &&
                      (expandedBoards.includes(item.title) ? <ChevronDownIcon /> : <ChevronDownIcon />)}
                  </Flex>
                  {item.hasSubmenu && expandedBoards.includes(item.title) && item.subItems?.map((subItem, subIndex) => (
                    <Box
                      as={"li"}
                      key={subIndex}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveBoardId(subItem.id);
                        navigate(`/boards/${subItem.id}`);
                      }}
                      ml={6}
                      mt="5px"
                      px={3}
                      py={2}
                      fontSize="sm"
                      fontWeight={activeBoardId === subItem.id ? 500 : 400}
                      bg={activeBoardId === subItem.id ? "blue.50" : "transparent"}
                      color={activeBoardId === subItem.id ? "blue.600" : "gray.600"}
                      borderRadius="lg"
                      _hover={{ bg: "gray.50" }}
                    >
                      {__(subItem.title, "zenboards")}
                    </Box>
                  ))}
                </>
              ))} */}

              {boards.data.map((item,) => (
                <Box
                  as={"li"}
                  key={item.board_id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveBoardId(item.board_id);
                    navigate(`/boards/${item.board_id}`);
                  }}
                  mt="5px"
                  px={3}
                  py={2}
                  fontSize="sm"
                  cursor="pointer"
                  fontWeight={activeRoutePathForBoards.includes(String(item.board_id)) ? 500 : 400}
                  bg={activeRoutePathForBoards.includes(String(item.board_id)) ? "blue.50" : "transparent"}
                  color={activeRoutePathForBoards.includes(String(item.board_id)) ? "blue.600" : "gray.600"}
                  borderRadius="lg"
                  _hover={{ bg: "gray.50" }}
                >
                  {__(item.board_title, "zenboards")}
                </Box>
              ))}

            </Box>
          </Box>
        </>
      ) : (
        <>
          <Box py="12px">
            <Text fontSize="12px" my={'6px'} fontWeight="medium" color="gray.600" textAlign="center">
              {__("MAIN", "zenboards")}
            </Text>
            <Box as="ul" align="stretch" spacing="4px" px="8px" mb="16px">
              {mainItems.map((item) => {
                if (activeRoutePath === item.url) item.isActive = true;
                else item.isActive = false;
                return (
                  <Flex
                    key={item.title}
                    // textDecoration="none"
                    onClick={() => navigate(item.url)}
                    // justify="space-between"
                    align="center"
                    px="8px"
                    py="5px"
                    cursor="pointer"
                    _hover={{ bg: "gray.100" }}
                    borderRadius="lg"
                    as="li"
                    // justifyContent="flex-start"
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
                  </Flex>
                )
              })}
            </Box>
          </Box>
        </>
      )}
    </Box>
  )
}

export default ZbSidebar
