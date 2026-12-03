import { TextApi } from '@a2ui/web_core/v0_9/basic_catalog/api'
import { TextApi as TextApiV1 } from '@a2ui/web_core/catalogs/basic/v1/components'
import { useMemo } from 'react'
import { Text as RNText, StyleSheet } from 'react-native'

import { createComponentImplementation } from '../../../../adapter'
import type { ResolvedComponentProps } from '../../../../react_component_implementation'
import { useComponentStyles } from '../../../../styles/styles'
import { useA2uiTokens } from '../../../../styles/tokens/tokens'
import { useTextColor } from '../../providers/text-color'
import { getWeightStyle } from '../../styles/utils'
import { lightTokens, type A2uiTokens } from '../../styles/tokens/tokens'
import type { TextVariant } from './types'
import { parseMarkdownHeading } from './utils'

type TextBodyProps = {
  text: string
  variant: TextVariant
  weight?: number
}

const TextBody = ({ text, variant, weight }: TextBodyProps) => {
  // MARK: Variables + States

  const tokens = useA2uiTokens()
  const tokenStyles = useMemo(() => createTextTokenStyles(tokens), [tokens])
  const styles = useComponentStyles('Text', textStyles, tokenStyles)

  const textColor = useTextColor()

  // MARK: Preparation

  const variantStyle =
    variant === 'caption' ? styles.a2uiCaption : styles[variant]

  // MARK: Renderers

  return (
    <RNText
      accessibilityRole={variant.startsWith('h') ? 'header' : undefined}
      style={[
        { color: textColor ?? tokens.color.onBackground },
        variantStyle,
        getWeightStyle(weight),
      ]}
    >
      {text}
    </RNText>
  )
}

/**
 * v0.9 Text: renders `text` as is. Unlike `@a2ui/react`, body text isn't run
 * through a markdown renderer: markers are shown verbatim. Hosts that want
 * markdown replace Text through the catalog.
 */
const RenderText = ({ props }: ResolvedComponentProps<typeof TextApi>) => {
  const text =
    typeof props.text === 'string' ? props.text : String(props.text ?? '')

  return (
    <TextBody
      text={text}
      variant={props.variant || 'body'}
      weight={props.weight}
    />
  )
}

/** v1.0 Text: takes headings from Markdown, as the protocol moved them there. */
const RenderTextV1 = ({ props }: ResolvedComponentProps<typeof TextApiV1>) => {
  const rawText =
    typeof props.text === 'string' ? props.text : String(props.text ?? '')

  const { text, variant } = parseMarkdownHeading(
    rawText,
    props.variant || 'body',
  )

  return <TextBody text={text} variant={variant} weight={props.weight} />
}

export const Text = createComponentImplementation(TextApi, RenderText)
export const TextV1 = createComponentImplementation(TextApiV1, RenderTextV1)

// MARK: Styles

export const textStyles = StyleSheet.create({
  a2uiCaption: {
    fontStyle: 'italic',
    textAlign: 'left',
  },
  body: {
    fontSize: lightTokens.fontSize.m,
    lineHeight: lightTokens.fontSize.m * lightTokens.lineHeight.body,
  },
  h1: {
    fontSize: lightTokens.fontSize['2xl'],
    fontWeight: 'bold',
    lineHeight: lightTokens.fontSize['2xl'] * lightTokens.lineHeight.headings,
  },
  h2: {
    fontSize: lightTokens.fontSize.xl,
    fontWeight: 'bold',
    lineHeight: lightTokens.fontSize.xl * lightTokens.lineHeight.headings,
  },
  h3: {
    fontSize: lightTokens.fontSize.l,
    fontWeight: 'bold',
    lineHeight: lightTokens.fontSize.l * lightTokens.lineHeight.headings,
  },
  h4: {
    fontSize: lightTokens.fontSize.m,
    fontWeight: 'bold',
    lineHeight: lightTokens.fontSize.m * lightTokens.lineHeight.headings,
  },
  h5: {
    fontSize: lightTokens.fontSize.s,
    fontWeight: 'bold',
    lineHeight: lightTokens.fontSize.s * lightTokens.lineHeight.headings,
  },
})

export const createTextTokenStyles = (tokens: A2uiTokens) => ({
  a2uiCaption: {
    color: tokens.color.textCaption,
  },
  body: {},
  h1: {},
  h2: {},
  h3: {},
  h4: {},
  h5: {},
})
