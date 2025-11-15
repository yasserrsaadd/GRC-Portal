import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Requests from "@/lib/api";
import { useAuthStore } from "@/lib/stores/authStore";
import { AIIcon } from "@/public/assets/icons";
import { debounce } from "lodash";
import { useCallback, useEffect, useRef, useState } from "react";
import { CiCircleInfo } from "react-icons/ci";
import { HiSparkles } from "react-icons/hi2";
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

let cachedUserId = null;

const AIModal = ({
  open,
  onOpenChange,
  localValue,
  setLocalValue,
  handleEnhanceAnswer,
  updateSections,
}) => {
  const [responses, setResponses] = useState([localValue]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalLoading, setModalLoading] = useState(false);
  const [newRespons, setNewRespons] = useState(false);

  const addResponse = (newResponse) => {
    setResponses((prev) => {
      const newResponses = [...prev, newResponse];
      setCurrentIndex(newResponses.length - 1);
      return newResponses;
    });
  };

  const handleAction = async (outputType) => {
    setModalLoading(true);
    const newResponse = await handleEnhanceAnswer(outputType, localValue);
    if (newResponse) {
      addResponse(newResponse);
      setNewRespons(true);
    }
    setModalLoading(false);
  };

  const handleAccept = () => {
    const acceptedValue = responses[currentIndex];
    setLocalValue(acceptedValue);
    updateSections(acceptedValue);
    if (newRespons) {
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[600px] p-6 bg-white dark:bg-[#121212]">
        <DialogHeader className="space-y-0">
          <DialogTitle className="text-lg flex items-center gap-2 bg-gradient-to-r from-[#2C5085] via-[#236D8B] to-[#12B6AD] bg-clip-text text-transparent font-semibold">
            <HiSparkles className="text-primary" />
            <span>Levelup AI</span>
          </DialogTitle>
        </DialogHeader>

        <hr className="h-[2px] w-full bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8]" />

        <div className="flex justify-end gap-2">
          <Button
            onClick={() => handleAction("generate")}
            className={`${newRespons
              ? "bg-[#07838F1A] text-[#07838F] hover:bg-[#07838F2A]"
              : "bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] text-white hover:opacity-90"
              }`}
            disabled={modalLoading}
          >
            {modalLoading ? "Loading..." : "Generate"}
          </Button>
          <Button
            onClick={handleAccept}
            className={`${newRespons
              ? "bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] hover:opacity-90"
              : "bg-gray-400 cursor-not-allowed hover:bg-gray-400"
              } text-white`}
            disabled={modalLoading || !newRespons}
          >
            Accept
          </Button>
        </div>

        <div className="border p-3 rounded-md bg-gray-100 dark:bg-gray-800 max-h-[100px] overflow-y-auto text-gray-900 dark:text-gray-100">
          {responses[currentIndex]}
        </div>

        <hr className="my-4" />

        <div className="flex justify-between w-full">
          <div className="flex justify-center gap-2">
            <Button
              variant="outline"
              onClick={() => handleAction("refine")}
              disabled={modalLoading}
            >
              {modalLoading ? "Loading..." : "Refine"}
            </Button>
            <Button
              variant="outline"
              onClick={() => handleAction("shorten")}
              disabled={modalLoading}
            >
              {modalLoading ? "Loading..." : "Shorten"}
            </Button>
            <Button
              variant="outline"
              onClick={() => handleAction("lengthen")}
              disabled={modalLoading}
            >
              {modalLoading ? "Loading..." : "Lengthen"}
            </Button>
          </div>
          <div className="flex justify-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
              disabled={currentIndex === 0}
            >
              <IoIosArrowRoundBack className="text-2xl" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setCurrentIndex((prev) =>
                  Math.min(prev + 1, responses.length - 1)
                )
              }
              disabled={currentIndex === responses.length - 1}
            >
              <IoIosArrowRoundForward className="text-2xl" />
            </Button>
          </div>
        </div>

        <hr className="my-4" />

        <div className="flex items-center w-fit gap-2 bg-[#07838F1A] px-3 py-1 text-primary rounded-full text-sm">
          <CiCircleInfo />
          <span className="underline">Verify responses before use.</span>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

export function TextAreaGroup({
  id,
  label,
  question,
  value,
  setSections,
  socketRef,
  socketReadyRef,
  placeholder
}) {
  const [localValue, setLocalValue] = useState(value || "");
  const [loadingAI, setLoadingAI] = useState(false);
  const [isButtonVisible, setIsButtonVisible] = useState(!!value?.trim());
  const [isSomeoneTyping, setIsSomeoneTyping] = useState(false);
  const [typingUser, setTypingUser] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(cachedUserId);
  const [isOpen, setIsOpen] = useState(false);

  const isTypingRef = useRef(false);
  const isLocalTypingRef = useRef(false);
  const hasAcquiredLockRef = useRef(false);
  const saveDebounceRef = useRef(null);
  const debouncedTyping = useRef(null);
  const listenersAttachedRef = useRef(false);
  const socketRetryTimeoutRef = useRef(null);
  const currentUserIdRef = useRef(cachedUserId);

  useEffect(() => {
    currentUserIdRef.current = currentUserId;
  }, [currentUserId]);

  const logDebug = useCallback(
    (...args) => {
      console.log(
        "[TextAreaGroup]",
        `[${id}]`,
        `(user:${currentUserIdRef.current ?? "unknown"})`,
        ...args
      );
    },
    [id]
  );

  // Create a stable debounce function for stop_typing and releasing lock
  const stopTypingDebounce = useRef(
    debounce(() => {
      if (isTypingRef.current && socketRef?.current?.connected && currentUserId) {
        try {
          logDebug("stopTypingDebounce firing stop_typing");
          socketRef.current.emit("stop_typing", {
            disclosure_id: id,
            user: { id: currentUserId },
          });
          isTypingRef.current = false;
          hasAcquiredLockRef.current = false;
        } catch (error) {
          console.error('[TextAreaGroup] Error in stopTypingDebounce:', error);
        }
      }
    }, 1000) // Changed to 1 second as requested
  ).current;

  // Debounced typing event - stable version without dependencies
  useEffect(() => {
    debouncedTyping.current = (newValue) => {
      logDebug("typing emit attempt", {
        hasLock: hasAcquiredLockRef.current,
        valueLength: newValue?.length ?? 0,
      });
      if (isLocalTypingRef.current && socketRef?.current?.connected && currentUserId) {
        try {
          socketRef.current.emit("typing", {
            disclosure_id: id,
            user: { id: currentUserId },
            disclosure_text: newValue,
          });
          logDebug("typing event emitted");
        } catch (error) {
          console.error('[TextAreaGroup] Error sending typing event:', error);
        }
      }
    };

    return () => {
      // No cleanup needed since we removed debounce
    };
  }, [id, currentUserId, socketRef, logDebug]);

  // Auto-save debounce - saves to backend after 1 second of inactivity
  useEffect(() => {
    saveDebounceRef.current = debounce((textValue) => {
      logDebug("auto-save triggered", { length: textValue?.length ?? 0 });
      Requests.ISSB.updateDisclosure(id, textValue).catch((error) => {
        console.error('[TextAreaGroup] Error auto-saving disclosure:', error);
      });
    }, 1000);

    return () => {
      saveDebounceRef.current?.cancel();
    };
  }, [id]);

  // Updated handleEnhanceAnswer
  const handleEnhanceAnswer = async (
    outputType = "generate",
    inputValue = localValue
  ) => {
    if (!inputValue.trim()) {
      return null;
    }
    setLoadingAI(true);

    try {
      const payload = {
        processor: "issb_report",
        resources: {
          output_type: outputType !== "generate" ? outputType : undefined,
          question: question.requirement_text,
          user_answer: inputValue,
        },
      };

      const data = await Requests.GenAI.generateFindingsText(payload);

      if (data?.ai_response?.enhanced_answer) {
        const enhancedAnswer = data.ai_response.enhanced_answer;

        if (socketRef?.current?.connected && currentUserId) {
          try {
            socketRef.current.emit("typing", {
              disclosure_id: id,
              user: { id: currentUserId },
              disclosure_text: enhancedAnswer,
            });
            logDebug("broadcasted enhanced answer");
          } catch (error) {
            console.error('[handleEnhanceAnswer] Error broadcasting enhanced answer:', error);
          }

          setTimeout(() => {
            try {
              socketRef.current?.emit("stop_typing", {
                disclosure_id: id,
                user: { id: currentUserId },
              });
              logDebug("sent stop_typing after enhanced answer");
              isTypingRef.current = false;
              hasAcquiredLockRef.current = false;
            } catch (stopError) {
              console.error('[handleEnhanceAnswer] Error sending stop_typing after enhance:', stopError);
            }
          }, 500);
        }

        return enhancedAnswer;
      }
      return null;
    } catch (error) {
      console.error("[handleEnhanceAnswer] Error fetching AI response:", error);
      return null;
    } finally {
      setLoadingAI(false);
    }
  };

  // Update the button click to open modal
  const handleAIIconClick = () => {
    setIsOpen(true);
  };

  // Handle textarea focus - Acquire lock immediately
  const handleFocus = () => {
    logDebug("handleFocus", {
      hasLock: hasAcquiredLockRef.current,
      socketConnected: socketRef.current?.connected ?? false,
    });
    isLocalTypingRef.current = true;

    // Acquire lock immediately on focus if not already acquired
    if (!hasAcquiredLockRef.current && currentUserId && socketRef.current?.connected) {
      logDebug("acquiring lock on focus");
      try {
        socketRef.current.emit("typing", {
          disclosure_id: id,
          user: { id: currentUserId },
          disclosure_text: localValue,
        });
        isTypingRef.current = true;
        hasAcquiredLockRef.current = true;
      } catch (error) {
        console.error('[TextAreaGroup] Error acquiring lock:', error);
      }
    }
  };

  // Handle textarea blur - Release lock and save
  const handleBlur = () => {
    // Save to backend immediately on blur
    Requests.ISSB.updateDisclosure(id, localValue).catch((error) => {
      console.error('[TextAreaGroup] Error saving disclosure on blur:', error);
    });

    // Reset typing flags
    isLocalTypingRef.current = false;

    // Release lock immediately on blur
    if (hasAcquiredLockRef.current && currentUserId && socketRef.current?.connected) {
      logDebug("handleBlur releasing lock");
      try {
        socketRef.current.emit("stop_typing", {
          disclosure_id: id,
          user: { id: currentUserId },
        });
        isTypingRef.current = false;
        hasAcquiredLockRef.current = false;
        stopTypingDebounce.cancel(); // Cancel any pending debounce
      } catch (error) {
        console.error('[TextAreaGroup] Error releasing lock:', error);
      }
    }
  };

  // Handle input change
  const handleInputChange = (e) => {
    const newValue = e.target.value;
    logDebug("handleInputChange", {
      newLength: newValue.length,
      hasLock: hasAcquiredLockRef.current,
      socketConnected: socketRef.current?.connected ?? false,
    });
    setLocalValue(newValue);
    setIsButtonVisible(!!newValue.trim());

    // Update sections state in parent
    setSections((prevSections) => {
      return prevSections.map((section) => ({
        ...section,
        topics: section.topics.map((topic) => ({
          ...topic,
          disclosures: topic.disclosures.map((d) =>
            d.id === id
              ? { ...d, disclosure_text: newValue }
              : d
          ),
        })),
      }));
    });

    // Auto-save after 1 second of inactivity
    saveDebounceRef.current?.(newValue);

    // Set typing flag for local user
    isLocalTypingRef.current = true;

    // Ensure lock is acquired if socket is connected
    if (socketRef?.current?.connected && currentUserId) {
      // Acquire lock if we don't have it
      if (!hasAcquiredLockRef.current) {
        logDebug("handleInputChange acquiring lock");
        isTypingRef.current = true;
        hasAcquiredLockRef.current = true;
      }

      logDebug("handleInputChange scheduling typing events");
      debouncedTyping.current?.(newValue);
      stopTypingDebounce(); // Reset the 1-second timer to release lock
    }
  };

  // Set up Socket.IO
  useEffect(() => {
    let isMounted = true;

    const clearRetryTimeout = () => {
      if (socketRetryTimeoutRef.current) {
        clearTimeout(socketRetryTimeoutRef.current);
        socketRetryTimeoutRef.current = null;
      }
    };

    const ensureUserId = () => {
      if (cachedUserId) {
        if (currentUserIdRef.current !== cachedUserId) {
          setCurrentUserId(cachedUserId);
        }
        return cachedUserId;
      }
      const userId = useAuthStore.getState().user?.id;
      if (!userId) {
        logDebug("no user id available yet");
        return null;
      }
      cachedUserId = userId;
      currentUserIdRef.current = userId;
      setCurrentUserId(userId);
      logDebug("cached user id", userId);
      return userId;
    };

    const attachSocketListeners = () => {
      if (!socketRef.current || listenersAttachedRef.current) {
        return;
      }

      logDebug("attaching socket listeners");
      listenersAttachedRef.current = true;

      if (socketReadyRef) {
        socketReadyRef.current = true;
      }

      socketRef.current.on("typing", (data) => {
        logDebug("received typing event", data);

        if (data.disclosure_id === id) {
          if (data.user?.id === currentUserId) {
            logDebug("ignoring own typing event");
            return;
          }

          if (isLocalTypingRef.current) {
            logDebug("ignoring remote typing due to local typing");
            return;
          }

          setTypingUser(data.user);
          setIsSomeoneTyping(true);

          if (data.disclosure_text && data.disclosure_text !== localValue) {
            logDebug("updating text from remote event");
            setLocalValue(data.disclosure_text);
            setSections((prevSections) => {
              return prevSections.map((section) => ({
                ...section,
                topics: section.topics.map((topic) => ({
                  ...topic,
                  disclosures: topic.disclosures.map((d) =>
                    d.id === id
                      ? { ...d, disclosure_text: data.disclosure_text }
                      : d
                  ),
                })),
              }));
            });
          }
        }
      });

      socketRef.current.on("stop_typing", (data) => {
        logDebug("received stop_typing", data);
        if (data.disclosure_id === id && data.user?.id !== currentUserId) {
          setIsSomeoneTyping(false);
          setTypingUser(null);
        }
      });

      socketRef.current.on("error", (error) => {
        console.error('[TextAreaGroup] Socket error:', error);
      });

      socketRef.current.on("connect_error", (error) => {
        console.error('[TextAreaGroup] Socket connection error:', error);
      });

      socketRef.current.on("connect", () => {
        logDebug("socket connect event");
        if (socketReadyRef) {
          socketReadyRef.current = true;
        }
        if (isLocalTypingRef.current && currentUserId) {
          logDebug("restoring lock after reconnect");
          hasAcquiredLockRef.current = true;
          try {
            socketRef.current.emit("typing", {
              disclosure_id: id,
              user: { id: currentUserId },
              disclosure_text: localValue,
            });
            isTypingRef.current = true;
          } catch (error) {
            console.error('[TextAreaGroup] Error restoring lock:', error);
          }
        }
      });
    };

    const waitForSocket = () => {
      if (!isMounted) {
        return;
      }

      const userId = ensureUserId();
      if (!userId) {
        socketRetryTimeoutRef.current = setTimeout(waitForSocket, 500);
        return;
      }

      if (!socketRef.current) {
        logDebug("socket ref missing, retrying");
        socketRetryTimeoutRef.current = setTimeout(waitForSocket, 500);
        return;
      }

      if (!socketRef.current.connected) {
        logDebug("socket not connected yet, retrying");
        socketRetryTimeoutRef.current = setTimeout(waitForSocket, 500);
        return;
      }

      logDebug("socket ready, setting up listeners");
      clearRetryTimeout();
      attachSocketListeners();
    };

    waitForSocket();

    return () => {
      isMounted = false;
      clearRetryTimeout();

      stopTypingDebounce.cancel();
      saveDebounceRef.current?.cancel();

      if (hasAcquiredLockRef.current && socketRef.current?.connected && currentUserId) {
        logDebug("cleanup releasing lock");
        socketRef.current.emit("stop_typing", {
          disclosure_id: id,
          user: { id: currentUserId },
        });
      }

      if (socketRef.current && listenersAttachedRef.current) {
        logDebug("cleanup removing socket listeners");
        socketRef.current.off("typing");
        socketRef.current.off("stop_typing");
        socketRef.current.off("error");
        socketRef.current.off("connect_error");
        socketRef.current.off("connect");
        listenersAttachedRef.current = false;
      }
    };
  }, [id, socketRef, logDebug]);

  // Update local value when prop value changes (only if different from user input)
  useEffect(() => {
    // Only update if the value is different and we're not currently typing
    if (!isLocalTypingRef.current && value !== localValue) {
      setLocalValue(value || "");
      setIsButtonVisible(!!value?.trim());
    }
  }, [value]);

  const updateSections = useCallback((newValue) => {
    setSections((prevSections) => {
      return prevSections.map((section) => ({
        ...section,
        topics: section.topics.map((topic) => ({
          ...topic,
          disclosures: topic.disclosures.map((d) =>
            d.id === id
              ? { ...d, disclosure_text: newValue }
              : d
          ),
        })),
      }));
    });
  }, [id, setSections]);

  // Disable textarea only when AI actions are running
  const isDisabled = loadingAI;

  return (
    <div className="flex flex-col gap-2 relative">
      <label htmlFor={id} className="font-medium dark:text-white">
        {label}
      </label>
      <div className="relative">
        <textarea
          id={id}
          rows={4}
          className="w-full border border-gray-300 dark:border-accent rounded-md p-2 pr-10 dark:text-white"
          placeholder={placeholder || "Enter text or N/A if not applicable to you ..."}
          value={localValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={isDisabled}
        />
        {isButtonVisible && (
          <button
            onClick={handleAIIconClick}
            disabled={loadingAI}
            className="absolute right-2 top-2"
          >
            {loadingAI ? (
              <h1>loading</h1>
            ) : (
              <AIIcon className="cursor-pointer" />
            )}
          </button>
        )}
        {isSomeoneTyping && typingUser?.id !== currentUserId && (
          <span className="absolute top-[-20px] right-2 text-primary text-sm">
            {typingUser?.name} is typing...
          </span>
        )}
      </div>
      <AIModal
        open={isOpen}
        onOpenChange={setIsOpen}
        localValue={localValue}
        setLocalValue={setLocalValue}
        handleEnhanceAnswer={handleEnhanceAnswer}
        updateSections={updateSections}
      />
    </div>
  );
}
