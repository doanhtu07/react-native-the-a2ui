import { describe, expect, it } from '@jest/globals'
import {
  MessageProcessor,
  NodeResolver,
  peekValue,
  type SurfaceModel,
} from '@a2ui/web_core'

import { basicCatalog } from '../catalog/basic/basic-catalog'
import { basicCatalogV1 } from '../catalog/basic/basic-catalog-v1'
import type { ReactComponentImplementation } from '../react_component_implementation'

const V1_CATALOG_ID =
  'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json'

/** Reads a resolved prop, which a binding wraps in `value`. */
function resolved<T>(prop: unknown): T {
  if (typeof prop === 'object' && prop !== null && 'value' in prop) {
    return (prop as { value: T }).value
  }

  return prop as T
}

function createV1Surface(
  components: Record<string, unknown>[],
  data: Record<string, unknown> = {},
) {
  const processor = new MessageProcessor([basicCatalogV1])

  processor.processMessages([
    {
      version: '1.0',
      createSurface: { surfaceId: 's', catalogId: V1_CATALOG_ID },
    },
    {
      version: '1.0',
      updateComponents: { surfaceId: 's', components },
    },
    {
      version: '1.0',
      updateDataModel: { surfaceId: 's', path: '/', value: data },
    },
  ])

  const surface = processor.getSurface('s')!

  return new NodeResolver(surface, surface.defaultCatalog)
}

function createSurfaceWithoutDefaultCatalog(
  components: Record<string, unknown>[],
): SurfaceModel<ReactComponentImplementation> {
  const processor = new MessageProcessor([basicCatalogV1])

  processor.processMessages([
    {
      version: '1.0',
      createSurface: { surfaceId: 's', components },
    },
  ])

  return processor.getSurface('s')!
}

describe('basicCatalogV1', () => {
  it('registers the 13 supported components with the v1.0 catalog id', () => {
    expect(basicCatalogV1.id).toBe(V1_CATALOG_ID)
    expect(basicCatalogV1.protocolVersion).toBe('1.0')
    expect([...basicCatalogV1.components.keys()].sort()).toEqual([
      'Button',
      'Card',
      'CheckBox',
      'ChoicePicker',
      'Column',
      'Divider',
      'Image',
      'List',
      'Modal',
      'Row',
      'Tabs',
      'Text',
      'TextField',
    ])
  })

  it('registers the v1.0 functions, including @index', () => {
    expect(basicCatalogV1.functions.has('@index')).toBe(true)
    expect(basicCatalogV1.functions.has('formatString')).toBe(true)
    expect(basicCatalogV1.functions.has('add')).toBe(false)
  })

  it('every component has a view for the node surface', () => {
    for (const impl of basicCatalogV1.components.values()) {
      expect(typeof impl.view).toBe('function')
    }
  })

  it('resolves @path against the v1.0 data model', () => {
    const resolver = createV1Surface(
      [{ id: 'root', component: 'Text', text: { '@path': '/title' } }],
      { title: 'Hello v1' },
    )

    const root = peekValue(resolver.rootNode)!

    expect(resolved<string>(peekValue(root.props).text)).toBe('Hello v1')
  })

  it('resolves @accessibility and @checks', () => {
    const resolver = createV1Surface(
      [
        {
          id: 'root',
          component: 'TextField',
          label: 'Name',
          value: { '@path': '/name' },
          '@accessibility': { label: 'Your name' },
          '@checks': [
            {
              condition: {
                '@call': 'required',
                args: { value: { '@path': '/name' } },
              },
              message: 'Name is required',
            },
          ],
        },
      ],
      { name: '' },
    )

    const root = peekValue(resolver.rootNode)!

    const props = peekValue(root.props)
    const accessibility = props.accessibility as { label?: unknown } | undefined

    expect(resolved<string>(accessibility?.label)).toBe('Your name')
    expect(props.validationErrors).toEqual(['Name is required'])
  })

  it('renders a v1.0 surface whose components name @catalogId', () => {
    const surface = createSurfaceWithoutDefaultCatalog([
      {
        id: 'root',
        component: 'Text',
        '@catalogId': V1_CATALOG_ID,
        text: 'Named catalog',
      },
    ])

    expect(surface.defaultCatalog).toBeUndefined()

    const resolver = new NodeResolver(surface)
    const root = peekValue(resolver.rootNode)!

    expect(resolved<string>(peekValue(root.props).text)).toBe('Named catalog')
  })

  it('renders v0.9 and v1.0 surfaces from one processor', () => {
    const processor = new MessageProcessor([basicCatalog, basicCatalogV1])

    processor.processMessages([
      {
        version: 'v0.9',
        createSurface: { surfaceId: 'old', catalogId: basicCatalog.id },
      },
      {
        version: 'v0.9',
        updateComponents: {
          surfaceId: 'old',
          components: [{ id: 'root', component: 'Text', text: 'Old' }],
        },
      },
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'new',
          catalogId: V1_CATALOG_ID,
          components: [{ id: 'root', component: 'Text', text: 'New' }],
        },
      },
    ])

    const oldSurface = processor.getSurface('old')!
    const newSurface = processor.getSurface('new')!

    const oldRoot = peekValue(
      new NodeResolver(oldSurface, oldSurface.defaultCatalog).rootNode,
    )!
    const newRoot = peekValue(
      new NodeResolver(newSurface, newSurface.defaultCatalog).rootNode,
    )!

    expect(resolved<string>(peekValue(oldRoot.props).text)).toBe('Old')
    expect(resolved<string>(peekValue(newRoot.props).text)).toBe('New')
  })
})
