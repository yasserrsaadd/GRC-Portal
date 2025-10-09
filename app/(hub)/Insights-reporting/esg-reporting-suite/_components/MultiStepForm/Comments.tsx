import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { useAlertActions } from '@/context/alert-context';
import axios from "axios";
import { CalendarIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { FaUser } from "react-icons/fa";

// Type definitions for the Comments component
interface User {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  country?: string;
  position?: string;
  profile_image?: string;
  organization_id: number;
  status?: 'active' | 'inactive';
  created_at?: string;
}

interface CommentAuthor {
  id: number;
  name: string;
  image?: string;
}

interface TopicComment {
  id: string | number;
  comment_text: string;
  created_at: string;
  author: CommentAuthor;
}

interface CommentsProps {
  topicId: string;
  topicCommentsAttr?: TopicComment[];
}

interface DropdownPosition {
  top: number;
  left: number;
}

interface CreateCommentResponse {
  topic: {
    comments: TopicComment[];
  };
}

interface CompanyUsersResponse {
  users: User[];
}

interface UserHoverCardProps {
  userId: string;
  children: React.ReactNode;
}

// Helper function to safely extract error message
const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'object' && error !== null && 'response' in error) {
    const axiosError = error as any;
    return axiosError.response?.data?.message || axiosError.message || 'Unknown error';
  }
  return 'Unknown error occurred';
};

const ISSB_API_URL = process.env.NEXT_PUBLIC_ISSB_URL;
const API_URL = process.env.NEXT_PUBLIC_AUTH_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;


const createComment = async (topicId: string, commentText: string): Promise<CreateCommentResponse> => {
  const response = await axios.post<CreateCommentResponse>(
    `${ISSB_API_URL}/api/v1/topics/${topicId}/comments`,
    {
      comment_text: commentText
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AUTH_TOKEN}`,
      },
    }
  );

  if (response.status !== 200 && response.status !== 201) {
    throw new Error(`Failed to add comment: ${response.statusText}`);
  }

  return response.data;
};

const getAllCompanyUsers = async (): Promise<User[]> => {
  const response = await axios.get<CompanyUsersResponse>(
    `${API_URL}/organizations/current/users?limit=1000`,
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AUTH_TOKEN}`,
      },
    }
  );
  return response.data.users;
};

function processHTMLForBackend(html: string): string | null {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;

  // Replace each mention span with its data-mention value (which is now just @username)
  const mentions = tempDiv.querySelectorAll("span[data-mention]");
  mentions.forEach((span) => {
    const htmlSpan = span as HTMLElement;
    const mentionText = htmlSpan.dataset.mention;
    if (mentionText && span.parentNode) {
      const textNode = document.createTextNode(mentionText);
      span.parentNode.replaceChild(textNode, span);
    }
  });

  return tempDiv.textContent;
}

