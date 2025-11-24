import React from 'react';
import { __, sprintf } from '@wordpress/i18n';
import {
  AvatarFallback,
  AvatarImage,
  AvatarRoot,
  Button,
  Flex,
  Menu,
  Portal,
  Text,
  Textarea
} from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { useState } from 'react';
import { makeRequest } from '@ZBUtils/helper';
import { useDispatch } from 'react-redux';
import { addTaskComment, deleteTaskComment, updateTaskComment } from '@ZBRedux/slices/BoardSlice/comments/comments';
import ResizeAbleTextArea from '@ZBComponents/ResizeAbleTextArea';

const RenderItem = ({
  item,
  isComment,
  cardData,
}) => {
  const [editComment, setEditComment] = useState({
    id: null,
    content: ''
  })

  const { values, setSubmitting } = useFormikContext();
  const dispatch = useDispatch();
  const commentOptions = [
    {
      label: editComment?.id ? __("Update", "zenboards") : __("Edit", "zenboards"),
      value: "edit",
      onClick: () => {
        if (editComment?.id) {
          dispatch(updateTaskComment({
            comment: editComment.content,
            comment_id: editComment.id,
            task_id: values.task_id,
            column_id: values?.column_id,
            board_id: values?.board_id,
            sprint_id: cardData?.sprint_id
          }));
          setEditComment({
            id: null,
            content: ''
          })
          setSubmitting(false);
        } else {
          setEditComment({
            id: item.id,
            content: item.content,
          })
        }
      }
    },
    // {
    //   label: __("Reply", "zenboards"),
    //   value: "reply"
    // },
    {
      label: __("Delete", "zenboards"),
      value: "delete",
      onClick: () => {
        dispatch(deleteTaskComment({
          comment_id: item.id,
          task_id: values?.task_id,
          column_id: values?.column_id,
          board_id: values?.board_id,
          sprint_id: cardData?.sprint_id
        }))
      }
    },
  ]

  const handleCancel = () => {
    setEditComment({
      id: null,
      content: ''
    });
    setSubmitting(false);
  };

  return (
    <Flex gap="8px" width="100%" alignItems="center" key={item.id}>
      <AvatarRoot size="xs">
        <AvatarFallback name={item.name || item.author} />
        <AvatarImage src={item?.avatar} />
      </AvatarRoot>

      <Flex flexDirection="column" gap="4px" w={'100%'}>
        {editComment?.id ? (
          <Flex alignItems="flex-start" justifyContent="space-between" gap="8px">
            <ResizeAbleTextArea
              placeholder={__('Write a comment...', 'zenboards')}
              size="xs"
              autoFocus
              maxHeight="200px"
              style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
              value={editComment.content}
              onChange={(e) => setEditComment({
                id: item.id,
                content: e.target.value
              })}
            />

            <Button
              bg={'transparent'}
              border={'none'}
              fontSize="0.75rem"
              fontWeight="600"
              color="#161A1D"
              cursor={"pointer"}
              padding={'4px'}
              height={'20px'}
              onClick={handleCancel}
            >
              {__("Cancel", "zenboards")}
            </Button>
          </Flex>
        ) : (
          <Flex alignItems="flex-start" justifyContent="space-between" gap="8px" bg="var(--zenboards-secondary-color)" p="6px 12px" borderRadius="4px">
            <Text
              dangerouslySetInnerHTML={{
                __html: sprintf(
                  //translate : %s content
                  __('%s', "zenboards"),
                  item.content
                )
              }}
              fontSize="14px"
              fontWeight="400"
              color="#161A1D"
              width="90%"
            />

            {isComment && (
              <Flex gap="8px" alignItems="center">
                {commentOptions.map((item, index) => (
                  <Button
                    key={index}
                    bg={'transparent'}
                    border={'none'}
                    fontSize="0.75rem"
                    fontWeight="600"
                    color="#161A1D"
                    cursor={"pointer"}
                    onClick={item.onClick}
                    padding={'4px'}
                    height={'20px'}
                  >
                    {item.label}
                  </Button>
                ))}
              </Flex>
            )}
          </Flex>
        )}
      </Flex>
    </Flex>
  )
};

