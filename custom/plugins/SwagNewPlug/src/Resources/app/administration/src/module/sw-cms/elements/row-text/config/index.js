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
         addItem() {
            this.element.config.items.value.push({
                content: '',
                url: ''
            });

            this.$emit('element-update', this.element);
        },

        removeItem(index) {
            this.element.config.items.value.splice(index, 1);
            this.$emit('element-update', this.element);
        },

        updateContent(value, index) {
            this.element.config.items.value[index].content = value;
            this.$emit('element-update', this.element);
        }

    },
};
