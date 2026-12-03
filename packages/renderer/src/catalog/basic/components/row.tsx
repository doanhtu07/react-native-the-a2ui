import { RowApi } from '@a2ui/web_core/v0_9/basic_catalog/api'
import { RowApi as RowApiV1 } from '@a2ui/web_core/catalogs/basic/v1/components'
import { StyleSheet, View } from 'react-native'

import { createComponentImplementation } from '../../../adapter'
import type { ResolvedComponentProps } from '../../../react_component_implementation'
import { useComponentStyles } from '../../../styles/styles'
import { ChildList } from './child-list/child-list'
import { lightTokens } from '../styles/tokens/tokens'
import { mapAlign, mapJustify, getWeightStyle } from '../styles/utils'

const RenderRow = ({
  props,
  buildChild,
  context,
}: ResolvedComponentProps<typeof RowApiV1>) => {
  // MARK: Variables + States

  const styles = useComponentStyles('Row', rowStyles)

  // MARK: Renderers

  return (
    <View
      style={[
        getWeightStyle(props.weight),
        styles.row,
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

export const Row = createComponentImplementation(RowApi, RenderRow)
export const RowV1 = createComponentImplementation(RowApiV1, RenderRow)

// MARK: Styles

export const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: lightTokens.spacing.m,
  },
})