const RenderInput = () => {
  const { values } = useFormikContext();
  const [inputValue, setInputValue] = useState("");
  const dispatch = useDispatch();
  const handleSubmitComment = async () => {
    dispatch(addTaskComment({
      task_id: values.task_id,
      comment: inputValue,
      column_id: values?.column_id,
      board_id: values?.board_id
    })).then(({ payload }) => {
      setInputValue("")
    })
  }
  return (
    <Flex gap="8px" width="100%" alignItems="start">
      <AvatarRoot size="xs">
        <AvatarFallback name="John Wick" />
        <AvatarImage src="https://shorturl.at/8dfzr" />
      </AvatarRoot>

      <Flex flexDirection="column" gap="8px" alignItems="flex-end" width="100%">
        <ResizeAbleTextArea
          placeholder={__('Write a comment...', 'zenboards')}
          size="xs"
          autoFocus
          maxHeight="200px"
          style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <Flex gap="8px" alignItems="center">
          <Button size="xs" variant="solid" bg="var(--zenboards-primary-color)"
            onClick={handleSubmitComment}
          >
            {__("Comment", "zenboards")}
          </Button>
          <Button size="xs" variant="outline">
            {__("Cancel", "zenboards")}
          </Button>
        </Flex>
      </Flex>
    </Flex>
  )
};

const RenderTabContent = ({
  data = [],
  isComment,
  isActivity,
  cardData
}) => {
  const { setFieldValue, handleSubmit, setSubmitting } = useFormikContext();


  const shouldRenderInput = isComment || (!isComment && !isActivity);

  return (
    <Flex flexDirection="column" gap={isActivity ? "12px" : "16px"} width="100%" alignItems="flex-start" onClick={(e) => e.stopPropagation()} mt={4}>
      {shouldRenderInput && <RenderInput cardData={cardData} setFieldValue={setFieldValue} handleSubmit={handleSubmit} setSubmitting={setSubmitting} />}

      {isActivity && <Text fontSize="14px" fontWeight="600">{__(`Activity history`, "zenboards")}</Text>}
      {isComment && <Text fontSize="14px" fontWeight="600">{__(`Comment ${data?.length}`, "zenboards")}</Text>}
      {!isComment && !isActivity && <Text fontSize="14px" fontWeight="600">{__(`All activities`, "zenboards")}</Text>}

      {data.map((item) => (
        <RenderItem
          key={item.id}
          item={item}
          isComment={isComment}
          cardData={cardData}
          setFieldValue={setFieldValue}
          handleSubmit={handleSubmit}
          setSubmitting={setSubmitting}
        />
      ))}
    </Flex>
  );
};

export default RenderTabContent;



// import React, { useState } from 'react';
// import { __ } from '@wordpress/i18n';
// import {
//   AvatarFallback,
//   AvatarImage,
//   AvatarRoot,
//   Button,
//   Flex,
//   Text,
//   Textarea
// } from '@chakra-ui/react';
// import { useFormikContext } from 'formik';
// import { useDispatch } from 'react-redux';
// import { addTaskComment, deleteTaskComment, updateTaskComment } from '@ZBRedux/slices/BoardSlice/comments/comments';

// const RenderItem = ({
//   item,
//   isComment,
//   cardData,
//   isActivity,
//   data
// }) => {
//   const [editComment, setEditComment] = useState({
//     id: null,
//     content: ''
//   })

//   const { values, setSubmitting } = useFormikContext();
//   const dispatch = useDispatch();
//   const commentOptions = [
//     {
//       label: editComment?.id ? __("Update", "zenboards") : __("Edit", "zenboards"),
//       value: "edit",
//       onClick: () => {
//         if (editComment?.id) {
//           dispatch(updateTaskComment({
//             comment: editComment.content,
//             comment_id: editComment.id,
//             task_id: values.task_id,
//             column_id: values?.column_id,
//             board_id: values?.board_id
//           }));
//           setEditComment({
//             id: null,
//             content: ''
//           })
//           setSubmitting(false);
//         } else {
//           setEditComment({
//             id: item.id,
//             content: item.content,
//           })
//         }
//       }
//     },
//     // {
//     //   label: __("Reply", "zenboards"),
//     //   value: "reply"
//     // },
//     {
//       label: __("Delete", "zenboards"),
//       value: "delete",
//       onClick: () => {
//         dispatch(deleteTaskComment({
//           comment_id: item.id,
//           task_id: values?.task_id,
//           column_id: values?.column_id,
//           board_id: values?.board_id
//         }))
//       }
//     },
//   ]
//   console.log({isComment, isActivity, data, cardData});
//   return (
//     <Flex gap="8px" width="100%" alignItems="start" key={item.id}>
//       <AvatarRoot size="xs">
//         <AvatarFallback name={item.name || item.author} />
//         <AvatarImage src={item?.avatar} />
//       </AvatarRoot>
//       <Flex flexDirection="column" gap="4px" w={'100%'}>

//         {/* <Flex direction="column" bg="gray.100" padding="8px" borderRadius="4px" gap="4px">
//           <Flex gap="12px">
//             <Text fontSize="1rem" fontWeight="600" color="#000">
//               {__(item.name, "zenboards")}
//             </Text>
//             <Text fontSize="12px" fontWeight="400" color="#161A1D">
//               {__(item.date, "zenboards")}
//             </Text>
//           </Flex>

