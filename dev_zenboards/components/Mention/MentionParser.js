import React, { useState, useEffect } from 'react';
import parse, { domToReact } from 'html-react-parser';
import Mention from './Mention';
import { Button, Text, } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';

import './styles.scss';

function MentionParser({
  htmlString = "",
  fontSize = "16px",
  fontWeight = "400",
  isShowMoreOption = true,
  stringLength = 160,
  whiteSpace,
  wordBreak,
  bg,
  padding,
  width,
}) {
  const [showFullText, setShowFullText] = useState(false);
  const [displayHtml, setDisplayHtml] = useState("");

  useEffect(() => {
    if (!htmlString) return;

    // ✅ remove <img> but keep Mention tags intact
    const cleanHtml = htmlString.replace(/<img[^>]*>/g, "");
    setDisplayHtml(cleanHtml);
    setShowFullText(false);
  }, [htmlString]);

  // 🧠 Normalize <Mention /> tags so html-react-parser can read them
  const processMentions = (text) =>
    text
      .replace(/<Mention\s+([^>]*?)\s*\/>/gi, '<mention $1></mention>')
      .replace(/<\/Mention>/gi, '</mention>');

  // 🧩 Parse <mention> elements
  const options = {
    replace: (domNode) => {
      if (domNode.type === 'tag' && domNode.name === 'mention') {
        const attribs = domNode.attribs || {};
        const mentionProps = {
          id: attribs.id || "",
          username: attribs.username || "",
          display_name: attribs.display_name || "",
          user_email: attribs.user_email || "",
          avatar_url: attribs.avatar_url || "",
        };
        return <Mention {...mentionProps} />;
      }
      // this if is new to remove the extra p tag
      if (domNode.type === 'tag' && domNode.name === 'p') {
        return (
          <Text
            as="p"
            bg={bg}
            padding={padding}
            fontSize={fontSize}
            fontWeight={fontWeight}
            {...domNode.attribs}
          >
            {domToReact(domNode.children, options)}
          </Text>
        );
      }
    },
  };

  const handleToggleClick = () => {
    setShowFullText((prev) => !prev);
  };

  // 🧮 Decide what to display
  const plainText = displayHtml.replace(/<[^>]+>/g, ""); // remove all tags for text length calc
  const shouldShowToggle = plainText.length > stringLength && isShowMoreOption;

  const visibleHtml =
    !shouldShowToggle || showFullText
      ? displayHtml
      : trimHtmlByTextLength(displayHtml, stringLength);

  return (
    <div className="zenboards-mention-parser">
      <Text as="div" width={width} fontSize={fontSize} fontWeight={fontWeight} whiteSpace={whiteSpace} wordBreak={wordBreak}>
        {parse(processMentions(visibleHtml), options)}

        {shouldShowToggle && (
          <Button
            border="none"
            outline="none"
            background="transparent"
            color="var(--zenboards-primary-color)"
            height="auto"
            padding="0"
            paddingLeft="4px"
            fontSize={fontSize}
            fontWeight={fontWeight}
            onClick={handleToggleClick}
          >
            {showFullText
              ? __("See Less", "zenboards")
              : __("See More", "zenboards")}
          </Button>
        )}
      </Text>
    </div>
  );
}

// 🪄 Helper to trim only text, preserving HTML structure
function trimHtmlByTextLength(html, limit) {
  let textLen = 0;
  return html.replace(/>([^<]*)</g, (match, text) => {
    if (textLen >= limit) return '><';
    const remaining = limit - textLen;
    const slicedText = text.slice(0, remaining);
    textLen += text.length;
    return `>${slicedText}${textLen > limit ? "..." : ""}<`;
  });
}

export default MentionParser;
