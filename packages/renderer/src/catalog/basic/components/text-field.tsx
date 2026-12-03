import { TextFieldApi } from '@a2ui/web_core/v0_9/basic_catalog/api'
import { TextFieldApi as TextFieldApiV1 } from '@a2ui/web_core/catalogs/basic/v1/components'
import { useMemo, useState } from 'react'
import { StyleSheet, Text, TextInput, View } from 'react-native'

import { createComponentImplementation } from '../../../adapter'
import type { ResolvedComponentProps } from '../../../react_component_implementation'
import { useComponentStyles } from '../../../styles/styles'
import { useA2uiTokens } from '../../../styles/tokens/tokens'
import { lightTokens, type A2uiTokens } from '../styles/tokens/tokens'

/**
 * Derived from the v1.0 catalog, whose props are the more permissive ones:
 * `placeholder` exists only there, and v0.9 props are assignable to it.
 * Picking fields keeps this in sync when the official schemas change.
 */
type TextFieldBodyProps = Pick<
  ResolvedComponentProps<typeof TextFieldApiV1>['props'],
  | 'label'
  | 'value'
  | 'variant'
  | 'placeholder'
  | 'validationErrors'
  | 'setValue'
>

const TextFieldBody = ({
  label,
  value,
  variant,
  placeholder,
  validationErrors,
  setValue,
}: TextFieldBodyProps) => {
  // MARK: Variables + States

  const tokens = useA2uiTokens()

  const tokenStyles = useMemo(
    () => createTextFieldTokenStyles(tokens),
    [tokens],
  )

  const styles = useComponentStyles('TextField', textFieldStyles, tokenStyles)

  // `:focus` on the web
  const [isFocused, setIsFocused] = useState(false)

  const isLong = variant === 'longText'
  const hasError = validationErrors && validationErrors.length > 0

  // MARK: Renderers

  return (
    <View style={styles.host}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <TextInput
        accessibilityLabel={label || undefined}
        keyboardType={variant === 'number' ? 'numeric' : 'default'}
        multiline={isLong}
        onBlur={() => setIsFocused(false)}
        onChangeText={setValue}
        onFocus={() => setIsFocused(true)}
        placeholder={placeholder}
        secureTextEntry={variant === 'obscured'}
        style={[
          styles.input,
          isLong && styles.longText,
          isFocused && styles.focused,
          hasError && styles.invalid,
        ]}
        value={value || ''}
      />

      {hasError ? (
        <Text style={styles.error}>{validationErrors[0]}</Text>
      ) : null}
    </View>
  )
}

const RenderTextField = ({
  props,
}: ResolvedComponentProps<typeof TextFieldApi>) => <TextFieldBody {...props} />

const RenderTextFieldV1 = ({
  props,
}: ResolvedComponentProps<typeof TextFieldApiV1>) => (
  <TextFieldBody {...props} />
)

export const TextField = createComponentImplementation(
  TextFieldApi,
  RenderTextField,
)
export const TextFieldV1 = createComponentImplementation(
  TextFieldApiV1,
  RenderTextFieldV1,
)

// MARK: Styles

export const textFieldStyles = StyleSheet.create({
  error: {
    fontSize: lightTokens.fontSize.xs,
  },
  focused: {},
  host: {
    gap: lightTokens.spacing.xs,
    width: '100%',
  },
  input: {
    borderRadius: lightTokens.spacing.m,
    borderWidth: lightTokens.borderWidth,
    padding: lightTokens.spacing.m,
    width: '100%',
  },
  invalid: {},
  label: {
    fontSize: lightTokens.fontSize.s,
    fontWeight: 'bold',
  },
  // A `<textarea>`'s default two rows
  longText: {
    minHeight: lightTokens.fontSize.m * 2 * lightTokens.lineHeight.body,
    textAlignVertical: 'top',
  },
})

export const createTextFieldTokenStyles = (tokens: A2uiTokens) => ({
  error: {
    color: tokens.color.error,
  },
  focused: {
    borderColor: tokens.color.primary,
  },
  host: {},
  input: {
    backgroundColor: tokens.color.input,
    borderColor: tokens.color.border,
    color: tokens.color.onInput,
  },
  invalid: {
    borderColor: tokens.color.error,
  },
  label: {
    color: tokens.color.onBackground,
  },
  longText: {},
})
