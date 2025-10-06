import { useState, useMemo, useEffect } from "react";
import { format, parseISO } from "date-fns";
import { CalendarIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { MultiSelect } from "@/components/Multiselect";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import axios from "axios";

const ISSB_API_URL = process.env.NEXT_PUBLIC_ISSB_URL;
const S1_API_URL = process.env.NEXT_PUBLIC_S1_URL;
const AUTH_API = process.env.NEXT_PUBLIC_AUTH_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

const Details = ({
  topicId,
  topicReviewers,
  detailsData,
  double_materiality_uid,
  topicDueDate,
  xbrl_tags,
}) => {
  const [opened, setOpened] = useState(false);
  const [companyUsers, setCompanyUsers] = useState([]);
  const [date, setDate] = useState(
    topicDueDate ? parseISO(topicDueDate) : null
  );
  const [selectedUID, setSelectedUID] = useState(
    detailsData?.["Double Materiality Assessment"]?.scope?.double?.topics[0]
      ?.uid || ""
  );
  const [selectedOwners, setSelectedOwners] = useState([]);
  const [selectedReviewers, setSelectedReviewers] = useState([]);

  // Prepare dropdown data for UIDs
  const uidOptions = useMemo(() => {
    return (
      detailsData?.["Double Materiality Assessment"]?.scope?.double?.topics.map(
        (topic) => ({
          value: topic.uid,
          label: topic.uid,
        })
      ) || []
    );
  }, [detailsData]);

  // Memoize selectedTopic to stabilize useEffect dependencies
  const selectedTopic = useMemo(() => {
    console.log(detailsData);
    return (
      detailsData?.[
        "Double Materiality Assessment"
      ]?.scope?.double?.topics.find((topic) => topic.uid === selectedUID) || {}
    );
  }, [detailsData, selectedUID]);

  // Map Priority to Materiality Rating
  const materialityRating = useMemo(() => {
    return detailsData?.["Priority levels"]?.[selectedTopic.Priority] || "N/A";
  }, [detailsData, selectedTopic.Priority]);

  // Fetch company users
  const fetchCompanyUsers = async () => {
    if (!AUTH_TOKEN) {
      alert("Authorization token is missing");
      return;
    }

    try {
      const response = await axios.get(`${AUTH_API}/organizations/current/users?limit=1000`, {
        headers: {
          'Authorization': `Bearer ${AUTH_TOKEN}`
        }
      });
      setCompanyUsers(response.data.users);
    } catch (error) {
      console.error("Error fetching company users:", error);
      alert("Failed to fetch company users");
    }
  };

  // Add reviewer to topic
  const addReviewer = async (userId, userName) => {
    try {
      const response = await axios.post(
        `${ISSB_API_URL}/api/v1/topics/${topicId}/reviewers`,
        { user_id: parseInt(userId) },
        {
          headers: {
            'Authorization': `Bearer ${AUTH_TOKEN}`
          }
        }
      );

      if (response.status !== 200) {
        throw new Error(`Failed to add reviewer: ${response.statusText}`);
      }

      setSelectedReviewers((prev) => [
        ...prev,
        { value: userId.toString(), label: userName },
      ]);
      return true;
    } catch (error) {
      console.error("Error adding reviewer:", error);
      alert(`Failed to add reviewer: ${error.message}`);
      return false;
    }
  };

  // Remove reviewer from topic
  const removeReviewer = async (userId) => {
    try {
      const response = await axios.delete(
        `${ISSB_API_URL}/api/v1/topics/${topicId}/reviewers/${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${AUTH_TOKEN}`
          }
        }
      );

      if (response.status !== 204) {
        throw new Error(`Failed to remove reviewer: ${response.statusText}`);
      }

      setSelectedReviewers((prev) =>
        prev.filter((reviewer) => reviewer.value !== userId.toString())
      );
      return true;
    } catch (error) {
      console.error("Error removing reviewer:", error);
      alert(`Failed to remove reviewer: ${error.message}`);
      return false;
    }
  };

  // Update due date via API
  const updateDueDate = async (newDate) => {
    try {
      const formattedDate = format(newDate, "yyyy-MM-dd");
      const response = await axios.patch(`${ISSB_API_URL}/api/v1/topics/${topicId}`, { due_date: formattedDate }, {
        headers: {
          'Authorization': `Bearer ${AUTH_TOKEN}`
        }
      });

      if (response.status !== 200) {
        throw new Error(`Failed to update due date: ${response.statusText}`);
      }

      return true;
    } catch (error) {
      console.error("Error updating due date:", error);
      alert(`Failed to update due date: ${error.message}`);
      return false;
    }
  };

  // Update double_materiality_uid via API
  const updateDoubleMaterialityUID = async (newUID) => {
    if (!AUTH_TOKEN) {
      alert("Authorization token is missing");
      return false;
    }

    try {
      const response = await axios.patch(`${ISSB_API_URL}/api/v1/topics/${topicId}`, { double_materiality_uid: newUID }, {
        headers: {
          'Authorization': `Bearer ${AUTH_TOKEN}`
        }
      });

      if (response.status !== 200) {
        throw new Error(`Failed to update UID: ${response.statusText}`);
      }

      return true;
    } catch (error) {
      console.error("Error updating UID:", error);
      alert(`Failed to update UID: ${error.message}`);
      return false;
    }
  };

  // Update owners via API
  const updateOwners = async (updatedTopics) => {
    try {
      await axios.post(
        `${S1_API_URL}/post_additional_scope`,
        { topics: updatedTopics },
        {
          headers: {
            "Content-Type": "application/json",
            'Authorization': `Bearer ${AUTH_TOKEN}`,
            assessmentName: "Double Materiality",
            toolName: "Double Materiality Assessment",
            scopeName: "double",
          },
        }
      );

      return true;
    } catch (error) {
      console.error("Error updating owners:", error);
      alert(`Failed to update owners: ${error.message}`);
      return false;
    }
  };

  // Handle Owner MultiSelect changes
  const handleOwnerChange = async (newValues) => {
    const allTopics = detailsData?.["Double Materiality Assessment"]?.scope?.double?.topics || [];
    const updatedTopics = allTopics.map((topic) => {
      if (topic.uid === selectedUID) {
        const currentOwners = topic.owner || [];
        const newOwners = newValues.map((value) => {
          const existingOwner = currentOwners.filter(owner => owner !== null).find((owner) => owner.id.toString() === value);
          if (existingOwner) {
            return existingOwner;
          } else {
            const user = companyUsers.find((u) => u.id.toString() === value);
            return user ? { ...user } : null;
          }
        }).filter(owner => owner !== null);
        return { ...topic, owner: newOwners };
      }
      return topic;
    });

    const success = await updateOwners(updatedTopics);
    if (success) {
      const newSelectedOwners = newValues.map((value) => {
        const user = companyUsers.find((u) => u.id.toString() === value);
        return { value, label: user ? user.name : value };
      });
      setSelectedOwners(newSelectedOwners);
    } else {
      alert("Failed to update owners");
    }
  };

  // Handle UID change
  const handleUIDChange = async (newUID) => {
    if (!newUID) return;
    const previousUID = selectedUID;
    setSelectedUID(newUID);
    try {
      const success = await updateDoubleMaterialityUID(newUID);
      if (!success) {
        setSelectedUID(previousUID);
        alert("Failed to update UID. Reverted to previous UID.");
      }
    } catch (error) {
      setSelectedUID(previousUID);
      console.error("Error updating UID:", error);
      alert("Error updating UID. Reverted to previous UID.");
    }
  };

  useEffect(() => {
    if (selectedTopic.owner && selectedTopic.owner.length > 0) {
      console.log("owner", selectedTopic.owner);
      const initialOwners = selectedTopic.owner.filter(owner => owner !== null).map((owner) => {
        return {
          value: owner.id.toString(),
          label: owner.name,
        }
      });
      setSelectedOwners(initialOwners);
    } else {
      setSelectedOwners([]);
    }

    // Initialize reviewers from selectedTopic.reviewers or topicReviewers
    const reviewers = selectedTopic.reviewers || topicReviewers || [];
    if (reviewers.length > 0) {
      const initialReviewers = reviewers.map((reviewer) => ({
        value: reviewer.id.toString(),
        label: reviewer.name,
      }));
      setSelectedReviewers(initialReviewers);
    } else {
      setSelectedReviewers([]);
    }

    // Initialize due date from topicDueDate
    setDate(topicDueDate ? parseISO(topicDueDate) : null);
  }, [detailsData, selectedUID, topicReviewers, topicDueDate, selectedTopic]);

  // Fetch company users on component mount
  useEffect(() => {
    fetchCompanyUsers();
  }, []);

  // Prepare options for MultiSelect
  const userOptions = useMemo(() => {
    return companyUsers.map((user) => ({
      value: user.id.toString(),
      label: user.name,
    }));
  }, [companyUsers]);

  // Handle Reviewer MultiSelect changes
  const handleReviewerChange = async (newValues) => {
    const currentReviewerIds = selectedReviewers.map(
      (reviewer) => reviewer.value
    );
    const addedReviewers = newValues.filter(
      (value) => !currentReviewerIds.includes(value)
    );
    const removedReviewers = currentReviewerIds.filter(
      (value) => !newValues.includes(value)
    );

    let allSuccess = true;

    for (const userId of addedReviewers) {
      const user = companyUsers.find((u) => u.id.toString() === userId);
      if (user) {
        const success = await addReviewer(userId, user.name);
        if (!success) allSuccess = false;
      }
    }

    for (const userId of removedReviewers) {
      const user = companyUsers.find((u) => u.id.toString() === userId);
      if (user) {
        const success = await removeReviewer(userId, user.name);
        if (!success) allSuccess = false;
      }
    }

    if (allSuccess) {
      const newReviewers = newValues.map((value) => {
        const user = companyUsers.find((u) => u.id.toString() === value);
        return {
          value,
          label: user ? user.name : value,
        };
      });
      setSelectedReviewers(newReviewers);
    }
  };

  const handleDateChange = async (selectedDate) => {
    if (!selectedDate) return;
    const previousDate = date;
    setDate(selectedDate);
    try {
      const success = await updateDueDate(selectedDate);
      if (!success) {
        setDate(previousDate);
        alert("Failed to update due date. Reverted to previous date.");
      }
    } catch {
      setDate(previousDate);
      alert("Error updating due date. Reverted to previous date.");
    } finally {
      setOpened(false);
    }
  };

  return (
    <div>
      <h2 className="font-medium mb-2">Details</h2>
      <div className="bg-[#F8F8F8] dark:bg-[#282828] w-full border rounded p-4 overflow-x-auto">
        <Table className="min-w-[1300px] w-full border border-border">
          <TableBody>
            <TableRow className="border-b border-border">
              <TableCell className="font-semibold text-left border-r border-border p-3">UID</TableCell>
              <TableCell className="text-left border-r border-border p-3">
                <Select
                  value={double_materiality_uid || selectedUID}
                  onValueChange={handleUIDChange}
                >
                  <SelectTrigger className="w-full border-none bg-transparent p-0">
                    <SelectValue placeholder="Choose a UID" />
                  </SelectTrigger>
                  <SelectContent className="z-[1000] bg-white dark:bg-[#282828]">
                    {uidOptions.map((uid) => (
                      <SelectItem key={uid.value} value={uid.value}>
                        {uid.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

              </TableCell>
              <TableCell className="font-semibold text-left border-r border-border p-3">
                XBRL Tagging
              </TableCell>
              <TableCell className="p-3" style={{ maxWidth: "300px" }}>
                <div className="flex flex-wrap gap-2">
                  {xbrl_tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-200 text-black  dark:text-white text-[10px] px-4 py-1 rounded-full mr-2"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </TableCell>
            </TableRow>
            <TableRow className="border-b border-border">
              <TableCell className="font-semibold text-left border-r border-border p-3">ESG Topic</TableCell>
              <TableCell className="text-left border-r border-border p-3">
                {selectedTopic.name || "N/A"}
              </TableCell>
              <TableCell className="font-semibold text-left border-r border-border p-3">Owner</TableCell>
              <TableCell className="text-left p-3">
                <MultiSelect
                  data={userOptions}
                  value={selectedOwners.map((owner) => owner.value)}
                  onChange={handleOwnerChange}
                  placeholder="Select owners"
                />

              </TableCell>
            </TableRow>
            <TableRow className="border-b border-border">
              <TableCell className="font-semibold text-left border-r border-border p-3">Category</TableCell>
              <TableCell className="text-left border-r border-border p-3">
                {selectedTopic.Category || "N/A"}
              </TableCell>
              <TableCell className="font-semibold text-left border-r border-border p-3">Reviewer</TableCell>
              <TableCell className="text-left p-3">
                <MultiSelect
                  data={userOptions}
                  value={selectedReviewers.map((reviewer) => reviewer.value)}
                  onChange={handleReviewerChange}
                  placeholder="Select reviewers"
                />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-semibold text-left border-r border-border p-3">
                Materiality Rating
              </TableCell>
              <TableCell className="text-left border-r border-border p-3">
                <span className="bg-[#AB020238] text-[#AB0202] px-4 py-1 rounded-full">
                  {materialityRating}
                </span>
              </TableCell>
              <TableCell className="font-semibold text-left border-r border-border p-3">Due Date</TableCell>
              <TableCell className="text-left p-3">
                <div className="flex gap-2 items-center">
                  <Popover open={opened} onOpenChange={setOpened}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-auto justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "dd/MM/yyyy") : "Select a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-white dark:bg-[#282828]" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleDateChange}
                        disabled={(date) => date < new Date()}

                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Details;