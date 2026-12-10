import { getApp } from '@genesislcap/foundation-shell/app';
import type { FoundationRouter } from '@genesislcap/foundation-ui';
import { css, GenesisElementLayout, html } from '@genesislcap/web-core';
import type { Store } from '../store/foundation-store';
import { modeToggleEnabled } from '../styles/active-theme';

type ClientAppRouter = FoundationRouter & { store: Store };

const app = getApp();

const baseLayoutCss = css`
  .container {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
    overflow: hidden;
    background-color: var(--fill-color);
  }

  foundation-header {
    flex: none;
    position: relative;
    z-index: 999;
    align-items: center;
    border: none;
  }

  .content {
    position: relative;
    flex: 1;
    min-height: 0;
  }
`;

export const loginLayout = new GenesisElementLayout(
  html<ClientAppRouter>`
    <div class="container">
      <div class="content">
        <slot></slot>
      </div>
    </div>
  `,
  baseLayoutCss,
);

export const defaultLayout = new GenesisElementLayout(
  html<ClientAppRouter>`
    <div class="container">
      ${app.registerElementsTarget('layout-start')}
      <foundation-header
{{#if headerLogoSrc}}
        logo-src="{{headerLogoSrc}}"
{{/if}}
        ?show-luminance-toggle-button=${() => modeToggleEnabled}
        show-misc-toggle-button
        :routeNavItems=${(x) => x.config.getNavItems()}
      ></foundation-header>
      <div class="content">
        ${app.registerElementsTarget('content-start')}
        <slot></slot>
        ${app.registerElementsTarget(['content', 'content-end'])}
      </div>
      <div class="overlays">${app.registerElementsTarget(['layout', 'layout-end'])}</div>
    </div>
  `,
  css`
    ${baseLayoutCss}

    /*
     * The page scrolls here, not inside each route. The padding leaves panels' shadows room, which
     * a scroller flush with them would clip. Rapid's thin scrollbar: a translucent themed thumb.
     */
    .content {
      padding: 12px;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: var(
          --scrollbar-thumb,
          color-mix(in srgb, var(--neutral-foreground-rest) 20%, transparent)
        )
        transparent;
    }

    rapid-tree-item rapid-icon {
      color: #879ba6;
      padding-right: 10px;
    }

    foundation-header::part(nav-visibility-icon) {
      color: var(--accent-foreground-rest);
    }

    foundation-header::part(notifications-button) {
      position: relative;
    }

    /*
     * What PBCs add at the layout's end (the alerts flyout, the notification listener) floats over the
     * page, in a layer that covers the layout and takes no room in its column. The layer clips: a
     * flyout waits just past the edge to slide in, and unclipped it widened the page. It clips with
     * clip, not hidden: a hidden overflow can still be scrolled, and the flyout's focus scrolled it
     * sideways as it opened, so the panel overshot and came back. Clicks pass through the layer to
     * the page, but not through what it holds.
     */
    .container {
      position: relative;
    }

    .overlays {
      position: absolute;
      inset: 0;
      overflow: clip;
      pointer-events: none;
    }

    .overlays > * {
      pointer-events: auto;
    }

    rapid-flyout::part(flyout) {
      width: 40%;
      min-width: 320px;
      padding: 0;
    }

    rapid-flyout::part(content) {
      height: 100%;
    }
  `.withBehaviors(app.registerStylesTarget('layout')),
);
