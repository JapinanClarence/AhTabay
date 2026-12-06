import { TextField, type TextFieldProps } from "@/components/ui/TextField";
import { Search, X } from "lucide-react-native";

export type SearchFieldProps = Omit<
  TextFieldProps,
  "value" | "onChangeText" | "leftIcon" | "rightAction" | "multiline"
> & {
  value: string;
  onChangeText: (text: string) => void;
};

/** Search bar built on TextField, with a clear button once there is text. */
export function SearchField({
  value,
  onChangeText,
  placeholder = "Search destinations",
  accessibilityLabel,
  label,
  disabled,
  ...props
}: SearchFieldProps) {
  return (
    <TextField
      returnKeyType="search"
      autoCapitalize="none"
      autoCorrect={false}
      {...props}
      label={label}
      disabled={disabled}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      // A search bar often has no visible label, so always give it a name.
      accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
      inputMode="search"
      leftIcon={Search}
      rightAction={
        value && !disabled
          ? {
              icon: X,
              label: "Clear search",
              onPress: () => onChangeText(""),
            }
          : undefined
      }
    />
  );
}
