'use client';
import { Checkbox } from '@/components/ui/checkbox';
import { useForm } from 'react-hook-form';
import { MdOutlineFileDownload } from 'react-icons/md';
// import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { useFormField } from '@/components/ui/form';
import { alignmentStatus, DATA_EXPORT } from '@/data/DueDiligence';
import { Button } from '@/components/common';

interface FormData {
  esgCriteria: string[];
}

function CheckboxGroup({ className, ...props }: any) {
  const { error, formMessageId } = useFormField();

  return (
    <div className="space-y-2">
      <FormLabel>{props.label}</FormLabel>
      <div role="group" aria-labelledby={props.label} className={className}>
        {props.children}
      </div>
      {error && (
        <p id={formMessageId} className="text-sm font-medium text-destructive">
          {error.message}
        </p>
      )}
    </div>
  );
}

function PRIExport() {
  const form = useForm<FormData>({
    defaultValues: {
      esgCriteria: [],
    },
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <div>
      <h2 className="text-start text-2xl font-semibold">PRI Reporting & Data Export</h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="border border-subtle rounded-md p-5 mt-5 bg-white dark:bg-bg-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 text-start gap-5">
              {DATA_EXPORT.map((ele, groupIndex) => (
                <FormField
                  key={ele.title}
                  control={form.control}
                  name="esgCriteria"
                  render={({ field }) => (
                    <FormItem>
                      <CheckboxGroup label={ele.title}>
                        <div className="grid gap-3 mt-3">
                          {ele.data.map((item) => (
                            <FormItem
                              key={item}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item)}
                                  onCheckedChange={(checked) => {
                                    const newValue = checked
                                      ? [...(field.value || []), item]
                                      : (field.value || []).filter((value) => value !== item);
                                    field.onChange(newValue);
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">{item}</FormLabel>
                            </FormItem>
                          ))}
                        </div>
                      </CheckboxGroup>
                    </FormItem>
                  )}
                />
              ))}
            </div>

            <div className="mt-12 p-3 rounded-md bg-primary-muted/20 text-start">
              <h4 className="font-semibold">PRI Principle 1 Alignment Status</h4>
              <div className="grid sm:grid-cols-3 gap-4 mt-3">
                {alignmentStatus.map((ele, i) => (
                  <div key={i} className="">
                    <p>{ele.label}</p>
                    <span className="font-semibold">{ele.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <Button
              variant='PRIMARY'
                type="submit"
                className="ml-auto flex items-center gap-2 text-[14px] px-3 py-2"
              >
                <MdOutlineFileDownload />
                Export PRI Report
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}

export default PRIExport;
