import { ColumnApi } from '@a2ui/web_core/v0_9/basic_catalog/api'
import { ColumnApi as ColumnApiV1 } from '@a2ui/web_core/catalogs/basic/v1/components'
import { StyleSheet, View } from 'react-native'

import { createComponentImplementation } from '../../../adapter'
import type { ResolvedComponentProps } from '../../../react_component_implementation'
import { useComponentStyles } from '../../../styles/styles'
import { ChildList } from './child-list/child-list'
import { lightTokens } from '../styles/tokens/tokens'
import { mapAlign, mapJustify, getWeightStyle } from '../styles/utils'

const RenderColumn = ({
  props,
  buildChild,
  context,
}: ResolvedComponentProps<typeof ColumnApiV1>) => {
  // MARK: Variables + States

  const styles = useComponentStyles('Column', columnStyles)

  // MARK: Renderers

  return (
    <View
      style={[
        getWeightStyle(props.weight),
        styles.column,
        {
          alignItems: mapAlign(props.align),
          justifyContent: mapJustify(props.justify),
        },
      ]}
    >
      <ChildList
        childList={props.children}
        buildChild={buildChild}
        context={context}
      />
    </View>
  )
}

export const Column = createComponentImplementation(ColumnApi, RenderColumn)
export const ColumnV1 = createComponentImplementation(ColumnApiV1, RenderColumn)

// MARK: Styles

export const columnStyles = StyleSheet.create({
  column: {
    flexDirection: 'column',
    gap: lightTokens.spacing.m,
  },
})
