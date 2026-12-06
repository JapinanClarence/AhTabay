import { colors, fonts, radius, space } from "@/constants/theme";
import { CircleAlert, type LucideIcon } from "lucide-react-native";
import { useImperativeHandle, useRef, useState, type Ref } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputInstance,
  type TextInputProps,
  type ViewStyle,
} from "react-native";

export type TextFieldAction = {
  icon: LucideIcon;
  /** Read by screen readers, since the button only shows an icon. */
  label: string;
  onPress: () => void;
};

export type TextFieldProps = Omit<TextInputProps, "style" | "editable"> & {
  /** Visible label above the field. Without it, pass accessibilityLabel. */
  label?: string;
  /** Hint below the field. Replaced by the error when there is one. */
  helperText?: string;
  error?: string;
  disabled?: boolean;
  leftIcon?: LucideIcon;
  /** Icon button at the end of the field, e.g. clear or show password. */
  rightAction?: TextFieldAction;
  containerStyle?: StyleProp<ViewStyle>;
  ref?: Ref<TextInputInstance>;
};

/** Base input for forms and search bars. */
export function TextField({
  label,
  helperText,
  error,
  disabled = false,
  leftIcon: LeftIcon,
  rightAction,
  containerStyle,
  ref,
  multiline,
  onFocus,
  onBlur,
  accessibilityLabel,
  accessibilityHint,
  ...inputProps
}: TextFieldProps) {
  const inputRef = useRef<TextInputInstance>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  const [focused, setFocused] = useState(false);
  const message = error || helperText;
  const RightIcon = rightAction?.icon;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}

      {/* Tapping the padding or icon focuses the input too. */}
      <Pressable
        accessible={false}
        disabled={disabled}
        onPress={() => inputRef.current?.focus()}
        style={[
          styles.field,
          multiline && styles.fieldMultiline,
          focused && styles.fieldFocused,
          !!error && styles.fieldError,
          disabled && styles.fieldDisabled,
        ]}
      >
        {LeftIcon && (
          <LeftIcon
            size={20}
            strokeWidth={1.8}
            color={focused ? colors.brand.primary : colors.text.secondary}
          />
        )}

        <TextInput
          {...inputProps}
          ref={inputRef}
          multiline={multiline}
          editable={!disabled}
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityHint={message ?? accessibilityHint}
          accessibilityState={{ disabled }}
          placeholderTextColor={colors.text.secondary}
          selectionColor={colors.brand.primary}
          cursorColor={colors.brand.primary}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[styles.input, multiline && styles.inputMultiline]}
        />

        {rightAction && RightIcon && (
          <Pressable
            onPress={rightAction.onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={rightAction.label}
            style={({ pressed }) => [styles.action, pressed && styles.pressed]}
          >
            <RightIcon
              size={20}
              strokeWidth={1.8}
              color={colors.text.secondary}
            />
          </Pressable>
        )}
      </Pressable>

      {!!message && (
        <View style={styles.messageRow} accessibilityLiveRegion="polite">
          {/* The icon means the error does not rely on color alone. */}
          {!!error && (
            <CircleAlert size={14} strokeWidth={2} color={colors.state.error} />
          )}
          <Text style={[styles.message, !!error && styles.messageError]}>
            {message}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: space[2],
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.text.primary,
  },
  field: {
    minHeight: space[12],
    flexDirection: "row",
    alignItems: "center",
    gap: space[2],
    paddingHorizontal: space[3],
    borderRadius: radius.input,
    // Constant width so focusing does not shift the layout.
    borderWidth: 1.5,
    borderColor: colors.border.subtle,
    backgroundColor: colors.surface.card,
  },
  fieldMultiline: {
    alignItems: "flex-start",
  },
  fieldFocused: {
    borderColor: colors.brand.primary,
  },
  fieldError: {
    borderColor: colors.state.error,
  },
  fieldDisabled: {
    backgroundColor: colors.border.subtle,
    opacity: 0.7,
  },
  input: {
    flex: 1,
    alignSelf: "stretch",
    minWidth: 0,
    paddingVertical: space[2],
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.text.primary,
  },
  inputMultiline: {
    minHeight: space[12] * 2,
    paddingVertical: space[3],
    textAlignVertical: "top",
  },
  action: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    // Lets the touch target reach the edge without widening the padding.
    marginRight: -space[3],
  },
  pressed: {
    opacity: 0.6,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: space[1],
  },
  message: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.text.secondary,
  },
  messageError: {
    fontFamily: fonts.medium,
    color: colors.state.error,
  },
});
