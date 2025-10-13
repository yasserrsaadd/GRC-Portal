import axios from "axios";
import type React from "react";
import { useEffect, useMemo, useState } from "react";
import { TbXboxXFilled } from "react-icons/tb";
import { MultiSelect } from "@/components/Multiselect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { 
  CompanyUsersResponse, 
  DocVaultUploadResponse,
  EvidenceApiResponse,EvidenceProps, 
  FileUploadData,
  UserOption} from "@/lib/types";
import type { CompanyUser } from '@/lib/types/esg.types';
import { DeleteIcon, FileSavedIcon, UploadFileIcon } from "@/public/assets/icons";
import { useAlertActions } from '@/context/alert-context';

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
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;
const DOCVAULT = process.env.NEXT_PUBLIC_DOCVAULT_URL;
const AUTH_API = process.env.NEXT_PUBLIC_AUTH_URL;

const Evidence = ({ topicId, evidences: initialEvidences }: EvidenceProps) => {
  const [inputName, setInputName] = useState<string>("");
  const [url, setUrl] = useState<string>("");
  const [files, setFiles] = useState<FileUploadData[]>([]);
  const [companyUsers, setCompanyUsers] = useState<CompanyUser[]>([]);
  const [selectedCollaborators, setSelectedCollaborators] = useState<string[]>([]);
  const [evidences, setEvidences] = useState(initialEvidences || []);
  const { addAlert } = useAlertActions();

  const docVaultBaseUrl = DOCVAULT;
  const baseUrl = ISSB_API_URL;

  // Handle file upload to DocVault
  const handleFileUpload = async (file: File, tempId: string, currentFiles: FileUploadData[]): Promise<void> => {
    const fileIndex = currentFiles.findIndex((f) => f.tempId === tempId);
    if (fileIndex === -1) {
      console.error(
        "File not found in state:",
        file.name,
        tempId,
        "Current files:",
        currentFiles
      );
      return;
    }

    setFiles((prevFiles) => {
      const updatedFiles = [...prevFiles];
      updatedFiles[fileIndex] = { ...updatedFiles[fileIndex], loading: true };
      return updatedFiles;
    });
    console.log("Starting upload for:", file.name);

    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      setFiles((prevFiles) => {
        const updatedFiles = [...prevFiles];
        updatedFiles[fileIndex] = {
          ...updatedFiles[fileIndex],
          loading: false,
        };
        return updatedFiles;
      });
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post<DocVaultUploadResponse>(
        `${docVaultBaseUrl}/files/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
            "Name": file.name,
          },
        }
      );
      const { data } = response.data;
      console.log("Upload Response for", file.name, ":", response.data);

      setFiles((prevFiles) => {
        const updatedFiles = [...prevFiles];
        updatedFiles[fileIndex] = {
          name: data.name,
          id: data.id,
          mimetype: data.mimetype,
          size: data.size,
          created_at: data.created_at,
          updated_at: data.updated_at,
          loading: false,
          success: true,
          tempId: tempId,
        };
        console.log("Upload complete, state:", updatedFiles);
        return updatedFiles;
      });
    } catch (error) {
      console.error(
        "Upload failed for",
        file.name,
        ":",
        error
      );
      setFiles((prevFiles) => {
        const updatedFiles = [...prevFiles];
        updatedFiles[fileIndex] = {
          ...updatedFiles[fileIndex],
          loading: false,
          success: false,
        };
        return updatedFiles;
      });
      addAlert({ type: 'error', title: 'Upload Error', description: `Upload failed for ${file.name}: ${getErrorMessage(error)}`, duration: 5000 });
    }
  };

  // Handle file delete from DocVault
  const handleDelete = async (tempId: string): Promise<void> => {
    const fileIndex = files.findIndex((f) => f.tempId === tempId);
    if (fileIndex === -1) {
      console.error(
        "File not found in state:",
        tempId,
        "Current files:",
        files
      );
      addAlert({ type: 'error', title: 'File Error', description: 'File not found', duration: 3000 });
      return;
    }

    const file = files[fileIndex];
    if (!file.id) {
      console.error("File has not been uploaded yet:", file.name);
      addAlert({ type: 'error', title: 'File Error', description: 'Cannot delete file: Not uploaded', duration: 3000 });
      return;
    }

    setFiles((prevFiles) => {
      const updatedFiles = [...prevFiles];
      updatedFiles[fileIndex] = { ...updatedFiles[fileIndex], loading: true };
      return updatedFiles;
    });
    console.log("Starting deletion for:", file.name);

    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      setFiles((prevFiles) => {
        const updatedFiles = [...prevFiles];
        updatedFiles[fileIndex] = {
          ...updatedFiles[fileIndex],
          loading: false,
        };
        return updatedFiles;
      });
      return;
    }

    try {
      await axios.delete(`${docVaultBaseUrl}/files/${file.id}`, {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      });

      // Remove the file from state
      setFiles((prevFiles) => {
        const updatedFiles = prevFiles.filter((f) => f.tempId !== tempId);
        console.log("File removed from state:", updatedFiles);
        return updatedFiles;
      });
    } catch (error) {
      console.error(
        "Deletion failed for",
        file.name,
        ":",
        error
      );
      setFiles((prevFiles) => {
        const updatedFiles = [...prevFiles];
        updatedFiles[fileIndex] = {
          ...updatedFiles[fileIndex],
          loading: false,
        };
        return updatedFiles;
      });
      addAlert({ type: 'error', title: 'Deletion Error', description: `Failed to delete ${file.name}: ${getErrorMessage(error)}`, duration: 5000 });
    }
  };

  // Handle evidence deletion
  const handleEvidenceDelete = async (evidenceId: string): Promise<void> => {
    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      return;
    }

    try {
      await axios.delete(
        `${baseUrl}/api/v1/topics/${topicId}/evidences/${evidenceId}`,
        {
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        }
      );

      // Remove the evidence from state
      setEvidences((prevEvidences) =>
        prevEvidences.filter((evidence) => evidence.id !== evidenceId)
      );
    } catch (error) {
      console.error(
        "Evidence deletion failed for ID:",
        evidenceId,
        ":",
        error
      );
      addAlert({ type: 'error', title: 'Deletion Error', description: `Failed to delete evidence: ${getErrorMessage(error)}`, duration: 5000 });
    }
  };

  // Send evidence to backend
  const sendEvidenceToBackend = async (evidenceName: string, evidenceUrl: string) => {
    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      return null;
    }

    try {
      const response = await axios.post<EvidenceApiResponse>(
        `${baseUrl}/api/v1/topics/${topicId}/evidences`,
        {
          evidence_name: evidenceName,
          evidence_url: evidenceUrl,
          tagged_user_ids: selectedCollaborators.map(Number),
        },
        {
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Evidence sent to backend:", response.data);
      return response.data.topic.evidences; // Return the updated evidences
    } catch (error) {
      console.error(
        "Failed to send evidence to backend:",
        error
      );
      addAlert({ type: 'error', title: 'Submission Error', description: `Failed to register evidence: ${getErrorMessage(error)}`, duration: 5000 });
      return null;
    }
  };

  // Handle manual evidence submission
  const handleSubmit = async (): Promise<void> => {
    if (!inputName.trim() && files.length === 0) {
      addAlert({ type: 'error', title: 'Submission Error', description: "Evidence name is required or at least one file must be uploaded", duration: 5000 });
      return;
    }

    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      return;
    }

    try {
      // Submit manual evidence if inputName and url are provided
      if (inputName.trim() && url.trim()) {
        const updatedEvidences = await sendEvidenceToBackend(inputName, url);
        if (updatedEvidences) {
          setEvidences(updatedEvidences);
          setInputName("");
          setUrl("");
          setSelectedCollaborators([]);
        }
      }

      // Submit each uploaded file to backend and remove it from the list
      const updatedFiles = [...files];
      for (let i = updatedFiles.length - 1; i >= 0; i--) {
        if (updatedFiles[i].id) {
          // Only process files that have been successfully uploaded to DocVault
          const evidenceUrl = `https://docvault.azurewebsites.net/api/v1/files/${updatedFiles[i].id}/download`;
          const updatedEvidences = await sendEvidenceToBackend(
            updatedFiles[i].name,
            evidenceUrl
          );
          if (updatedEvidences) {
            setEvidences(updatedEvidences);
            updatedFiles.splice(i, 1); // Remove the file from the list after successful submission
          }
        }
      }
      setFiles(updatedFiles); // Update the state with the filtered list
    } catch (error) {
      console.error("Submit failed:", error);
      addAlert({ type: 'error', title: 'Submission Error', description: `Failed to submit evidence: ${getErrorMessage(error)}`, duration: 5000 });
    }
  };

  // Handle file input change event
  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const selectedFiles = Array.from(event.target.files || []);
    if (selectedFiles.length === 0) return;

    const newFiles: FileUploadData[] = selectedFiles.map((file, index) => ({
      name: file.name,
      file: file,
      loading: true,
      success: false,
      tempId: `${file.name}-${Date.now()}-${index}`,
    }));

    setFiles((prevFiles) => {
      const updatedFiles = [...prevFiles, ...newFiles];
      newFiles.forEach((newFile) => {
        if (newFile.file) {
          handleFileUpload(newFile.file, newFile.tempId, updatedFiles);
        }
      });
      return updatedFiles;
    });

    // Reset the input value so the same file can be selected again
    event.target.value = '';
  };

  // Fetch company users
  const fetchCompanyUsers = async (): Promise<void> => {
    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      return;
    }

    try {
      const response = await axios.get<CompanyUsersResponse>(`${AUTH_API}/organizations/current/users?limit=1000`,
        {
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );

      setCompanyUsers(response.data.users);
    } catch (error) {
      console.error("Error fetching company users:", error);
      addAlert({ type: 'error', title: 'Fetch Error', description: 'Failed to fetch company users', duration: 3000 });
    }
  };

  // Fetch company users on component mount
  useEffect(() => {
    fetchCompanyUsers();
  }, []);

  // Update evidences when initialEvidences prop changes
  useEffect(() => {
    setEvidences(initialEvidences || []);
  }, [initialEvidences]);

  // Prepare options for MultiSelect
  const userOptions = useMemo((): UserOption[] => {
    return companyUsers.map((user) => ({
      value: user.id.toString(),
      label: user.name,
    }));
  }, [companyUsers]);

  return (
    <div className="mt-4">
      <h2 className="font-medium mb-2">Upload Evidence</h2>
      <div className="bg-[#F8F8F8] dark:bg-[#2d2d2d] w-full border rounded p-4">
        <div className="flex justify-between flex-col">
          <div className="flex max-md:flex-col gap-4 justify-between items-center pb-4  ">
            <div className="flex flex-col gap-4 w-full md:w-[48%]">
              <Label htmlFor="evidence-name">Evidence name</Label>
              <Input
                id="evidence-name"
                placeholder="Enter Evidence name"
                value={inputName}
                onChange={(event) => setInputName(event.currentTarget.value)}
                className="w-full"
              />
              <Label htmlFor="evidence-url">Evidence URL</Label>
              <Input
                id="evidence-url"
                placeholder="https://example.com"
                value={url}
                onChange={(event) => setUrl(event.currentTarget.value)}
                className="w-full"
              />
              <Label htmlFor="evidence-collaborators">Collaborators</Label>
              <MultiSelect
                data={userOptions}
                placeholder="Select Colleague"
                value={selectedCollaborators}
                onChange={setSelectedCollaborators}
              />
            </div>
            <div className="md:w-[48%] w-full h-full">
              <Label htmlFor="file-upload" className="pb-4">Browse evidence</Label>
              <div className="border-2 border-[#E8E7EA] dark:border-[#4B5563] rounded-lg p-6 cursor-pointer bg-white dark:bg-[#1f1f1f]">
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  onChange={handleFileInputChange}
                  className="hidden"
                />
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center h-[140px] cursor-pointer"
                >
                  <UploadFileIcon />
                  <div className="text-center mt-4">
                    <p className="text-[#9C9C9C] underline">
                      Click to upload
                    </p>
                  </div>
                </label>
              </div>
              {files.length > 0 && (
                <div className="mt-4">
                  <ul className="text-left text-sm text-[#272727]">
                    {files.map((file) => (
                      <li
                        key={file.id || file.tempId}
                        className="flex items-center justify-between bg-[#FFFFFF] dark:bg-[#1f1f1f] border border-[#D5D5D8] dark:border-[#4B5563] p-4 mt-2 rounded-lg gap-2"
                      >
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-2">
                            {file.loading && (
                              <div className="w-4 h-4 border-2 border-[#3B82F6] border-t-transparent rounded-full animate-spin"></div>
                            )}
                            {file.success && !file.loading && <FileSavedIcon />}
                            {!file.success && !file.loading && (
                              <TbXboxXFilled size={16} color="red" />
                            )}
                            <span className="text-ellipsis inline-block text-[#525252] dark:text-[#E5E7EB] overflow-hidden h-5">
                              <span className="font-bold">File Name: </span>
                              {file.name}
                            </span>
                          </div>
                          {file.success && (
                            <span className="text-[#7F7F7F]">
                              The file has been uploaded successfully.
                            </span>
                          )}
                        </div>
                        <div
                          className="cursor-pointer"
                          onClick={() => handleDelete(file.tempId)}
                        >
                          <DeleteIcon />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="w-full">
            <Button
              onClick={handleSubmit}
              disabled={
                files.length === 0 &&
                (url.trim() === "" || inputName.trim() === "")
              }
              className={`bg-[${files.length > 0 ||
                (url.trim() !== "" && inputName.trim() !== "")
                ? "#07838F"
                : "#A2A9AE"
                }] w-full border`}
            >
              Submit Evidence
            </Button>
          </div>
          {evidences.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-medium">Submitted Evidences</h3>
              <ul className="text-left text-sm text-[#272727]">
                {evidences.map((evidence) => (
                  <li
                    key={evidence.id}
                    className="flex items-center justify-between bg-[#FFFFFF] dark:bg-[#1f1f1f] border border-[#D5D5D8] dark:border-[#4B5563] p-4 mt-2 rounded-lg gap-2"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <FileSavedIcon />
                        <span className="text-ellipsis inline-block text-[#525252] overflow-hidden h-5">
                          <span className="font-bold">File Name:</span>{" "}
                          {evidence.name}
                        </span>
                      </div>
                      <span className="text-[#7F7F7F]">
                        <span className="font-bold">URL:</span>{" "}
                        <a
                          href={evidence.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {evidence.url}
                        </a>
                        {evidence.tagged_users && evidence.tagged_users.length > 0 && (
                          <>
                            <br />
                            Collaborators:{" "}
                            {evidence.tagged_users
                              .map((user) => user.name)
                              .join(", ")}
                          </>
                        )}
                      </span>
                    </div>
                    <div
                      className="cursor-pointer"
                      onClick={() => handleEvidenceDelete(evidence.id)}
                    >
                      <DeleteIcon color="#B1A9AE" />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Evidence;
