import React, { useRef, useEffect, useState } from 'react';
import { Box, Flex, Button, Textarea, Icon, IconButton, Text } from '@chakra-ui/react';
import { IoClose, IoDocumentOutline } from 'react-icons/io5';
import {
    zcBold,
    zcItalic,
    zcUnderline,
    zcCode,
    zcQuote,
    zcList,
    zcLink,
    zcMedia,
    base64ToFile, 
    cleanPasteContent, 
    handlePasteLinkinEditor
} from './helper';
import Tribute from 'tributejs';
import { __ } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
// import { fetchSearchedMembers } from '@Redux/slices/membersSlice/membersSlice';
import { BsTrash } from 'react-icons/bs';

import './styles.scss';

const PostTextWithMention = ({
    value,
    onChangeHandler,
    onKeyDown,
    onBlur,
    placeholder = __('Enter your content', 'zencommunity'),
    marginTop = "8px",
    padding = "8px 12px",
    height,
    maxHeight,
    minHeight,
    showToolbar = false,
    uploadedImages = [],
    onRemoveImage,
    isUploading = false,
    onImageChange = false,
    imageType = 'card_image',
    marginBottom = '40px',
    inputWidth,
    autoFocus,
    style = {}
}) => {
    const [fieldText, setFieldText] = useState(value ?? "");
    const editorRef = useRef(null);
    const tributeRef = useRef(null);
    const mentionFormatData = [];
    // const { mentionFormatData } = useSelector(state => state.members);
    const dispatch = useDispatch();
    const [isEmpty, setIsEmpty] = useState(true);

    // Helper function to normalize code block to have a single text node
    const normalizeCodeBlock = (codeElement) => {
        if (!codeElement) return;
        
        // Get all text content
        const textContent = codeElement.textContent || '';
        
        // Remove all child nodes
        while (codeElement.firstChild) {
            codeElement.removeChild(codeElement.firstChild);
        }
        
        // Create a single text node
        const textNode = document.createTextNode(textContent);
        codeElement.appendChild(textNode);
        
        return textNode;
    };

    // Helper function to ensure code blocks have escaped content
    const escapeCodeBlocks = (html) => {
        const div = document.createElement('div');
        div.innerHTML = html;
        
        const codeElements = div.querySelectorAll('code');
        let needsUpdate = false;
        
        codeElements.forEach(codeEl => {
            // Check if code element contains HTML tags (not just text)
            const hasHtmlTags = codeEl.innerHTML !== codeEl.textContent;
            
            if (hasHtmlTags) {
                // Get the text content and escape it
                const textContent = codeEl.textContent || codeEl.innerText;
                codeEl.textContent = textContent; // This will automatically escape HTML
                needsUpdate = true;
            }
        });
        
        return needsUpdate ? div.innerHTML : html;
    };

    useEffect(() => {
        if (editorRef.current && value !== undefined) {
            const hasMentionTags = /<Mention[^>]*username="([^"]+)"[^>]*\/>/g.test(value);
            
            let processedValue = hasMentionTags 
                ? value.replace(/<Mention[^>]*username="([^"]+)"[^>]*\/>/g, '@$1')
                : value || '';
            
            // Ensure code blocks are properly escaped
            processedValue = escapeCodeBlocks(processedValue);
            
            if (editorRef.current.innerHTML !== processedValue) {
                editorRef.current.innerHTML = processedValue;
                
                const textContent = editorRef.current.textContent?.trim() || '';
                setIsEmpty(!textContent);
            }
        }
    }, [value]);

    useEffect(() => {
        if (!mentionFormatData || !Array.isArray(mentionFormatData) || mentionFormatData.length === 0) {
            return;
        }

        if (editorRef.current) {
            if (editorRef.current.hasAttribute('data-tribute')) {
                return;
            }

            if (tributeRef.current) {
                try {
                    tributeRef.current.detach(editorRef.current);
                } catch (error) {
                    console.error('Error detaching tribute:', error);
                }
                tributeRef.current = null;
            }

            if (editorRef.current._tributeHandler) {
                editorRef.current.removeEventListener('tribute-replaced', editorRef.current._tributeHandler);
                editorRef.current._tributeHandler = null;
            }

            tributeRef.current = new Tribute({
                collection: [
                    {
                        trigger: '@',
                        values: (text, cb) => {
                            if (!mentionFormatData || mentionFormatData.length === 0) {
                                cb([]);
                                return;
                            }

                            const filteredData = mentionFormatData.filter(user =>
                                !text || text === "" ||
                                user.key.toLowerCase().includes(text.toLowerCase()) ||
                                user.value.toLowerCase().includes(text.toLowerCase())
                            );
                            cb(filteredData);
                        },
                        selectTemplate: function (item) {
                            return `@${item.original.value}`;
                        },
                        containerClass: 'tribute-container zenboards-mentions',
                        menuItemTemplate: function (item) {
                            return `
                                <div class="zenboards-mention-item">
                                    <img src="${item.original.avatar}" 
                                        onerror="this.src='/default-avatar.png'" />
                                    <div>
                                        <div class="zenboards-mention-item--user-name">${item.original.key}</div>
                                        <div class="zenboards-mention-item--username">@${item.original.value}</div>
                                    </div>
                                </div>
                            `;
                        },
                        noMatchTemplate: null,
                        lookup: 'key',
                        fillAttr: 'key'
                    }
                ]
            });

            try {
                tributeRef.current.attach(editorRef.current);
            } catch (error) {
                console.error('Error attaching tribute:', error);
                return;
            }

            const handleTributeReplaced = (e) => {
                const content = editorRef.current.innerHTML;
                setFieldText(content);
                onChangeHandler(content);
                searchHandler(editorRef.current.textContent);
            };

            editorRef.current.addEventListener('tribute-replaced', handleTributeReplaced);
            editorRef.current._tributeHandler = handleTributeReplaced;
        }

        return () => {
            if (editorRef.current) {
                if (editorRef.current._tributeHandler) {
                    editorRef.current.removeEventListener('tribute-replaced', editorRef.current._tributeHandler);
                    editorRef.current._tributeHandler = null;
                }
                editorRef.current.removeAttribute('data-tribute');
            }

            if (tributeRef.current && editorRef.current) {
                try {
                    tributeRef.current.detach(editorRef.current);
                } catch (error) {
                    console.error('Error during cleanup detach:', error);
                }
                tributeRef.current = null;
            }
        };
    }, [mentionFormatData]);

    const searchHandler = (text) => {
        const splitedTexts = text?.split(' ');
        const lastText = splitedTexts[splitedTexts.length - 1]?.includes('@') ?
            splitedTexts[splitedTexts.length - 1]?.split('@')[1] : "";
        if (lastText && !mentionFormatData.find(user => user?.value?.includes(lastText))) {
            // dispatch(fetchSearchedMembers({ searchKey: lastText }));
        }
    };

    const updateContent = () => {
    if (!editorRef.current) return;

    const editor = editorRef.current;

    const imgs = Array.from(editor.querySelectorAll("img"));
    const seen = new Set();

    imgs.forEach(img => {
        const src = img.getAttribute("src");
        if (!src) return;

        const insideWrapper = img.closest("span[style*='overflow:hidden'], span[style*='inline-block']");

        if (!seen.has(src)) {
            seen.add(src);
        } else {
            if (!insideWrapper) {
                img.remove();
            }
        }
    });

    // Escape code blocks to prevent HTML rendering
    const rawContent = editor.innerHTML;
    const escapedContent = escapeCodeBlocks(rawContent);
    
    // Update editor if content changed
    if (rawContent !== escapedContent) {
        const selection = window.getSelection();
        const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
        const cursorPosition = range ? {
            start: range.startOffset,
            end: range.endOffset,
            node: range.startContainer
        } : null;
        
        editor.innerHTML = escapedContent;
        
        // Restore cursor position if possible
        if (cursorPosition && range) {
            try {
                const newRange = document.createRange();
                if (cursorPosition.node && cursorPosition.node.parentNode) {
                    newRange.setStart(cursorPosition.node, Math.min(cursorPosition.start, cursorPosition.node.textContent.length));
                    newRange.setEnd(cursorPosition.node, Math.min(cursorPosition.end, cursorPosition.node.textContent.length));
                    selection.removeAllRanges();
                    selection.addRange(newRange);
                }
            } catch (e) {
                // If cursor restoration fails, just focus the editor
                editor.focus();
            }
        }
    }

    const content = editor.innerHTML;
    const textContent = editor.textContent || "";

    setFieldText(content);
    setIsEmpty(!textContent.trim());
    onChangeHandler(content);
    searchHandler(textContent);
};


    const exec = (cmd, value = null) => {
        document.execCommand(cmd, false, value);
        editorRef.current?.focus();
        updateContent();
    };

    const handleBold = () => exec('bold');
    const handleUnderline = () => exec('underline');
    const handleItalic = () => {
        const sel = window.getSelection();
        if (!sel.rangeCount) return;

        const range = sel.getRangeAt(0);
        const container = range.commonAncestorContainer;

        // if selection is inside <em>, unwrap it
        const emParent = container.nodeType === 3
            ? container.parentElement.closest('em')
            : container.closest?.('em');

        if (emParent) {
            // unwrap: replace <em> with its contents
            const parent = emParent.parentNode;
            while (emParent.firstChild) {
                parent.insertBefore(emParent.firstChild, emParent);
            }
            emParent.remove();
            updateContent();
            return;
        }

        // otherwise wrap selected text with <em>
        const selectedText = range.toString();
        if (!selectedText) return;

        const em = document.createElement('em');
        em.textContent = selectedText;

        range.deleteContents();
        range.insertNode(em);

        // move cursor after inserted element
        range.setStartAfter(em);
        sel.removeAllRanges();
        sel.addRange(range);

        updateContent();
    };

    const handleCode = () => {
        const editor = editorRef.current;
        if (!editor) return;

        // Focus the editor first
        editor.focus();

        const sel = window.getSelection();
        let range;
        
        if (!sel.rangeCount) {
            // If no selection, create one at the end of editor
            range = document.createRange();
            range.selectNodeContents(editor);
            range.collapse(false); // Collapse to end
            sel.removeAllRanges();
            sel.addRange(range);
        } else {
            range = sel.getRangeAt(0);
            
            // Check if selection is within the editor
            const isSelectionInEditor = editor.contains(range.commonAncestorContainer) || 
                                        range.commonAncestorContainer === editor;
            
            if (!isSelectionInEditor) {
                // Selection is outside editor, move cursor to end of editor
                range = document.createRange();
                range.selectNodeContents(editor);
                range.collapse(false); // Collapse to end
                sel.removeAllRanges();
                sel.addRange(range);
            }
        }

        const codeNodes = [];

        const walker = document.createTreeWalker(
            editor,
            NodeFilter.SHOW_ELEMENT,
            {
                acceptNode(node) {
                    if (node.tagName === "CODE") {
                        const nodeRange = document.createRange();
                        nodeRange.selectNodeContents(node);

                        // Check if node intersects selection range
                        return range.compareBoundaryPoints(Range.END_TO_START, nodeRange) < 0 &&
                            range.compareBoundaryPoints(Range.START_TO_END, nodeRange) > 0
                            ? NodeFilter.FILTER_ACCEPT
                            : NodeFilter.FILTER_SKIP;
                    }
                    return NodeFilter.FILTER_SKIP;
                }
            }
        );

        while (walker.nextNode()) codeNodes.push(walker.currentNode);

        if (codeNodes.length > 0) {
            codeNodes.forEach(codeNode => {
                const parent = codeNode.parentNode;

                // Move children out
                while (codeNode.firstChild) {
                    parent.insertBefore(codeNode.firstChild, codeNode);
                }

                codeNode.remove();
            });

            updateContent();
            return;
        }

        const selectedText = range.toString();
        
        // If no text is selected, create an empty code block at cursor position
        if (!selectedText) {
            const code = document.createElement("code");
            code.style.backgroundColor = "var(--zenboards-secondary-color)";
            code.style.padding = "10px 16px";
            code.style.borderRadius = "3px";
            code.style.display = "block";
            code.style.minHeight = "40px";
            
            const textNode = document.createTextNode('');
            code.appendChild(textNode);
            
            // Get the container where cursor is
            const container = range.startContainer;
            
            // Find the closest block element (div, p, etc.)
            let blockElement = null;
            if (container.nodeType === Node.ELEMENT_NODE) {
                if (container.tagName === 'DIV' || container.tagName === 'P') {
                    blockElement = container;
                } else if (container === editor) {
                    blockElement = container;
                }
            } else {
                // Text node - find parent block
                let parent = container.parentElement;
                while (parent && parent !== editor) {
                    if (parent.tagName === 'DIV' || parent.tagName === 'P') {
                        blockElement = parent;
                        break;
                    }
                    parent = parent.parentElement;
                }
                if (!blockElement) blockElement = editor;
            }
            
            // Check if block is empty (only whitespace, br, or nothing)
            const isEmpty = blockElement && (
                !blockElement.textContent || 
                blockElement.textContent.trim() === '' ||
                (blockElement.children.length === 0 && blockElement.innerHTML.trim() === '') ||
                (blockElement.children.length === 1 && blockElement.querySelector('br'))
            );
            
            if (isEmpty && blockElement && blockElement !== editor && blockElement.parentNode) {
                // Replace empty block with code block
                blockElement.parentNode.replaceChild(code, blockElement);
            } else {
                // Insert code block
                if (blockElement === editor) {
                    // Append to editor
                    editor.appendChild(code);
                } else if (blockElement && blockElement.parentNode) {
                    // Insert after the block element
                    if (blockElement.nextSibling) {
                        blockElement.parentNode.insertBefore(code, blockElement.nextSibling);
                    } else {
                        blockElement.parentNode.appendChild(code);
                    }
                } else {
                    // Fallback: try to insert at cursor
                    try {
                        range.insertNode(code);
                    } catch (e) {
                        editor.appendChild(code);
                    }
                }
            }
            
            // Place cursor inside code block
            const newRange = document.createRange();
            newRange.setStart(textNode, 0);
            newRange.setEnd(textNode, 0);
            sel.removeAllRanges();
            sel.addRange(newRange);
            
            updateContent();
            return;
        }

        // If text is selected, wrap it in code block
        const code = document.createElement("code");
        code.style.backgroundColor = "var(--zenboards-secondary-color)";
        code.style.padding = "10px 16px";
        code.style.borderRadius = "3px";
        code.style.display = "block";
        code.style.minHeight = "40px";
        // Use textContent to ensure HTML entities are escaped
        code.textContent = selectedText;

        range.deleteContents();
        range.insertNode(code);

        // Place cursor inside code block at the end
        const textNode = code.firstChild;
        if (textNode && textNode.nodeType === Node.TEXT_NODE) {
            range.setStart(textNode, textNode.textContent.length);
            range.setEnd(textNode, textNode.textContent.length);
        } else {
            range.setStartAfter(code);
            range.setEndAfter(code);
        }
        sel.removeAllRanges();
        sel.addRange(range);

        updateContent();
    };

    const handleQuote = () => {
        const sel = window.getSelection();
        if (!sel.rangeCount) return;

        const anchor = sel.anchorNode;
        const parentEl = anchor.nodeType === 3 ? anchor.parentElement : anchor;

        const inBlockquote = parentEl.closest("blockquote");

        if (inBlockquote) {
            // Remove blockquote → convert back to paragraph
            document.execCommand("formatBlock", false, "p");
        } else {
            // Add blockquote
            document.execCommand("formatBlock", false, "blockquote");
        }

        updateContent();
    };

    const handleBullet = () => exec('insertUnorderedList');

    const handleLink = () => {
        const url = prompt('Enter URL:');
        if (!url) return;

        // Insert the link using execCommand
        exec('createLink', url);

        // Now add custom attributes to the inserted link
        const selection = window.getSelection();
        if (!selection.rangeCount) return;

        const anchor = selection.anchorNode?.parentElement;
        if (anchor && anchor.tagName === "A") {
            anchor.setAttribute("target", "_blank");
            anchor.setAttribute("rel", "noopener noreferrer");
            anchor.setAttribute("data-custom", "my-meta");
            anchor.style.textDecoration = "underline";
        }

        updateContent();
    };

    const handleKeyDownInternal = (e) => {
        // Handle Enter key inside code blocks
        if (e.key === 'Enter') {
            const selection = window.getSelection();
            if (selection.rangeCount > 0) {
                const range = selection.getRangeAt(0);
                const codeElement = range.commonAncestorContainer.nodeType === 3
                    ? range.commonAncestorContainer.parentElement?.closest('code')
                    : range.commonAncestorContainer.closest?.('code');

                if (codeElement) {
                    e.preventDefault();
                    
                    // Calculate cursor position before normalization
                    let cursorOffset = 0;
                    try {
                        // Create a range from start of code element to cursor
                        const tempRange = document.createRange();
                        tempRange.selectNodeContents(codeElement);
                        tempRange.setEnd(range.startContainer, range.startOffset);
                        cursorOffset = tempRange.toString().length;
                    } catch (err) {
                        // Fallback: estimate position
                        const fullText = codeElement.textContent || '';
                        cursorOffset = fullText.length;
                    }
                    
                    // Normalize code block to have a single text node
                    const codeTextNode = normalizeCodeBlock(codeElement);
                    if (!codeTextNode) return;

                    const textContent = codeTextNode.textContent || '';
                    // Ensure cursor offset is within bounds
                    cursorOffset = Math.min(Math.max(0, cursorOffset), textContent.length);
                    
                    if (e.shiftKey) {
                        // Shift+Enter: Insert line break inside code block
                        const beforeText = textContent.substring(0, cursorOffset);
                        const afterText = textContent.substring(cursorOffset);
                        codeTextNode.textContent = beforeText + '\n' + afterText;
                        range.setStart(codeTextNode, cursorOffset + 1);
                        range.setEnd(codeTextNode, cursorOffset + 1);
                        selection.removeAllRanges();
                        selection.addRange(range);
                    } else {
                        // Regular Enter: Exit code block and create new div
                        const afterText = textContent.substring(cursorOffset);
                        
                        // Update code block with text before cursor
                        if (cursorOffset === 0) {
                            codeTextNode.textContent = '';
                        } else {
                            codeTextNode.textContent = textContent.substring(0, cursorOffset);
                        }
                        
                        // Create new div after code block
                        const newDiv = document.createElement('div');
                        
                        // Insert after code block
                        if (codeElement.nextSibling) {
                            codeElement.parentNode.insertBefore(newDiv, codeElement.nextSibling);
                        } else {
                            codeElement.parentNode.appendChild(newDiv);
                        }
                        
                        // If there's text after cursor, add it to the new div
                        if (afterText) {
                            const newTextNode = document.createTextNode(afterText);
                            newDiv.appendChild(newTextNode);
                            range.setStart(newTextNode, afterText.length);
                            range.setEnd(newTextNode, afterText.length);
                        } else {
                            // Place cursor in the new div (create a br for empty div)
                            newDiv.innerHTML = '<br>';
                            range.setStart(newDiv, 0);
                            range.setEnd(newDiv, 0);
                        }
                        
                        selection.removeAllRanges();
                        selection.addRange(range);
                    }
                    
                    updateContent();
                    return;
                }
            }
        }

        if (e.key === 'Enter' && e.shiftKey) {
            e.preventDefault();
            exec('insertLineBreak');
        }

        if (onKeyDown) {
            onKeyDown(e);
        }
    };

    const cleanPastedHTMLImages = async (html) => {
        const div = document.createElement("div");
        div.innerHTML = html;

        const base64Imgs = div.querySelectorAll("img[src^='data:image']");
        let uploadedImages = []; // store {id, url, name, ...}

        for (const img of base64Imgs) {
            const base64 = img.src;
            const file = base64ToFile(base64, "pasted-image.png");

            // Upload file & get full object
            const uploaded = await handleImageChange(
                { target: { files: [file] } },
                imageType,
            );

            uploadedImages.push(uploaded);

            // REPLACE IMG SRC
            img.src = uploaded.url;

            // WRAP with remove button
            const wrapper = document.createElement("div");
            wrapper.style.position = "relative";
            wrapper.style.display = "inline-block";
            wrapper.style.margin = "10px 0";
            wrapper.style.padding = "20px";
            wrapper.style.boxSizing = "border-box";
            wrapper.className = `zenboards-image-wrapper-${uploaded.id}`;

            const removeBtn = document.createElement("button");
            removeBtn.className = "zenboards-remove-image-editor";
            removeBtn.textContent = "✕";
            removeBtn.style.position = "absolute";
            removeBtn.style.top = "4px";
            removeBtn.style.right = "4px";
            removeBtn.style.background = "rgba(0,0,0,0.6)";
            removeBtn.style.color = "#fff";
            removeBtn.style.border = "none";
            removeBtn.style.cursor = "pointer";
            removeBtn.style.padding = "4px 6px";
            removeBtn.style.borderRadius = "4px";
            removeBtn.style.fontSize = "12px";
            removeBtn.dataset.imageId = uploaded.id;

            removeBtn.onclick = (e) => {
                e.stopPropagation();
                wrapper.remove();
                handleRemoveImage(uploaded.id);
            };

            // wrap original img
            img.parentNode.insertBefore(wrapper, img);
            wrapper.appendChild(img);
            wrapper.appendChild(removeBtn);
        }

        // REMOVE duplicate images outside wrappers
        const allImgs = div.querySelectorAll("img");
        const seen = new Set();

        allImgs.forEach((img) => {
            const url = img.src;
            const wrapper = img.closest("div[style*='inline-block']");

            if (!seen.has(url)) {
                seen.add(url);
            } else if (!wrapper) {
                img.remove();
            }
        });

        return {
            html: div.innerHTML,
            uploadedImages,
        };
    };

    useEffect(() => {
        const editor = editorRef.current;
        if (!editor) return;

        const handleClick = (e) => {
            const btn = e.target.closest(".zenboards-remove-image-editor");
            if (!btn) return;

            const imageId = btn.dataset.imageId; // MUST match data-image-id=""
            const wrapper = btn.closest(".zenboards-image-wrapper-" + imageId);

            // Call your removal callback (external cleanup, DB, state)
            handleRemoveImage(imageId);

            // Remove the visual wrapper (and the image inside it)
            if (wrapper) wrapper.remove();

            // Update the editor HTML
            updateContent();
        };

        // Prevent HTML rendering inside code blocks
        const handleBeforeInput = (e) => {
            const selection = window.getSelection();
            if (!selection.rangeCount) return;

            const range = selection.getRangeAt(0);
            const codeElement = range.commonAncestorContainer.nodeType === 3
                ? range.commonAncestorContainer.parentElement?.closest('code')
                : range.commonAncestorContainer.closest?.('code');

            if (codeElement && e.inputType === 'insertFromPaste' && e.dataTransfer) {
                // For paste events, we'll handle in handlePaste
                return;
            }

            if (codeElement && e.inputType === 'insertHTML') {
                // Prevent HTML insertion in code blocks
                e.preventDefault();
                const text = e.data || '';
                // Insert as plain text
                const textNode = document.createTextNode(text);
                range.deleteContents();
                range.insertNode(textNode);
                range.setStartAfter(textNode);
                range.setEndAfter(textNode);
                selection.removeAllRanges();
                selection.addRange(range);
                updateContent();
            }
        };

        editor.addEventListener("click", handleClick);
        editor.addEventListener("beforeinput", handleBeforeInput);

        return () => {
            editor.removeEventListener("click", handleClick);
            editor.removeEventListener("beforeinput", handleBeforeInput);
        };
    }, []);

    const stripCSSFromHTML = (html) => {
        const div = document.createElement('div');
        div.innerHTML = html;

        // Remove all style attributes
        const elementsWithStyle = div.querySelectorAll('[style]');
        elementsWithStyle.forEach(el => {
            el.removeAttribute('style');
        });

        // Remove all class attributes
        const elementsWithClass = div?.querySelectorAll('[class]');
        elementsWithClass.forEach(el => {
            el.removeAttribute('class');
        });

        // Remove all data-* attributes except data-imageId (for custom image wrapper)
        const elementsWithData = div?.querySelectorAll('[data-*]');
        elementsWithData.forEach(el => {
            Array.from(el.attributes).forEach(attr => {
                if (attr.name.startsWith('data-') && attr.name !== 'data-imageId' && attr.name !== 'data-image-id') {
                    el.removeAttribute(attr.name);
                }
            });
        });

        return div.innerHTML;
    };

    const handlePaste = async (e) => {
        const selection = window.getSelection();
        if (!selection.rangeCount) return;

        const range = selection.getRangeAt(0);
        const codeElement = range.commonAncestorContainer.nodeType === 3
            ? range.commonAncestorContainer.parentElement?.closest('code')
            : range.commonAncestorContainer.closest?.('code');

        // If pasting into a code block, treat as plain text only
        if (codeElement) {
            e.preventDefault();
            const text = e.clipboardData.getData("text/plain");
            const textNode = document.createTextNode(text);
            range.deleteContents();
            range.insertNode(textNode);
            range.setStartAfter(textNode);
            range.setEndAfter(textNode);
            selection.removeAllRanges();
            selection.addRange(range);
            updateContent();
            return;
        }

        // Check if it's a URL paste - handlePasteLinkinEditor returns true if it handled the paste
        const linkResult = handlePasteLinkinEditor(e);

        if (linkResult === true) {
            // Link was already inserted by handlePasteLinkinEditor, just update content
            updateContent();
            return;
        }

        e.preventDefault();

        const html = e.clipboardData.getData("text/html");
        const text = e.clipboardData.getData("text/plain");

        if (html) {
            const strippedHtml = stripCSSFromHTML(html);
            const cleaned = await cleanPastedHTMLImages(strippedHtml);
            document.execCommand("insertHTML", false, cleanPasteContent(cleaned.html));
        } else {
            const safe = text.replace(/\n/g, "<br>");
            const cleaned = await cleanPastedHTMLImages(safe);
            document.execCommand("insertHTML", false, cleanPasteContent(cleaned.html));
        }

        updateContent();
    };

    const handleImageChange = async (event, type) => {
        if (onImageChange) {
            return await onImageChange(event, type, editorRef, updateContent);
        }
    };

    const handleRemoveImage = (imageId) => {
        if (onRemoveImage) {
            onRemoveImage(imageId, editorRef, updateContent);
        }
    };

    const truncateFileName = (name, maxLength = 25) => {
        if (name.length <= maxLength) return name;
        const extension = name.split('.').pop();
        const nameWithoutExt = name.substring(0, name.lastIndexOf('.'));
        const truncated = nameWithoutExt.substring(0, maxLength - extension.length - 4);
        return `${truncated}...${extension}`;
    };

    const imageOption = onImageChange ? [{
            icon: zcMedia,
            onClick: () => document.getElementById('card-image-upload')?.click(),
        }] : [];

    const toolbarButtons = [
        { icon: zcBold, onClick: handleBold },
        { icon: zcItalic, onClick: handleItalic },
        { icon: zcUnderline, onClick: handleUnderline },
        { icon: zcCode, onClick: handleCode },
        { icon: zcList, onClick: handleBullet },
        { icon: zcLink, onClick: handleLink },
        { icon: zcQuote, onClick: handleQuote },
        ...imageOption,
    ];

    return (
        <>
            {showToolbar ? (
                <Box 
                    color='var(--zenboards-font-color)'
                    className='parent'
                    width='100%'
                    border="1px solid var(--zenboards-border-color)" 
                    borderRadius="6px"
                >
                    <Flex
                        gap={5}
                        flexWrap="wrap"
                        marginBottom="10px"
                        direction="row"
                        className='parent-1'
                        bg='var(--zenboards-secondary-color)'
                        p="8px"
                    >
                        {toolbarButtons.map(({ icon, onClick }, index) => (
                            <Button
                                key={index}
                                size="sm"
                                variant="plain"
                                onClick={onClick}
                                minWidth="auto"
                                height="auto"
                                padding={0}
                                disabled={isUploading && index === toolbarButtons.length - 1}
                                fill={"#586774"}
                            >
                                <Icon
                                    as={icon}
                                    boxSize="md"
                                    fill={'inherit !important'}
                                />
                            </Button>
                        ))}
                    </Flex>

                    <input
                        id="card-image-upload"
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => handleImageChange(e, imageType)}
                    />

                    <Box
                        ref={editorRef}
                        contentEditable
                        suppressContentEditableWarning
                        onInput={updateContent}
                        onKeyDown={handleKeyDownInternal}
                        onBlur={onBlur}
                        onPaste={handlePaste}
                        marginTop={showToolbar ? "0" : marginTop}
                        marginBottom={marginBottom}
                        autoFocus={autoFocus}
                        style={{
                            caretColor: 'var(--zenboards-primary-color)',
                            outline: 'none',
                            resize: 'vertical',
                            minHeight: minHeight || '36px',
                            height: height || '36px',
                            maxHeight: maxHeight || '36px',
                            overflow: 'auto',
                            padding: padding,
                            position: 'relative',
                            ...style
                        }}
                        _before={isEmpty ? {
                            content: `"${placeholder}"`,
                            position: 'absolute',
                            color: 'var(--zenboards-font-color',
                            pointerEvents: 'none',
                            fontSize: '14px',
                        } : {}}
                        fontSize={ "14px"}
                        fontWeight={"normal"}
                        css={{
                            '&::-webkit-scrollbar': {
                            width: '6px',
                            },
                            '&::-webkit-scrollbar-track': {
                            width: '6px',
                            },
                            '&::-webkit-scrollbar-thumb': {
                            background: "#CBD1D7",
                            borderRadius: '9999px',
                            },
                        }}
                        className='zenboards-post-editor'
                        width={inputWidth}
                    />

                    {isUploading && (
                        <Text margin="12px 0" fontSize="14px" fontWeight="500">
                            {__('Uploading image...', 'zencommunity')}
                        </Text>
                    )}

                    {uploadedImages.length > 0 && (
                        <Flex gap={2} flexWrap="wrap" margin="12px 0">
                            {uploadedImages.map((image) => {
                                return (
                                    <Flex
                                        key={image.id}
                                        alignItems="center"
                                        justifyContent="space-between"
                                        gap={2}
                                        padding="16px"
                                        borderRadius="4px"
                                        border="1px solid var(--zenboards-gray-light)"
                                    >
                                        <Flex alignItems="center" gap={1}>
                                            <Icon as={IoDocumentOutline} />
                                            <Text fontSize="14px" fontWeight="500">
                                                {truncateFileName(image.name || 'image.jpg')}
                                            </Text>
                                        </Flex>
                                        <Button
                                            variant="plain"
                                            onClick={() => handleRemoveImage(image.id)}
                                            height="auto"
                                            minWidth="auto"
                                            padding={0}
                                        >
                                            <Icon as={BsTrash} size="xs" />
                                        </Button>
                                    </Flex>
                                );
                            })}
                        </Flex>
                    )}
                </Box>
            ) : (
                <Box
                    ref={editorRef}
                    contentEditable
                    suppressContentEditableWarning
                    onInput={updateContent}
                    onKeyDown={onKeyDown}
                    autoFocus={autoFocus}
                    style={{
                        caretColor: 'var(--zenboards-primary-color)',
                        outline: 'none',
                        resize: 'vertical',
                        minHeight: minHeight || '36px',
                        height: height || '36px',
                        maxHeight: maxHeight,
                        overflow: 'auto',
                        position: 'relative',
                        color: "var(--zenboards-font-color)",
                        ...style
                    }}
                    _before={isEmpty ? {
                        content: `"${placeholder}"`,
                        position: 'absolute',
                        left: '12px',
                        top: '8px',
                        color: 'gray.400',
                        pointerEvents: 'none'
                    } : {}}
                    fontSize="14px"
                    textAlign="left"
                    padding={3}
                    className="zenboards-post-editor"
                />
            )}
        </>
    );
};

export default PostTextWithMention;