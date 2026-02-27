alert("hey coming here");
/**
 * @private
 * @sw-package discovery
 */
Shopware.Component.register('sw-cms-preview-custom-row-text-block', () => import('./preview'));
/**
 * @private
 * @sw-package discovery
 */
Shopware.Component.register('sw-cms-block-custom-row-text-block', () => import('./component'));

/**
 * @private
 * @sw-package discovery
 */
Shopware.Service('cmsService').registerCmsBlock({
    name: 'custom-row-text-block',
    label: 'Custom Row Text Block',
    category: 'text',
    component: 'sw-cms-block-custom-row-text-block',
    previewComponent: 'sw-cms-preview-custom-row-text-block',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed',
    },
  slots: {
    first: {
        type: 'row-text',
        default: {
            content: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.',
            url: '',
        }
    },
}
});
