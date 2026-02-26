alert('Hello World from hereeeeee');
/**
 * @private
 * @sw-package discovery
 */
Shopware.Component.register('sw-cms-el-preview-row-text', () => import('./preview'));
/**
 * @private
 * @sw-package discovery
 */
Shopware.Component.register('sw-cms-el-config-row-text', () => import('./config'));
/**
 * @private
 * @sw-package discovery
 */
Shopware.Component.register('sw-cms-el-row-text', () => import('./component'));

/**
 * @private
 * @sw-package discovery
 */
// import './preview';
import './config';
import './component';

Shopware.Service('cmsService').registerCmsElement({
    name: 'row-text',
    label: 'Row Text with link',
    category: 'text',
    component: 'sw-cms-el-row-text',
    configComponent: 'sw-cms-el-config-row-text',
    previewComponent: 'sw-cms-el-preview-row-text',

    defaultConfig: {
        content: {
            source: 'static',
            value: `
                <a>Lorem ipsum dolor sit amet, consetetur sadipscing elitr,
                sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.</a>
            `.trim(),
        },
        url: {
            source: 'static',
            value: null,
        },
    },
});