const Comments = ({ topicId, topicCommentsAttr }: CommentsProps) => {
  const [topicComments, setTopicComments] = useState<TopicComment[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [caretStartPos, SetCaretStartPos] = useState<number>(0);
  const [showMentionsDropdown, setShowMentionsDropdown] = useState<boolean>(false);
  const [mentionSearchTerm, setMentionSearchTerm] = useState<string>("");
  const [selectedMentionIndex, setSelectedMentionIndex] = useState<number>(0);
  const [dropdownPosition, setDropdownPosition] = useState<DropdownPosition>({
    top: 0,
    left: 0,
  });
  const inputRef = useRef<HTMLDivElement>(null);
  const { addAlert } = useAlertActions();

  useEffect(() => {
    (async () => setUsers(await getAllCompanyUsers()))();
    setTopicComments(topicCommentsAttr || []);
  }, [topicCommentsAttr]);

  const handleSubmitComment = async (): Promise<void> => {
    const inputElement = inputRef.current;
    if (!inputElement) return;

    const processedText = processHTMLForBackend(inputElement.innerHTML);

    if (!processedText?.trim()) return;

    try {
      let new_comments = (await createComment(topicId, processedText)).topic
        .comments;
      if (!new_comments || !Array.isArray(new_comments)) new_comments = [];
      setTopicComments(new_comments);
      inputElement.innerHTML = ""; // Clear input
    } catch (error) {
      console.error("Error adding comment:", error);
      addAlert({ type: 'error', title: 'Comment Error', description: `Failed to add comment: ${getErrorMessage(error)}`, duration: 5000 });
    }
  };

  const handleCommentInputKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    // Handle mention dropdown navigation
    if (showMentionsDropdown) {
      const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(mentionSearchTerm.toLowerCase())
      );

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedMentionIndex((prev) =>
          prev < filteredUsers.length - 1 ? prev + 1 : 0
        );
        return;
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedMentionIndex((prev) =>
          prev > 0 ? prev - 1 : filteredUsers.length - 1
        );
        return;
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (filteredUsers[selectedMentionIndex]) {
          handleMentionSelect(filteredUsers[selectedMentionIndex]);
        }
        return;
      } else if (event.key === "Escape") {
        setShowMentionsDropdown(false);
        setSelectedMentionIndex(0);
        return;
      }
    }

    if (event.key === "Enter" && !event.shiftKey && !showMentionsDropdown) {
      event.preventDefault();
      handleSubmitComment();
      return;
    }

    const inputElement = inputRef.current;
    if (!inputElement) return;

    // Get caret position before processing
    setTimeout(() => {
      getCaretPosition(inputElement);

      const text = inputElement.textContent || "";
      const textBeforeCaret = text.slice(0, caretStartPos);


      if (event.key === "@") {
        const rect = inputElement.getBoundingClientRect();
        setDropdownPosition({ top: rect.bottom, left: rect.left });
        setShowMentionsDropdown(true);
        setMentionSearchTerm("");
        setSelectedMentionIndex(0);
      } else if (event.ctrlKey && event.code === "Space") {
        event.preventDefault();
        const lastAt = textBeforeCaret?.lastIndexOf("@");
        if (lastAt !== undefined && lastAt !== -1 && textBeforeCaret && caretStartPos > lastAt) {
          setShowMentionsDropdown(true);
          setMentionSearchTerm(textBeforeCaret.slice(lastAt + 1));
          setSelectedMentionIndex(0);
        }
      }

      // Update search term if typing after @
      if (showMentionsDropdown) {
        const lastAt = textBeforeCaret?.lastIndexOf("@");
        if (lastAt !== undefined && lastAt !== -1 && textBeforeCaret) {
          const searchTerm = textBeforeCaret.slice(lastAt + 1);
          setMentionSearchTerm(searchTerm);
          setSelectedMentionIndex(0); // Reset selection when searching
        } else {
          // If @ symbol not found, hide dropdown
          setShowMentionsDropdown(false);
        }
      }
    }, 0);
  };

  const handleCommentButtonClick = async (): Promise<void> => {
    await handleSubmitComment();
  };

  const getCaretPosition = (element: HTMLElement): void => {
    const sel = window.getSelection();
    if (
      sel &&
      sel.rangeCount > 0 &&
      sel.anchorNode &&
      element.contains(sel.anchorNode)
    ) {
      const range = sel.getRangeAt(0).cloneRange();
      range.selectNodeContents(element);
      range.setEnd(sel.anchorNode, sel.anchorOffset);
      SetCaretStartPos(range.toString().length);
    }
  };

  const handleMentionSelect = (user: User): void => {
    const inputElement = inputRef.current;
    if (!inputElement) return;

    const text = inputElement.textContent || "";
    const textBeforeCaret = text.slice(0, caretStartPos);
    const lastAtIndex = textBeforeCaret.lastIndexOf("@");

    if (lastAtIndex === -1) return;

    // The mention text that will be sent to backend in the required format
    const mentionText = `@tag{${user.organization_id}-${user.id}-${user.name}}`;

    // Use TreeWalker to find the text node containing the "@" symbol
    const walker = document.createTreeWalker(
      inputElement,
      NodeFilter.SHOW_TEXT
    );

    let currentNode = null;
    let cumulativeLength = 0;
    let matchNode = null;
    let matchStartOffset = -1;

    while ((currentNode = walker.nextNode())) {
      const nodeText = currentNode.textContent;
      if (!nodeText) continue;

      const nodeLength = nodeText.length;

      // Check if "@" is within this node
      const nodeStartIndex = cumulativeLength;
      const nodeEndIndex = cumulativeLength + nodeLength;

      if (lastAtIndex >= nodeStartIndex && lastAtIndex < nodeEndIndex) {
        matchNode = currentNode;
        matchStartOffset = lastAtIndex - nodeStartIndex;
        break;
      }

      cumulativeLength += nodeLength;
    }

    if (!matchNode) return;

    // Calculate end position (@ symbol + any typed characters after it)
    const textAfterAt = textBeforeCaret.slice(lastAtIndex + 1);
    const matchEndOffset = matchStartOffset + 1 + textAfterAt.length;

    // Create mention span
    const span = document.createElement("span");
    span.setAttribute("data-mention", mentionText); // Full backend format
    span.setAttribute("data-user-id", user.id.toString());
    span.setAttribute("data-user-name", user.name);
    span.className = "font-bold text-[#3B82F6] bg-[#cce9fc] px-2 rounded cursor-pointer"; // Match the comment style
    span.contentEditable = "false"; // Make mention non-editable
    span.title = `${user.name} - ${user.email || 'No email'}`; // Tooltip with basic info
    span.textContent = `@${user.name}`; // Display @name to match comments

    // Create range and replace content
    const range = document.createRange();
    range.setStart(matchNode, matchStartOffset);
    const nodeTextLength = matchNode.textContent?.length || 0;
    range.setEnd(matchNode, Math.min(matchEndOffset, nodeTextLength));

    // Delete the @ and any characters typed after it
    range.deleteContents();

    // Insert the mention span
    range.insertNode(span);

    // Add a space after the mention
    const spaceNode = document.createTextNode(" ");
    range.setStartAfter(span);
    range.insertNode(spaceNode);

    // Position cursor after the space
    const selection = window.getSelection();
    if (selection) {
      range.setStartAfter(spaceNode);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    }

    inputElement.focus();
    setShowMentionsDropdown(false);
  };

  const convertTextToMentions = (element: HTMLElement): void => {
    // Skip if element already contains mention spans to avoid interference
    if (element.querySelector("span[data-mention]")) {
      return;
    }

    const walker = document.createTreeWalker(
      element,
      NodeFilter.SHOW_TEXT
    );
    const nodes = [];

    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }

    nodes.forEach((node) => {
      const text = node.textContent;
      if (!text) return;

      const regex = /@(\w+(?:\s+\w+)*)/g;
      let match;

      while ((match = regex.exec(text)) !== null) {
        const matchedName = match[1];
        const user = users.find(
          (u) => u.name.toLowerCase() === matchedName.toLowerCase()
        );

        if (user) {
          const mentionText = `@tag{${user.organization_id}-${user.id}-${user.name}}`;

          // Create mention span
          const span = document.createElement("span");
          span.setAttribute("data-mention", mentionText); // Full backend format
          span.setAttribute("data-user-id", user.id.toString());
          span.setAttribute("data-user-name", user.name);
          span.className = "font-bold text-[#3B82F6] bg-[#cce9fc] px-2 rounded cursor-pointer";
          span.contentEditable = "false"; // Make mention non-editable
          span.title = `${user.name} - ${user.email || 'No email'}`; // Tooltip with basic info
          span.textContent = `@${user.name}`; // Display @name to match comments

          // Replace text with mention span
          const range = document.createRange();
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          range.deleteContents();
          range.insertNode(span);

          // Move selection after the mention
          const selection = window.getSelection();
          if (selection) {
            range.setStartAfter(span);
            range.collapse(true);
            selection.removeAllRanges();
            selection.addRange(range);
          }
        }
      }
    });
  };



  const handleCommentInput = () => {
    // Reduced processing to preserve mentions
    // Only auto-convert @username when typing ends with space after a complete username
    const inputElement = inputRef.current;
    if (!inputElement) return;

    // Throttle the conversion to avoid excessive processing
    setTimeout(() => {
      convertTextToMentions(inputElement);
    }, 100);
  };

  const UserHoverCard = ({ userId, children }: UserHoverCardProps) => {
    const user = users.find(u => u.id === parseInt(userId));

    if (!user) {
      return <>{children}</>;
    }

    const formatDateJoined = (dateStr: string): string => {
      const date = new Date(dateStr);
      return `Joined ${date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
    };

    const getInitials = (name: string): string => {
      return name
        .split(' ')
        .map((word: string) => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    };

    return (
      <HoverCard>
        <HoverCardTrigger asChild>
          {children}
        </HoverCardTrigger>
        <HoverCardContent className="w-80 bg-white dark:bg-[#2c2c2c] border">
          <div className="flex gap-4">
            <Avatar>
              <AvatarImage src={user.profile_image} />
              <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
            </Avatar>
            <div className="space-y-2 flex-1">
              <div>
                <h4 className="text-sm font-semibold">{user.name}</h4>
                {user.position && (
                  <p className="text-sm text-muted-foreground">{user.position}</p>
                )}
              </div>

              <div className="space-y-1">
                {user.email && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MailIcon className="h-3 w-3" />
                    <span>{user.email}</span>
                  </div>
                )}

                {user.phone && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <PhoneIcon className="h-3 w-3" />
                    <span>{user.phone}</span>
                  </div>
                )}

                {user.country && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPinIcon className="h-3 w-3" />
                    <span>{user.country}</span>
                  </div>
                )}

                {user.created_at && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CalendarIcon className="h-3 w-3" />
                    <span>{formatDateJoined(user.created_at)}</span>
                  </div>
                )}

                {user.status && (
                  <div className="mt-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${user.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                      }`}>
                      {user.status}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    );
  };

  const formatCommentText = (text: string): (string | React.ReactElement)[] => {
    const parts: (string | React.ReactElement)[] = [];
    // Regex to match @tag{organization_id-user_id-username} format
    const mentionRegex = /@tag\{(\d+)-(\d+)-(.*?)\}/g;
    let lastIndex = 0;

    let match;
    while ((match = mentionRegex.exec(text)) !== null) {
      const fullMatch = match[0];
      const userId = match[2]; // Extract user_id from @tag{org-id-username}
      const userName = match[3]; // Extract username from @tag{org-id-username}

      // Add text before the mention
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }

      // Add styled mention span with hover card - display only username
      parts.push(
        <UserHoverCard key={`${match.index}-${fullMatch}`} userId={userId}>
          <span className="font-bold text-[#3B82F6] bg-[#cce9fc] px-2 rounded cursor-pointer">
            @{userName}
          </span>
        </UserHoverCard>
      );

      lastIndex = match.index + fullMatch.length;
    }

    // Add remaining text after last mention
    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts.length > 0 ? parts : [text];
  };

  const formatDate = (isoDate: string): string => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    };
    return new Date(isoDate).toLocaleDateString("en-US", options);
  };

  return (
    <div className="mt-4">
      <h3 className="font-semibold mb-2">Remarks</h3>
      <label className="font-medium mb-2">Comments</label>
      <div className="w-full border border-accent rounded p-2 bg-[#F8F8F8] dark:bg-[#2c2c2c]">
        <div className="flex items-center gap-2">
          <div className="relative w-full">
            <div
              ref={inputRef}
              className="w-full bg-white dark:bg-[#2c2c2c] rounded px-1 py-2 focus:outline-none border border-accent focus:border-slate-400"
              contentEditable
              data-placeholder="Enter any additional remarks or comments here..."
              onKeyDown={handleCommentInputKeyDown}
              onInput={handleCommentInput}
              onBlur={() =>
                setTimeout(() => setShowMentionsDropdown(false), 200)
              }
              onClick={(e) => {
                // Prevent editing mention spans
                const target = e.target as HTMLElement;
                if (target.hasAttribute && target.hasAttribute('data-mention')) {
                  e.preventDefault();
                }
              }}
            />
            {showMentionsDropdown && users.length > 0 && (
              <div
                className="absolute z-10 mt-2 w-64 bg-white dark:bg-[#2c2c2c] border rounded shadow-lg max-h-60 overflow-y-auto"
                style={{
                  top: `36px`,
                  left: `${dropdownPosition.left}px`,
                }}
              >
                <ul>
                  {users
                    .filter((user) =>
                      user.name
                        .toLowerCase()
                        .includes(mentionSearchTerm.toLowerCase())
                    )
                    .map((user, index) => (
                      <li
                        key={index}
                        className={`px-4 py-2 cursor-pointer hover:bg-accent-hover ${index === selectedMentionIndex
                          ? 'bg-[#DBEAFE] dark:bg-[#1E40AF]'
                          : ''
                          }`}
                        onClick={() => handleMentionSelect(user)}
                        onMouseEnter={() => setSelectedMentionIndex(index)}
                      >
                        {user.name}
                      </li>
                    ))}
                  {users.filter((user) =>
                    user.name
                      .toLowerCase()
                      .includes(mentionSearchTerm.toLowerCase())
                  ).length === 0 && (
                      <li className="px-4 py-2 text-[#6B7280]">
                        No users found
                      </li>
                    )}
                </ul>
              </div>
            )}
          </div>
          <Button
            className="w-40 bg-accent cursor-pointer text-white"
            onClick={handleCommentButtonClick}
          >
            Comment
          </Button>
        </div>
        <div className="py-2">
          {topicComments && topicComments.length > 0 ? (
            topicComments.map((comment) => (
              <div key={comment.id} className="flex gap-2 p-2 w-full">
                <div className="py-1">
                  {comment.author.image ? (
                    <Image
                      src={comment.author.image}
                      alt="User Avatar"
                      className="h-8 w-8 rounded-full"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-[#d1d1d1a8] flex items-center justify-center">
                      <FaUser className="" size={16} />
                    </div>
                  )}
                </div>
                <div className="flex flex-col w-[90%] gap-2">
                  <div className="flex items-center gap-2">
                    <div className="font-bold text-xl text-[#07838F]">
                      {comment.author.name}
                    </div>
                    <div className="text-[#272727]  dark:text-white">
                      {formatDate(comment.created_at)}
                    </div>
                  </div>
                  <div className="text-[#272727] dark:text-white">
                    {formatCommentText(comment.comment_text)}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-center">
              <span className="text-[#6B7280] dark:text-[#9CA3AF] text-sm">
                No comments yet
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Comments;
