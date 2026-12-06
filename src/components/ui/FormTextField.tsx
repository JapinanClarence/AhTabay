import { TextField, type TextFieldProps } from "@/components/ui/TextField";
import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

export type FormTextFieldProps<
  TValues extends FieldValues,
  TOutput = TValues,
> = Omit<TextFieldProps, "value" | "defaultValue" | "onChangeText" | "error"> & {
  control: Control<TValues, unknown, TOutput>;
  /** Must point to a string value in the form. */
  name: FieldPath<TValues>;
};

/**
 * TextField connected to react-hook-form. Validation messages come from the
 * form's resolver. Setting secureTextEntry adds a show/hide password button.
 */
export function FormTextField<
  TValues extends FieldValues,
  TOutput = TValues,
>({
  control,
  name,
  secureTextEntry,
  rightAction,
  onBlur,
  disabled,
  ref,
  ...props
}: FormTextFieldProps<TValues, TOutput>) {
  const { field, fieldState } = useController({ control, name });
  const [revealed, setRevealed] = useState(false);

  return (
    <TextField
      {...props}
      // Lets the form focus the first invalid field on submit.
      ref={(instance) => {
        field.ref(instance);
        if (typeof ref === "function") ref(instance);
        else if (ref) ref.current = instance;
      }}
      value={field.value ?? ""}
      onChangeText={field.onChange}
      onBlur={(event) => {
        field.onBlur();
        onBlur?.(event);
      }}
      error={fieldState.error?.message}
      disabled={disabled || field.disabled}
      secureTextEntry={secureTextEntry && !revealed}
      rightAction={
        secureTextEntry
          ? {
              icon: revealed ? EyeOff : Eye,
              label: revealed ? "Hide password" : "Show password",
              onPress: () => setRevealed((current) => !current),
            }
          : rightAction
      }
    />
  );
}
