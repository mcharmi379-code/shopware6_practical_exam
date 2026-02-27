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

        onBlur(content,url) {
            this.emitChanges(content,url);
        },

        onInput(content,url) {
            this.emitChanges(content,url);
        },

        emitChanges(content,url) {
            console.log("content1",content);
            console.log("url1",url);

            if (content !== this.element.config.content.value || url !== this.element.config.items.value[0].url) {
                this.element.config.content.value = content;
                this.element.config.items.value[0].url = url;
                this.$emit('element-update', this.element);
            }
        },
         addItem() {
            this.element.config.items.value.push({
                content: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.',
                url: ''
            });

            this.$emit('element-update', this.element);
        },

        removeItem(index) {
            console.log("index",index);
            this.element.config.items.value.splice(index, 1);
            console.log("this.element.config.items.value",this.element.config.items.value);
            if(index === 1 && this.element.config.items.value.length === 1){ 
               console.log("Resetting content and url to default values");
            }
            this.$emit('element-update', this.element);
        },

        updateContent(value, index) {
            console.log("content",value);
            // console.log("content",value);
            console.log("this.element",this.element);
            this.element.config.items.value[index].content = value;
            this.$emit('element-update', this.element);
        },

        updateUrl(value, index) {
            console.log("url",value);
            this.element.config.items.value[index].url = value;
            this.$emit('element-update', this.element);
        }

    },
};