//           {editComment?.id ? (
//             <Textarea
//               bg={'white'}
//               border={'1px solid var(--zenboards-border-color)'}
//               outline={'none'}
//               placeholder="write a comment..."
//               value={editComment.content}
//               onChange={(e) => setEditComment({
//                 id: item.id,
//                 content: e.target.value
//               })}
//             />
//           ) : (
//             <Text fontSize="14px" fontWeight="400" color="#161A1D">
//               {__(item.content, "zenboards")}
//             </Text>
//           )}
//         </Flex> */}

//         {editComment?.id ? (
//             <Textarea
//               bg={'white'}
//               border={'1px solid var(--zenboards-border-color)'}
//               outline={'none'}
//               placeholder="write a comment..."
//               value={editComment.content}
//               onChange={(e) => setEditComment({
//                 id: item.id,
//                 content: e.target.value
//               })}
//             />
//           ) : (
//             <Text fontSize="14px" fontWeight="400" color="#161A1D">
//               {__(item.content, "zenboards")}
//             </Text>
//           )}

//         {isComment && (
//           <Flex gap="12px" alignItems="center">
//             {commentOptions.map((item, index) => (
//               <Button
//                 key={index}
//                 bg={'transparent'}
//                 border={'none'}
//                 fontSize="0.75rem"
//                 fontWeight="600"
//                 color="#161A1D"
//                 cursor={"pointer"}
//                 onClick={item.onClick}
//                 padding={'4px'}
//                 height={'20px'}
//               >
//                 {item.label}
//               </Button>
//             ))}
//           </Flex>
//         )}
//       </Flex>
//     </Flex>
//   )
// };

// const RenderInput = () => {
//   const { values } = useFormikContext();
//   const [inputValue, setInputValue] = useState("");
//   const dispatch = useDispatch();
//   const handleSubmitComment = async () => {
//     dispatch(addTaskComment({
//       task_id: values.task_id,
//       comment: inputValue,
//       column_id: values?.column_id,
//       board_id: values?.board_id
//     })).then(({ payload }) => {
//       setInputValue("")
//     })
//   }
//   return (
//     <Flex gap="8px" width="100%" alignItems="start">
//       <AvatarRoot size="xs">
//         <AvatarFallback name="John Wick" />
//         <AvatarImage src="https://shorturl.at/8dfzr" />
//       </AvatarRoot>
//       <Flex flexDirection="column" gap="8px" alignItems="flex-end" width="100%">
//         <Textarea
//           bg={'white'}
//           border={'1px solid var(--zenboards-border-color)'}
//           outline={'none'}
//           placeholder="write a comment..."
//           value={inputValue}
//           onChange={(e) => setInputValue(e.target.value)}
//         />
//         <Flex gap="8px" alignItems="center">
//           <Button size="xs" variant="solid" bg="var(--zenboards-primary-color)"
//             onClick={handleSubmitComment}
//           >
//             {__("Comment", "zenboards")}
//           </Button>
//           <Button size="xs" variant="outline">
//             {__("Cancel", "zenboards")}
//           </Button>
//         </Flex>
//       </Flex>
//     </Flex>
//   )
// };

// const RenderTabContent = ({
//   data = [],
//   isComment,
//   isActivity,
//   cardData
// }) => {
//   const { setFieldValue, handleSubmit, setSubmitting } = useFormikContext();


//   const shouldRenderInput = isComment || (!isComment && !isActivity);

//   return (
//     <Flex flexDirection="column" gap={isActivity ? "12px" : "16px"} width="100%" alignItems="flex-start" onClick={(e) => e.stopPropagation()} mt={4}>
//       {shouldRenderInput && <RenderInput cardData={cardData} setFieldValue={setFieldValue} handleSubmit={handleSubmit} setSubmitting={setSubmitting} />}

//       {isActivity && <Text fontSize="14px" fontWeight="600">{__(`Activity history`, "zenboards")}</Text>}
//       {isComment && <Text fontSize="14px" fontWeight="600">{__(`Comment ${data?.length}`, "zenboards")}</Text>}
//       {!isComment && !isActivity && <Text fontSize="14px" fontWeight="600">{__(`All activities`, "zenboards")}</Text>}

//       {data.map((item) => (
//         <RenderItem
//           key={item.id}
//           item={item}
//           isComment={isComment}
//           cardData={cardData}
//           setFieldValue={setFieldValue}
//           handleSubmit={handleSubmit}
//           setSubmitting={setSubmitting}
//         />
//       ))}
//     </Flex>
//   );
// };

// export default RenderTabContent;
