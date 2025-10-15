import React, { useState, useEffect } from 'react';
import parse from 'html-react-parser';
import Mention from './Mention';
import { Button, Text, Box } from '@chakra-ui/react';
import { sliceString } from '@ZUtils/helper';
import { __ } from '@wordpress/i18n';

import './styles.scss';

function MentionParser({
  htmlString = "",
  fontSize = "16px",
  fontWeight = "400",
  isShowMoreOption = true,
  stringLength = 160
}) {
  const [showFullText, setShowFullText] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (htmlString) {
      const imgMatches = [...htmlString.matchAll(/<img[^>]*>/g)];
      const imgTags = imgMatches.map(match => match[0]);

      const textWithoutImages = htmlString.replace(/<img[^>]*>/g, "");

      setImages(imgTags);
      setDisplayText(sliceString(textWithoutImages, stringLength, "..."));
      setShowFullText(false);
    } else {
      setDisplayText("");
      setImages([]);
    }
  }, [htmlString, stringLength]);

  const safeDisplayText = displayText || "";
  const safeHtmlString = htmlString || "";

  const processMentions = (text) =>
    text
      .replace(/<Mention\s+([^>]*?)\s*\/>/g, '<mention $1></mention>')
      .replace(/<Mention\s+([^>]*?)>/g, '<mention $1>')
      .replace(/<\/Mention>/g, '</mention>');

  const options = {
    replace: (domNode) => {
      if (domNode.type === 'tag' && domNode.name === 'mention') {
        const { id, username } = domNode.attribs || {};
        return <Mention id={id} username={username} />;
      }
    },
  };

  const handleToggleClick = () => {
    if (showFullText) {
      // Collapse
      setShowFullText(false);
      setDisplayText(sliceString(safeHtmlString.replace(/<img[^>]*>/g, ""), stringLength, "..."));
    } else {
      // Expand (show all text)
      setShowFullText(true);
      setDisplayText(safeHtmlString.replace(/<img[^>]*>/g, ""));
    }
  };

  const shouldShowToggle =
    safeHtmlString.replace(/<img[^>]*>/g, "").length > stringLength && isShowMoreOption;

  if (!safeDisplayText && images.length === 0) {
    return null;
  }

  return (
    <div className="zencom-mention-parser">
      <Text fontSize={fontSize} fontWeight={fontWeight}>
        {parse(processMentions(safeDisplayText), options)}

        {shouldShowToggle && (
          <Button
            border="none"
            outline="none"
            background="transparent"
            color="var(--zencom-primary-color)"
            height="auto"
            padding="0"
            paddingLeft="4px"
            fontSize={fontSize}
            fontWeight={fontWeight}
            onClick={handleToggleClick}
          >
            {showFullText
              ? __("See Less", "zencommunity")
              : __("See More", "zencommunity")}
          </Button>
        )}
      </Text>

      {images.length > 0 && (
        <>
          {images.map((img, idx) => (
            <span key={idx}  className="zencom-mention-parser__image">{parse(img)}</span>
          ))}
        </>
      )}
    </div>
  );
}

export default MentionParser;
