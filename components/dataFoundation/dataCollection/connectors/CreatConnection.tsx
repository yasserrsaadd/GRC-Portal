// Import connector images from the centralized connectors directory
const microsoftazureBlobLogo = "/assets/images/connectors/azure-blob.png";
const AWSLogo = "/assets/images/connectors/amazon-redshift.png";
const AWSS3Logo = "/assets/images/connectors/amazon-s3.png";
const GoogleCloudLogo = "/assets/images/connectors/Google-Cloud.png";
const microsoftazureLogo = "/assets/images/connectors/microsoft-azure.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAlert } from "@/context/alert-context";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { connectorsData } from "./connectorsData";

interface ConnectionFormProps {
  connectorKey: string;
  connectorData: any;
  onClose: () => void;
}

function ConnectionForm({ connectorKey, connectorData, onClose }: ConnectionFormProps) {
  const { addAlert } = useAlert();

  const { t } = useTranslation();
  const { register, handleSubmit, setValue, watch, trigger, formState: { errors } } = useForm({
    defaultValues: connectorData.formConnection
  });

  const connectionTest = useCallback(
    async (connectionData: any) => {
      try {
        // Fake API call for testing
        console.log("Testing connection:", connectionData);
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Always return failure for demo purposes
        return { success: false };
      } catch (error) {
        console.error(error);
        addAlert({
          type: "error",
          title: "Connection Failed",
          description: "Fail the required fields",
          duration: 4000,
        });
        return { success: false };
      }
    },
    [t]
  );

  const connectionSubmit = useCallback(
    async (connectionData: any) => {
      try {
        // Fake API call for submission
        console.log("Submitting connection:", connectionData);
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        addAlert({
          type: "success",
          title: "connection success",
          description: "Connection success",
          duration: 4000,
        });
        onClose();
        return { success: true };
      } catch (error) {
        console.error(error);
        addAlert({
          type: "error",
          title: "Connection Failed",
          description: "Fail the required fields",
          duration: 4000,
        });       
         return { success: false };
      }
    },
    [t, onClose]
  );

  const onSubmit = (data: any) => {
    connectionSubmit(data);
  };

  const onTest = async () => {
    // Trigger validation for all fields
    const isValid = await trigger();
    
    if (!isValid) {
      // If validation fails, don't proceed with connection test
      addAlert({
        type: "error",
        title: "Connection Failed",
        description: "Fail the required fields",
        duration: 4000,
      });      
      return;
    }
    
    // If all fields are valid, proceed with connection test (but always fail for demo)
    const currentData = watch();
    connectionTest(currentData);
  };

  const renderInput = (input: any) => {
    const fieldPath = input.formConnection;
    const fieldValue = watch(fieldPath);
    const isRequired = connectorData.validate[fieldPath] ? true : false;
    const errorMessage = errors[fieldPath]?.message;

    switch (input.key) {
      case "text":
        return (
          <div key={fieldPath} className="space-y-2">
            <Label htmlFor={fieldPath} className="text-sm font-medium">
              {input.label}
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Input
              id={fieldPath}
              placeholder={input.placeholder}
              {...register(fieldPath, { 
                required: isRequired ? `${input.label} is required` : false 
              })}
              className={errors[fieldPath] ? "border-red-500 focus:border-red-500" : ""}
            />
            {errorMessage && (
              <p className="text-sm text-red-500">{String(errorMessage)}</p>
            )}
          </div>
        );
      
      case "date":
        return (
          <div key={fieldPath} className="space-y-2">
            <Label htmlFor={fieldPath} className="text-sm font-medium">
              {input.label}
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Input
              id={fieldPath}
              type="date"
              placeholder={input.placeholder}
              {...register(fieldPath, { 
                required: isRequired ? `${input.label} is required` : false 
              })}
              className={errors[fieldPath] ? "border-red-500 focus:border-red-500" : ""}
            />
            {errorMessage && (
              <p className="text-sm text-red-500">{String(errorMessage)}</p>
            )}
          </div>
        );
      
      case "DropDown":
        return (
          <div key={fieldPath} className="space-y-2">
            <Label htmlFor={fieldPath} className="text-sm font-medium">
              {input.label}
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Select onValueChange={(value: string) => setValue(fieldPath, value)} value={fieldValue}>
              <SelectTrigger className={errors[fieldPath] ? "border-red-500 focus:border-red-500" : ""}>
                <SelectValue placeholder={input.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {Array.isArray(input.data) && input.data.map((option: string) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errorMessage && (
              <p className="text-sm text-red-500">{String(errorMessage)}</p>
            )}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(90vh-120px)]">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto pr-2 max-h-[60vh] grid grid-cols-1 md:grid-cols-2 gap-4">
          {connectorData.inputs.map(renderInput)}
        </div>
        <div className="flex gap-2 pt-4 mt-4 border-t">
          <Button type="button" onClick={onTest} className="flex-2">
            {t("Test Connection")}
          </Button>
          <Button disabled type="submit" variant="outline" className="flex-1">
            {t("Create Connection")}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default function CreatConnection({ getTableData }: { getTableData?: () => void }) {
  const { t } = useTranslation();
  
  const DataBaseInfo = [
    {
      button: "Google Cloud DB",
      img: GoogleCloudLogo,
    },
    {
      button: "Microsoft Azure DB", 
      img: microsoftazureLogo,
    },
    {
      button: "Azure Blob DB",
      img: microsoftazureBlobLogo,
    },
    {
      button: "AWS DB",
      img: AWSLogo,
    },
    {
      button: "AWS S3 DB",
      img: AWSS3Logo,
    },
  ];

  return (
    <div className="flex flex-col flex-wrap justify-center items-center py-10 font-inter bg:background dark:bg-background rounded-xl">
      <article className="max-w-[600px]">
        <h1 className="text-black dark:text-white mb-8 font-semibold text-[36px] leading-[24px] text-center">
          {t("Data Integrations")}
        </h1>
      </article>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9 w-full px-10">
        {Object.entries(connectorsData).map(([key, value]) => (
          <Dialog key={key}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-lg transition-shadow duration-200 rounded-3xl bg-white dark:bg-[#282828] border-0 drop-shadow-[0_4px_4px_#00000017]">
                <CardContent className="py-6 h-full flex flex-col gap-5 w-full items-center">
                  <img
                    src={value.img}
                    alt={value.title}
                    className="max-h-20 max-w-[90%] object-contain"
                  />
                  <div className="text-start font-bold md:text-[1.5vw] lg:text-[1.1vw] text-primary bg-primary/20 px-16 py-2 rounded-full mt-auto">
                    <h2 className="flex items-center justify-center gap-3 text-center">
                      {value.title}
                    </h2>
                  </div>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
              <DialogHeader>
                <DialogTitle>{t("Configure")} {value.title}</DialogTitle>
              </DialogHeader>
              <ConnectionForm
                connectorKey={key}
                connectorData={value}
                onClose={() => {}}
              />
            </DialogContent>
          </Dialog>
        ))}
        
        {DataBaseInfo.map((item, i) => (
          <Dialog key={i}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-lg transition-shadow duration-200 rounded-3xl bg-white dark:bg-[#282828] border-0 drop-shadow-[0_4px_4px_#00000017]">
                <CardContent className="py-6 h-full flex flex-col gap-5 w-full items-center">
                  <img
                    src={item.img}
                    alt={item.button}
                    className={item.img === microsoftazureLogo ? "max-h-14 max-w-[90%] object-contain" : "max-h-20 max-w-[90%] object-contain"}
                  />
                  <div className="text-start font-bold md:text-[1.5vw] lg:text-[1.1vw] text-primary bg-primary/20 px-16 py-2 rounded-full mt-auto">
                    <h2 className="flex items-center justify-center gap-3 text-center">
                      {item.button}
                    </h2>
                  </div>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>{t("Configure")} {item.button}</DialogTitle>
              </DialogHeader>
              <div className="flex items-center justify-center py-12">
                <p className="text-muted-foreground text-center">
                  {t("This connector is coming soon. Please check back later.")}
                </p>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}