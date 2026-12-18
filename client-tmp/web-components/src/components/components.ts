import { EntityManagement, SmartFormModal } from '@genesislcap/foundation-entity-management';
import { Filters, Form } from '@genesislcap/foundation-forms';
import { foundationLayoutComponents } from '@genesislcap/foundation-layout';
import { getApp } from '@genesislcap/foundation-shell/app';
import { FoundationRouter } from '@genesislcap/foundation-ui';
import { g2plotChartsComponents } from '@genesislcap/g2plot-chart';
import * as rapidDesignSystem from '@genesislcap/rapid-design-system';
import { GridOptionsConfig, rapidGridComponents, rapidGridPro } from '@genesislcap/rapid-grid-pro';
import { Registration } from '@genesislcap/web-core';
import { NotPermittedComponent } from './not-permitted-component';

/**
 * Ensure tree shaking doesn't remove these.
 */
FoundationRouter;
EntityManagement;
Filters;
Form;
NotPermittedComponent;
SmartFormModal;

/**
 * Options every grid in the app starts from. Columns fit the grid's width and stay fitted as the
 * grid resizes or columns come and go, while a column the user sizes (dragging its edge, or
 * double-clicking it to fit its content) keeps that width. No column is squeezed below 100px: the
 * grid scrolls sideways instead.
 * Not `grid-autosizing`: it re-fits every column after each resize, so a dragged column snaps back.
 */
const gridDefaults: GridOptionsConfig = {
  autoSizeStrategy: { type: 'fitGridWidth', defaultMinWidth: 100, continuous: true },
};

/**
 * registerComponents.
 * @public
 */
export async function registerComponents() {
  const { configure: configureHeader } = await import('@genesislcap/foundation-header/config');
  /**
   * Register any PBC components with the design system
   */
  getApp().registerComponents({
    designSystem: rapidDesignSystem,
  });

  rapidDesignSystem
    .provideDesignSystem()
    .register(
      Registration.instance<GridOptionsConfig>(GridOptionsConfig, gridDefaults),
      rapidDesignSystem.baseComponents,
      rapidGridPro(),
      rapidGridComponents,
      g2plotChartsComponents,
      foundationLayoutComponents,
    );

  configureHeader({
    templateOptions: {
      icon: 'rapid-icon',
      button: 'rapid-button',
      connectionIndicator: 'rapid-connection-indicator',
      select: 'rapid-select',
      option: 'rapid-option',
      flyout: 'rapid-flyout',
    },
  });
}
