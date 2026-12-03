import { CardApi } from '@a2ui/web_core/v0_9/basic_catalog/api'
import { CardApi as CardApiV1 } from '@a2ui/web_core/catalogs/basic/v1/components'
import { useMemo } from 'react'
import { StyleSheet, View } from 'react-native'

import { createComponentImplementation } from '../../../adapter'
import type { ResolvedComponentProps } from '../../../react_component_implementation'
import { useComponentStyles } from '../../../styles/styles'
import { useA2uiTokens } from '../../../styles/tokens/tokens'
import { getWeightStyle } from '../styles/utils'
import { lightTokens, type A2uiTokens } from '../styles/tokens/tokens'
import { TextColorProvider } from '../providers/text-color'

const RenderCard = ({
  props,
  buildChild,
}: ResolvedComponentProps<typeof CardApiV1>) => {
  // MARK: Variables + States

  const tokens = useA2uiTokens()
  const tokenStyles = useMemo(() => createCardTokenStyles(tokens), [tokens])
  const styles = useComponentStyles('Card', cardStyles, tokenStyles)

  // MARK: Renderers

  return (
    <View style={[getWeightStyle(props.weight), styles.card]}>
      <TextColorProvider value={tokens.color.onSurface}>
        {props.child ? buildChild(props.child) : null}
      </TextColorProvider>
    </View>
  )
}

export const Card = createComponentImplementation(CardApi, RenderCard)
export const CardV1 = createComponentImplementation(CardApiV1, RenderCard)

// MARK: Styles

export const cardStyles = StyleSheet.create({
  card: {
    borderRadius: lightTokens.borderRadius,
    borderWidth: lightTokens.borderWidth,
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    margin: lightTokens.spacing.m,
    padding: lightTokens.spacing.m,
  },
})

export const createCardTokenStyles = (tokens: A2uiTokens) => ({
  card: {
    backgroundColor: tokens.color.surface,
    borderColor: tokens.color.border,
  },
})
