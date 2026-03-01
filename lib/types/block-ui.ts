// lib/types/block-ui.ts

/**
 * UI-only props injected by the ContentArea mapper.
 * These are NOT part of CMS (GraphQL) generated types.
 */
export type BlockUiProps = {
  /**
   * True if this block is the first item in a content area.
   */
  isFirst?: boolean

  /**
   * True when page is rendered in preview/edit mode.
   */
  preview?: boolean
}
