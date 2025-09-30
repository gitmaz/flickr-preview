import { registerBlockType } from '@wordpress/blocks';
import { 
    InspectorControls, 
    useBlockProps 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    TextControl, 
    ToggleControl, 
    RangeControl,
    Placeholder 
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import ServerSideRender from '@wordpress/server-side-render';

/**
 * Flickr Viewer Gutenberg Block
 */
registerBlockType('flickr-viewer/flickr-gallery', {
    title: __('Flickr Gallery', 'flickr-viewer'),
    description: __('Display Flickr photos with search functionality', 'flickr-viewer'),
    icon: 'format-gallery',
    category: 'media',
    keywords: [
        __('flickr', 'flickr-viewer'),
        __('photos', 'flickr-viewer'),
        __('gallery', 'flickr-viewer'),
        __('images', 'flickr-viewer')
    ],
    supports: {
        align: ['wide', 'full'],
        html: false
    },
    attributes: {
        searchTerm: {
            type: 'string',
            default: ''
        },
        showSearch: {
            type: 'boolean',
            default: true
        },
        columns: {
            type: 'number',
            default: 3
        },
        maxImages: {
            type: 'number',
            default: 20
        }
    },
    edit: function(props) {
        const { attributes, setAttributes } = props;
        const { searchTerm, showSearch, columns, maxImages } = attributes;
        
        const blockProps = useBlockProps({
            className: 'flickr-viewer-block-editor'
        });
        
        return (
            <div {...blockProps}>
                <InspectorControls>
                    <PanelBody title={__('Flickr Settings', 'flickr-viewer')}>
                        <TextControl
                            label={__('Search Term', 'flickr-viewer')}
                            help={__('Enter tags to search for specific photos (leave empty for recent photos)', 'flickr-viewer')}
                            value={searchTerm}
                            onChange={(value) => setAttributes({ searchTerm: value })}
                        />
                        
                        <ToggleControl
                            label={__('Show Search Box', 'flickr-viewer')}
                            help={__('Allow visitors to search for photos', 'flickr-viewer')}
                            checked={showSearch}
                            onChange={(value) => setAttributes({ showSearch: value })}
                        />
                        
                        <RangeControl
                            label={__('Columns', 'flickr-viewer')}
                            help={__('Number of columns in the gallery', 'flickr-viewer')}
                            value={columns}
                            onChange={(value) => setAttributes({ columns: value })}
                            min={1}
                            max={6}
                        />
                        
                        <RangeControl
                            label={__('Maximum Images', 'flickr-viewer')}
                            help={__('Maximum number of images to display', 'flickr-viewer')}
                            value={maxImages}
                            onChange={(value) => setAttributes({ maxImages: value })}
                            min={5}
                            max={50}
                        />
                    </PanelBody>
                </InspectorControls>
                
                <Placeholder
                    icon="format-gallery"
                    label={__('Flickr Gallery', 'flickr-viewer')}
                    instructions={__('Configure your Flickr gallery settings in the sidebar. The gallery will display Flickr photos based on your search term.', 'flickr-viewer')}
                >
                    <div className="flickr-viewer-preview">
                        <h4>{__('Gallery Preview', 'flickr-viewer')}</h4>
                        <p>
                            <strong>{__('Search Term:', 'flickr-viewer')}</strong> {searchTerm || __('Recent photos', 'flickr-viewer')}
                        </p>
                        <p>
                            <strong>{__('Columns:', 'flickr-viewer')}</strong> {columns}
                        </p>
                        <p>
                            <strong>{__('Max Images:', 'flickr-viewer')}</strong> {maxImages}
                        </p>
                        <p>
                            <strong>{__('Search Box:', 'flickr-viewer')}</strong> {showSearch ? __('Enabled', 'flickr-viewer') : __('Disabled', 'flickr-viewer')}
                        </p>
                    </div>
                </Placeholder>
            </div>
        );
    },
    save: function() {
        // Server-side rendering, so no save function needed
        return null;
    }
});
