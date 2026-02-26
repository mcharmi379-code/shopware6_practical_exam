import template from './sw-cms-el-config-row-text.html.twig';

const { Mixin } = Shopware;
/**
 * @private
 * @sw-package discovery
 */
export default {
    template,

    compatConfig: Shopware.compatConfig,

    emits: [
        'element-update',
        'block-duplicate',
        'block-delete',
    ],

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    props: {
        block: {
            type: Object,
            required: true,
        },

        duplicable: {
            type: Boolean,
            required: false,
            default() {
                return true;
            },
        },
    },

    created() {
        this.createdComponent();
    },
    methods: {
        createdComponent() {
            this.initElementConfig('text');
        },

        onBlur(content) {
            this.emitChanges(content);
        },

        onInput(content) {
            this.emitChanges(content);
        },

        emitChanges(content) {
            if (content !== this.element.config.content.value) {
                this.element.config.content.value = content;
                this.$emit('element-update', this.element);
            }
        },
        addItems() {
            if (!this.block) {
                console.warn('Block prop is not available');
                return;
            }
            
            const duplicatedElement = JSON.parse(JSON.stringify(this.element));
            
            duplicatedElement.id = null;
            
            if (!this.block.slots) {
                this.block.slots = [];
            }
            
            this.block.slots.push(duplicatedElement);
            
            this.$emit('block-duplicate', this.block);
        },
         onBlockDelete() {
            this.$emit('block-delete', this.block);
        },

    },
};
