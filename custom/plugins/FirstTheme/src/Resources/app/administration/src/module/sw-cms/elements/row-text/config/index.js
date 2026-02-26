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
            const duplicatedElement = JSON.parse(JSON.stringify(this.element));
            console.log('Duplicating element:', duplicatedElement);
            
            duplicatedElement.id = null;
            duplicatedElement.versionId = null;
            console.log('Duplicated element with reset ID:', duplicatedElement);
            
            if (!this.block.slots || !this.block.slots[0]) {
            console.warn('Block slots structure is invalid');
            return;
            }
            
            this.block.slots[0].elements.push(duplicatedElement);
            console.log('Updated block slots:', this.block.slots);
            
            this.$emit('block-duplicate', this.block);
        },
         onBlockDelete() {
            this.$emit('block-delete', this.block);
        },

    },
};
