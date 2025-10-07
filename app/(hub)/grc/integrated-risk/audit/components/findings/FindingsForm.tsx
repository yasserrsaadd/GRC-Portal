"use client";
import { useState, useCallback, useMemo, memo, useEffect } from "react";
import { Input } from "@/components/ui/input";
import FormField from "../evaluation/FormField";
import { Button } from "@/components/ui/button";
import ReusableDialog from "../common/ReusableDialog";
import RcaForm from "./RcaForm";
import WPForm from "./WPForm";
import Requests from "@/lib/api";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAlert } from "@/context/alert-context";
import { FiSave, FiXCircle } from "react-icons/fi";
import useToggleStore from "@/store/sharedStore";
import GapIdentifiedAI from "./GapIdentifiedAI";
import { AIIcon } from "@/public/assets/launchPadIcons";
import RecommendationAI from "./RecommendationAI";


interface Owner {
  id?: number | string;
  name: string;
}


 function FindingsForm() {
  const { addAlert} = useAlert();
  const {toggle} = useToggleStore();

  const [gapIdentifiedAiModal, setGapIdentifiedAiModal] = useState(false);
  const [recommendationsAiModal, setRecommendationsAiModal] = useState(false);


  const [form, setForm] = useState({
    title: '',
    // id: "Auto",
    controlDescription: "",
    description: "",
    evaluation_id: "",
    gapIdentified: "",
    riskLevel: "",
    recommendations: "",
    recommendationPlan: "",
    owner: 0,
    evidence: null,
    status: "",
    dueDate: "",
    rcas: [],
  });

  const handleChange = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const [relatedStrategies, setRelatedStrategies] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleClear = useCallback(() => {
    setForm({
      title: '',
      controlDescription: "c description",
      description: "",
      evaluation_id: "",
      gapIdentified: "",
      riskLevel: "",
      recommendations: "",
      recommendationPlan: "",
      owner: 0,
      evidence: null,
      status: "",
      dueDate: "",
      rcas: [],
    });
  }, []);
  const [users, setUsers] = useState([]);
  const getUsers = async () => {
    try {
      const res = await Requests.Audit.getUsers();
      setUsers(res);
    } catch (er) {
      // alert("An error occurred. Please try again.");
      addAlert({
        title: "An error occurred. Please try again." + er,
        type: "error",
        duration: 5000,
      })
    } finally {
    }
  };
  const handleSave = useCallback(() => {

    // Validate required fields: title, description, evaluation_id, owner
    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.evaluation_id ||
      !form.owner
    ) {
      addAlert({
        title: "Please fill in all required fields: Title, Description, Related Mitigation Strategy/Control, and Owner.",
        type: "error",
        duration: 5000,
      });
      return;
    }

    (async () => {
      setLoading(true);
      try {
        const res = await Requests.Audit.createFinding(form);

        if(res == null){
          addAlert({
            title: "An error occurred while creating the finding.",
            type: "error",
            duration: 5000,
          });
          return 
        }
        
        toggle();
        addAlert({
          title: "Finding created successfully!",
          type: "success",
          duration: 5000,
        });
        // Optionally clear the form or do something else here
      } catch (error) {
        console.error("Error creating finding:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, [form]);

  const priorityOptions = useMemo(
    () => [
      { value: "High", label: "High" },
      { value: "Medium", label: "Medium" },
      { value: "Low", label: "Low" },
    ],
    []
  );

  const statusOptions = useMemo(
    () => [
      { value: "Open", label: "Open" },
      { value: "InProgress", label: "In Progress" },
      { value: "Closed", label: "Closed" },
    ],
    []
  );

  // Async function to get related strategies
  const getRelatedStrategies = async () => {
    setLoading(true);
    try {
      const res = await Requests.Audit.getRelatedStrategiesData();
      
      setRelatedStrategies(res.evaluations);
    } catch (error) {
      console.error("Failed to fetch related strategies:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproach = (rcaArray: any) => {
    setForm((prev) => ({ ...prev, rcas: rcaArray }));
  };

  // Fetch related strategies when component mounts
  useEffect(() => {
    getRelatedStrategies();
    getUsers();
  }, []);

  return (
    <div className="p-4 border border-strong rounded-md shadow-sm flex flex-col gap-y-4">
      <h2 className="text-lg font-semibold mb-4">Findings</h2>
      {/* Row 1: Finding ID + Related Mitigation */}
      <div className="grid grid-cols-3 gap-4">
        <FormField label="Finding ID">
          <Input disabled value={'auto'} className="border-strong"/>
        </FormField>


        <FormField label="Title">
          <Input 
           onChange={(e) => handleChange("title", e.target.value)} 
                     value={form.title} className="border-strong"/>
        </FormField>

        <div>
          <label className="text-sm font-medium">Related Mitigation Strategy/Control</label>
          <Select onValueChange={(val) => handleChange("evaluation_id", val)}>
            <SelectTrigger className="bg-section border-strong w-full">
              <SelectValue placeholder="Choose strategy" />
            </SelectTrigger>
            <SelectContent className="bg-page border-strong">
              {relatedStrategies && relatedStrategies?.map((strategy: any) => (
                <SelectItem className="bg-page" key={strategy.id} value={strategy.id}>
                  {strategy.code}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Row 2: Finding Description */}
      {/* <EvaluationTextArea /> */}
      <FormField label="Evaluation">
        <Textarea
          placeholder="Enter Text"
          className="resize-none border-strong"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
      </FormField>
      {/* Row 3: Gap Identified + Priority */}
      {
        gapIdentifiedAiModal && <GapIdentifiedAI close={()=> setGapIdentifiedAiModal(false)} aiPrompt={form.gapIdentified} handleChange={(f,v)=> handleChange(f, v)} />
      }
      <div className="grid grid-cols-2 gap-4">
        {/* Gap Identified */}
        <div className="relative w-full flex flex-col ">
          <label className="text-sm font-medium mb-1 block">
            Gap Identified
          </label>
          <textarea
            value={form.gapIdentified}
            onChange={(e) => handleChange("gapIdentified", e.target.value)}
            placeholder="Summarise the control deficiency..."
            className="border border-strong rounded-md p-2 text-sm resize-none h-24"
          />
          <button
              title="Ai Suggestion"
              onClick={() => setGapIdentifiedAiModal(true)}
              className={`absolute right-2 top-8 z-40 group cursor-pointer`}
            >
              <AIIcon  />
            </button>
        </div>

        {/* Priority + Buttons */}
        <div className="flex flex-col gap-2">
          <div>
            <label className="text-sm font-medium">Priority</label>
            <Select onValueChange={(val) => handleChange("priority", val)}>
              <SelectTrigger className="bg-section border-strong w-full">
                <SelectValue placeholder="Select Priority" />
              </SelectTrigger>
              <SelectContent className="bg-page border-strong">
                {priorityOptions.map((option) => (
                  <SelectItem className="bg-page" key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Buttons under Priority */}
          <div className="flex gap-2">
            <ReusableDialog
              title="RCA - FIND-2025-001"
              trigger={
                <Button
                  variant="default"
                  className="px-3 py-1 rounded-md transition bg-accent cursor-pointer text-white"
                >
                  RCA
                </Button>
              }
            >
              <RcaForm  handleChangeApproach={handleApproach}/>
            </ReusableDialog>

            {/* <ReusableDialog
              title="Working Paper"
              trigger={
                <Button
                  variant="default"
                  className="px-3 py-1 rounded-md transition"
                >
                  +WP
                </Button>
              }
            >
              <WPForm />
            </ReusableDialog> */}
          </div>
        </div>
      </div>

      {/* Row 4: Status + Owner + Target Completion Date */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-medium">Status</label>
          <Select onValueChange={(val) => handleChange("status", val)}>
            <SelectTrigger className="bg-section border-strong w-full">
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
            <SelectContent className="bg-page border-strong">
              {statusOptions.map((option) => (
                <SelectItem className="bg-page" key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
                  <label className="text-sm font-medium">
                    Owner
                  </label>
                  <Select
                    // value={ownerName || ''}
                    onValueChange={(val) => handleChange("owner", val)}
                  >
                    <SelectTrigger className="w-full bg-section border-strong">
                      <SelectValue placeholder="Select Owner..." />
                    </SelectTrigger>
                    <SelectContent className="bg-page border-strong">
                      {users && users.map((value: Owner) => (
                        <SelectItem className="bg-page" key={value.id} value={value.name}>
                          {value.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

        <FormField label="Target Completion Date">
          <Input
            type="date"
            value={form.dueDate}
            onChange={(e) => handleChange("dueDate", e.target.value)}
            className="border border-strong"
          />
        </FormField>
      </div>

      {/* Row 5: Internal Audit Recommendations */}
      {
        recommendationsAiModal && <RecommendationAI close={()=> setRecommendationsAiModal(false)} aiPrompt={form.recommendations} handleChange={(f,v)=> handleChange(f, v)} />
      }
      <div className="relative w-full flex flex-col">
        <label className="text-sm font-medium mb-1 block">
          Internal Audit Recommendations
        </label>
        <textarea
          value={form.recommendations}
          onChange={(e) => handleChange("recommendations", e.target.value)}
          placeholder={`1. WHAT: ...`}
          className="border border-strong rounded-md p-2 text-sm resize-none h-24"
        />
        <button
              title="Ai Suggestion"
              onClick={() => setRecommendationsAiModal(true)}
              className={`absolute right-2 top-8 z-40 group cursor-pointer`}
            >
              <AIIcon  />
            </button>
      </div>

      {/* Row 6: Management Action Plan & Response */}
      <FormField label="Management Action Plan & Response">
        <textarea
          value={form.recommendationPlan}
          onChange={(e) => handleChange("recommendationPlan", e.target.value)}
          placeholder={`For each recommendation provide: ...`}
          className="border border-strong rounded-md p-2 text-sm resize-none h-24"
        />
      </FormField>

      {/* Row 8: Actions */}
      {/* <FormActions /> */}
      <div className="flex justify-between mt-4">
      <Button
        type="button"
        variant="secondary"
        className="border-warning border text-warning cursor-pointer"
        onClick={handleClear}
      >
        <FiXCircle className="mr-2 size-4" /> Clear
      </Button>
      <Button
      onClick={handleSave}
        type="submit"
        disabled={loading}
        className="bg-accent text-white cursor-pointer"
      >
        <FiSave className="mr-2 size-4" />{" "}
        {loading ? "Saving..." : "Save"}
      </Button>
    </div>
    </div>
  );
}


export default memo(FindingsForm);