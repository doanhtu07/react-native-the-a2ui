import { DividerApi } from '@a2ui/web_core/v0_9/basic_catalog/api'
import { DividerApi as DividerApiV1 } from '@a2ui/web_core/catalogs/basic/v1/components'
import { useMemo } from 'react'
import { StyleSheet, View } from 'react-native'

import { createComponentImplementation } from '../../../adapter'
import type { ResolvedComponentProps } from '../../../react_component_implementation'
import { useComponentStyles } from '../../../styles/styles'
import { useA2uiTokens } from '../../../styles/tokens/tokens'
import { lightTokens, type A2uiTokens } from '../styles/tokens/tokens'

const RenderDivider = ({
  props,
}: ResolvedComponentProps<typeof DividerApiV1>) => {
  // MARK: Variables + States

  const tokens = useA2uiTokens()

  const tokenStyles = useMemo(() => createDividerTokenStyles(tokens), [tokens])
  const styles = useComponentStyles('Divider', dividerStyles, tokenStyles)

  const isVertical = props.axis === 'vertical'

  // MARK: Renderers

  return (
    <View
      style={[styles.divider, isVertical ? styles.vertical : styles.horizontal]}
    />
  )
}

export const Divider = createComponentImplementation(DividerApi, RenderDivider)
export const DividerV1 = createComponentImplementation(
  DividerApiV1,
  RenderDivider,
)

// MARK: Styles

export const dividerStyles = StyleSheet.create({
  divider: {
    borderWidth: 0,
  },
  horizontal: {
    height: lightTokens.borderWidth,
    marginVertical: lightTokens.spacing.m,
    width: '100%',
  },
  // `height: 100%` of an auto-height row resolves to 0 in React Native;
  // stretching on the cross axis gives the same result
  vertical: {
    alignSelf: 'stretch',
    marginHorizontal: lightTokens.spacing.m,
    width: lightTokens.borderWidth,
  },
})

export const createDividerTokenStyles = (tokens: A2uiTokens) => ({
  divider: {
    backgroundColor: tokens.color.border,
  },
  horizontal: {},
  vertical: {},
})
