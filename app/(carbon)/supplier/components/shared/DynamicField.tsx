import type * as React from "react";
import { type FieldPath, type FieldValues, useFormContext } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { fieldItemBase, Helper, inputBorder } from "./shared-ui";

type InputKinds = "text" | "email" | "number" | "date";

type CommonProps<T extends FieldValues> = {
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  description?: React.ReactNode;
  className?: string;
  id?: string;
  formControlClassName?: string;
};

type StringOption = string;
type LabeledOption = { value: string; label: string };

type InputFieldProps<T extends FieldValues> = CommonProps<T> & {
  kind: InputKinds;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  coerceNumber?: boolean;
};

type SelectFieldProps<T extends FieldValues> = CommonProps<T> & {
  kind: "select";
  options: readonly (StringOption | LabeledOption)[];
  selectTriggerProps?: React.ComponentProps<typeof SelectTrigger>;
};

type TextareaFieldProps<T extends FieldValues> = CommonProps<T> & {
  kind: "textarea";
  textareaProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
};

export type DynamicFieldProps<T extends FieldValues> =
  | InputFieldProps<T>
  | SelectFieldProps<T>
  | TextareaFieldProps<T>;

export function DynamicField<T extends FieldValues>(props: DynamicFieldProps<T>) {
  const form = useFormContext<T>();
  const { errors } = form.formState as { errors: Record<string, unknown> };
  const hasError = Boolean(errors?.[props.name as string]);

  return (
    <FormField
      control={form.control}
      name={props.name}
      render={({ field }) => {
        switch (props.kind) {
          case "textarea": {
            const { label, placeholder, description, className, textareaProps, id, formControlClassName } = props;
            return (
              <FormItem className={`${fieldItemBase} ${className ?? ""}`}>
                <FormLabel htmlFor={id}>{label}</FormLabel>
                <FormControl className={formControlClassName}>
                  <Textarea
                    id={id}
                    placeholder={placeholder}
                    {...field}
                    value={(field.value as string) ?? ""}
                    {...textareaProps}
                    className={`${inputBorder(hasError)} border-strong resize-none h-[10vh] !text-base mb-0`}
                  />
                </FormControl>
                <Helper hasError={hasError} description={description} />
              </FormItem>
            );
          }

          case "select": {
            const {
              label,
              placeholder,
              description,
              className,
              options,
              selectTriggerProps,
              id,
              formControlClassName,
            } = props;
            return (
              <FormItem className={`${fieldItemBase} ${className ?? ""}`}>
                <FormLabel htmlFor={id}>{label}</FormLabel>
                <Select onValueChange={field.onChange} value={(field.value as string) ?? ""}>
                  <FormControl className={formControlClassName}>
                    <SelectTrigger id={id} className={`${inputBorder(hasError)} w-full border-strong !text-base mb-0`} {...selectTriggerProps}>
                      <SelectValue placeholder={placeholder} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-white text-foreground shadow-md border-strong !text-base mb-0">
                    {options.map((opt) => {
                      const value = typeof opt === "string" ? opt : opt.value;
                      const labelText = typeof opt === "string" ? opt : opt.label;
                      return (
                        <SelectItem key={value} value={value}>
                          {labelText}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
                <Helper hasError={hasError} description={description} />
              </FormItem>
            );
          }

          case "email":
          case "date":
          case "number":
          case "text": {
            const {
              label,
              placeholder,
              description,
              className,
              inputProps,
              coerceNumber,
              kind,
              id,
              formControlClassName,
            } = props;
            const type: React.HTMLInputTypeAttribute =
              kind === "email" ? "email" : kind === "date" ? "date" : kind === "number" ? "number" : "text";

            const onChange =
              coerceNumber && kind === "number"
                ? (e: React.ChangeEvent<HTMLInputElement>) => {
                    const v = e.target.value;
                    field.onChange(v === "" ? "" : Number(v));
                  }
                : field.onChange;

            return (
              <FormItem className={`${fieldItemBase} ${className ?? ""}`}>
                <FormLabel htmlFor={id}>{label}</FormLabel>
                <FormControl className={formControlClassName}>
                  <Input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    {...field}
                    value={(field.value as string | number | undefined) ?? ""}
                    onChange={onChange}
                    {...inputProps}
                    className={`${inputBorder(hasError)} border-strong !text-base mb-0`}
                    inputMode={kind === "number" ? "numeric" : inputProps?.inputMode}
                  />
                </FormControl>
                <Helper hasError={hasError} description={description} />
              </FormItem>
            );
          }
        }
      }}
    />
  );
}
