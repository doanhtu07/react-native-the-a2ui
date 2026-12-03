import { Catalog } from '@a2ui/web_core'
import { BASIC_CATALOG_DOCUMENT_OPTIONS } from '@a2ui/web_core/catalogs/basic/v1/components'
import { BASIC_FUNCTIONS } from '@a2ui/web_core/catalogs/basic/v1/functions'
import { BasicCatalogThemeSchema } from '@a2ui/web_core/universal/basic_catalog/theme'

import type { ReactComponentImplementation } from '../../react_component_implementation'
import {
  ButtonV1,
  CardV1,
  CheckBoxV1,
  ChoicePickerV1,
  ColumnV1,
  DividerV1,
  ImageV1,
  ListV1,
  ModalV1,
  RowV1,
  TabsV1,
  TextFieldV1,
  TextV1,
} from './components'

// Each renderer is bound twice in its component file: once to the v0.9 API
// object and once to the v1.0 one. Only Text and TextField need different
// rendering, because v1.0 moved headings into Markdown and added
// `TextField.placeholder`.
const basicComponentsV1: ReactComponentImplementation[] = [
  TextV1,
  ImageV1,
  RowV1,
  ColumnV1,
  ListV1,
  CardV1,
  TabsV1,
  DividerV1,
  ModalV1,
  ButtonV1,
  TextFieldV1,
  CheckBoxV1,
  ChoicePickerV1,
]

export const basicCatalogV1 = new Catalog<ReactComponentImplementation>(
  'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json',
  '1.0',
  basicComponentsV1,
  BASIC_FUNCTIONS,
  {
    themeSchema: BasicCatalogThemeSchema,
    ...BASIC_CATALOG_DOCUMENT_OPTIONS,
  },
)
