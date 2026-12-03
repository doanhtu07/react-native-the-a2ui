import { TabsApi } from '@a2ui/web_core/v0_9/basic_catalog/api'
import { TabsApi as TabsApiV1 } from '@a2ui/web_core/catalogs/basic/v1/components'
import { useMemo, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

import { createComponentImplementation } from '../../../adapter'
import type { ResolvedComponentProps } from '../../../react_component_implementation'
import { useComponentStyles } from '../../../styles/styles'
import { useA2uiTokens } from '../../../styles/tokens/tokens'
import { lightTokens, type A2uiTokens } from '../styles/tokens/tokens'

const RenderTabs = ({
  props,
  buildChild,
}: ResolvedComponentProps<typeof TabsApiV1>) => {
  // MARK: Variables + States

  const tokens = useA2uiTokens()
  const tokenStyles = useMemo(() => createTabsTokenStyles(tokens), [tokens])
  const styles = useComponentStyles('Tabs', tabsStyles, tokenStyles)

  const [selectedIndex, setSelectedIndex] = useState(0)

  const tabs = props.tabs || []
  const activeTab = tabs[selectedIndex]

  // MARK: Renderers

  return (
    <View>
      <View accessibilityRole="tablist" style={styles.tabsHeaders}>
        {tabs.map((tab, i) => {
          const isActive = selectedIndex === i

          return (
            <Pressable
              key={i}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              onPress={() => setSelectedIndex(i)}
              style={[styles.tabsHeader, isActive && styles.tabsHeaderActive]}
            >
              <Text
                style={[
                  styles.tabsHeaderLabel,
                  isActive && styles.tabsHeaderLabelActive,
                ]}
              >
                {tab.title as string}
              </Text>
            </Pressable>
          )
        })}
      </View>

      <View style={styles.content}>
        {activeTab ? buildChild(activeTab.child) : null}
      </View>
    </View>
  )
}

export const Tabs = createComponentImplementation(TabsApi, RenderTabs)
export const TabsV1 = createComponentImplementation(TabsApiV1, RenderTabs)

// MARK: Styles

export const tabsStyles = StyleSheet.create({
  content: {
    paddingHorizontal: lightTokens.spacing.m,
  },
  tabsHeader: {
    backgroundColor: 'transparent',
    borderTopLeftRadius: lightTokens.borderRadius,
    borderTopRightRadius: lightTokens.borderRadius,
    paddingHorizontal: lightTokens.spacing.l,
    paddingVertical: lightTokens.spacing.m,
  },
  tabsHeaderActive: {},
  tabsHeaderLabel: {},
  tabsHeaderLabelActive: {},
  tabsHeaders: {
    borderBottomWidth: lightTokens.borderWidth,
    flexDirection: 'row',
    gap: lightTokens.spacing.xs,
    marginBottom: lightTokens.spacing.m,
  },
})

export const createTabsTokenStyles = (tokens: A2uiTokens) => ({
  content: {},
  tabsHeader: {},
  tabsHeaderActive: {
    backgroundColor: tokens.color.secondary,
  },
  tabsHeaderLabel: {
    color: tokens.color.onSurface,
  },
  tabsHeaderLabelActive: {
    color: tokens.color.onSecondary,
  },
  tabsHeaders: {
    borderBottomColor: tokens.color.border,
  },
})
